import argparse
import json
import os
import random
import sys
import time
from datetime import date, datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / 'public/data/hotel-prices/rakuten.json'
HOTEL_LIST = ROOT / 'src/data/rakuten-hotels.json'
JST = timezone(timedelta(hours=9))


def retry_after_seconds(value):
    """Interpret either form of Retry-After without trusting invalid headers."""
    if not value:
        return 0
    try:
        return max(0, int(value))
    except ValueError:
        try:
            retry_at = parsedate_to_datetime(value)
            if retry_at.tzinfo is None:
                return 0
            return max(0, (retry_at - datetime.now(timezone.utc)).total_seconds())
        except (TypeError, ValueError, OverflowError):
            return 0


def fetch_hotel(url, hotel_id):
    # Limit retries and never replace the existing data with partial results.
    for attempt in range(7):
        try:
            with urlopen(url, timeout=30) as response:
                return json.load(response)
        except HTTPError as error:
            if error.code == 404:
                return {}
            if error.code != 429 or attempt == 6:
                raise RuntimeError(f'楽天APIの取得に失敗しました: {hotel_id} HTTP {error.code}') from None
            delay = max(5 * (2 ** attempt) + random.uniform(0, 1),
                        retry_after_seconds(error.headers.get('Retry-After') if error.headers else None))
            # Refuse an exceptionally long wait rather than retry too early.
            if delay > 600:
                raise RuntimeError(f'楽天APIの再試行待機時間が長すぎます: {hotel_id}') from None
            print(f'楽天APIの利用制限: {hotel_id} を {delay:.1f} 秒後に再試行 ({attempt + 1}/6)', flush=True)
            time.sleep(delay)
        except Exception:
            raise RuntimeError(f'楽天APIの取得に失敗しました: {hotel_id}') from None


app_id = os.environ.get('RAKUTEN_APP_ID')
access_key = os.environ.get('RAKUTEN_ACCESS_KEY')
if not app_id or not access_key:
    sys.exit('RAKUTEN_APP_ID and RAKUTEN_ACCESS_KEY are required')

hotel_list = json.loads(HOTEL_LIST.read_text(encoding='utf-8'))
parser = argparse.ArgumentParser()
parser.add_argument('--hotel-id', action='append', default=[], help='追加施設のみ取得。複数回指定可')
args = parser.parse_args()
hotel_ids = []
seen_hotel_ids = set()
for hotel in hotel_list:
    hotel_id = str(hotel['hotelNo'])
    if not hotel_id.isdigit() or hotel_id in seen_hotel_ids or not hotel.get('name'):
        sys.exit('ホテル一覧の施設番号・施設名が不正、または重複しています')
    seen_hotel_ids.add(hotel_id)
    hotel_ids.append(hotel_id)

now = datetime.now(JST)
base_date = now.date()
existing = None
if args.hotel_id:
    requested = set(args.hotel_id)
    if len(requested) != len(args.hotel_id) or not requested.issubset(seen_hotel_ids):
        sys.exit('指定施設番号が重複しているか台帳にありません')
    existing = json.loads(OUTPUT.read_text(encoding='utf-8'))
    if (existing.get('adults'), existing.get('rooms'), existing.get('nights')) != (2, 1, 1):
        sys.exit('既存料金データの宿泊条件が異なります')
    if any(hotel_id in existing.get('hotels', {}) for hotel_id in requested):
        sys.exit('部分取得は既存料金に未登録の施設に限定します')
    checked_at = datetime.fromisoformat(existing['checkedAt'].replace('Z', '+00:00'))
    if checked_at.tzinfo is None or not timedelta(0) <= now - checked_at <= timedelta(days=35):
        sys.exit('既存料金データの確認日時が古いか不正です')
    period_start = date.fromisoformat(existing['period']['start'])
    period_end = date.fromisoformat(existing['period']['end'])
    if not period_start <= base_date < period_end:
        sys.exit('既存料金データの対象期間が現在日を含みません')
    hotel_ids = [hotel_id for hotel_id in hotel_ids if hotel_id in requested]

# 直近3ヶ月（向こう12週）の水曜（平日）と土曜（休前日）をサンプリング
sample_dates = []
for week in range(12):
    week_start = base_date + timedelta(days=week * 7)
    wed = week_start + timedelta(days=(2 - week_start.weekday()) % 7)
    sat = week_start + timedelta(days=(5 - week_start.weekday()) % 7)
    if wed >= base_date and wed not in [d for d, is_we in sample_dates if not is_we]:
        sample_dates.append((wed, False))
    if sat >= base_date and sat not in [d for d, is_we in sample_dates if is_we]:
        sample_dates.append((sat, True))

# 日付順にソート
sample_dates.sort(key=lambda item: item[0])
if existing is not None:
    sample_dates = [(d, weekend) for d, weekend in sample_dates if period_start <= d <= period_end]
    if not any(not weekend for _, weekend in sample_dates) or not any(weekend for _, weekend in sample_dates):
        sys.exit('既存対象期間内に平日・休前日のサンプルを確保できません')

hotels = {}
skipped_hotel_ids = []
for hotel_id in sorted(hotel_ids):
    two_meals_weekday = []
    two_meals_weekend = []
    no_meals_weekday = []
    no_meals_weekend = []

    for checkin, is_weekend in sample_dates:
        params = {
            'applicationId': app_id,
            'accessKey': access_key,
            'format': 'json',
            'formatVersion': '2',
            'hotelNo': hotel_id,
            'checkinDate': checkin.isoformat(),
            'checkoutDate': (checkin + timedelta(days=1)).isoformat(),
            'adultNum': 2,
            'roomNum': 1,
            'searchPattern': 1,
            'sort': '+roomCharge',
            'hits': 30
        }
        url = 'https://openapi.rakuten.co.jp/engine/api/Travel/VacantHotelSearch/20170426?' + urlencode(params)
        data = fetch_hotel(url, hotel_id)

        for hotel_entry in data.get('hotels', []):
            for section in hotel_entry:
                parts = section.get('roomInfo', [])
                if not parts:
                    continue
                # formatVersion=2 returns roomBasicInfo and dailyCharge as
                # separate objects within the same roomInfo array.
                basic = next((p['roomBasicInfo'] for p in parts if 'roomBasicInfo' in p), None)
                daily = next((p['dailyCharge'] for p in parts if 'dailyCharge' in p), None)
                if basic is None or daily is None:
                    raise RuntimeError(f'楽天APIの料金形式を確認できません: {hotel_id}')
                dinner = basic.get('withDinnerFlag')
                breakfast = basic.get('withBreakfastFlag')
                if dinner not in (0, 1) or breakfast not in (0, 1):
                    raise RuntimeError(f'楽天APIの食事条件を確認できません: {hotel_id}')
                charge = daily.get('rakutenCharge')
                if daily.get('chargeFlag') == 0 and isinstance(charge, (int, float)) and charge > 0:
                    per_person = charge
                elif isinstance(daily.get('total'), (int, float)) and daily['total'] > 0:
                    per_person = round(daily['total'] / 2)
                else:
                    raise RuntimeError(f'楽天APIの宿泊料金を確認できません: {hotel_id}')
                if dinner == 1 and breakfast == 1:
                    (two_meals_weekend if is_weekend else two_meals_weekday).append(per_person)
                elif dinner == 0 and breakfast == 0:
                    (no_meals_weekend if is_weekend else no_meals_weekday).append(per_person)

        # Allow headroom above the published one-request-per-second limit.
        time.sleep(2)

    hotels[hotel_id] = {
        'twoMeals': {
            'weekday': min(two_meals_weekday) if two_meals_weekday else None,
            'weekend': min(two_meals_weekend) if two_meals_weekend else None,
        },
        'noMeals': {
            'weekday': min(no_meals_weekday) if no_meals_weekday else None,
            'weekend': min(no_meals_weekend) if no_meals_weekend else None,
        }
    }
    if existing is not None:
        hotels[hotel_id]['sampledAt'] = now.isoformat()
        hotels[hotel_id]['samplePeriod'] = {
            'start': sample_dates[0][0].isoformat(),
            'end': sample_dates[-1][0].isoformat(),
        }
        if not any(value for plan in ('twoMeals', 'noMeals') for value in hotels[hotel_id][plan].values()):
            del hotels[hotel_id]
            skipped_hotel_ids.append(hotel_id)
            print(f'施設 {hotel_id} は対象期間の2食付き・素泊まり料金を取得できませんでした', flush=True)

if skipped_hotel_ids:
    print('対象料金を取得できなかった施設: ' + ', '.join(skipped_hotel_ids), flush=True)
if existing is not None and not hotels:
    sys.exit('対象施設の料金を取得できませんでした。既存データは更新しません')

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
payload = {
    'checkedAt': now.isoformat(),
    'period': {
        'start': base_date.isoformat(),
        'end': (base_date + timedelta(days=84)).isoformat()
    },
    'adults': 2,
    'rooms': 1,
    'nights': 1,
    'hotels': hotels
}
if existing is not None:
    existing['hotels'].update(hotels)
    payload = existing
temporary = OUTPUT.with_suffix('.tmp')
temporary.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
temporary.replace(OUTPUT)
print(f'Updated {len(hotels)} hotels, sampling {sample_dates[0][0]}–{sample_dates[-1][0]} (twoMeals & noMeals)')
