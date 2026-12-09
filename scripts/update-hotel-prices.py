import json
import os
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / 'public/data/hotel-prices/rakuten.json'
HOTEL_LIST = ROOT / 'src/data/rakuten-hotels.json'
JST = timezone(timedelta(hours=9))
app_id = os.environ.get('RAKUTEN_APP_ID')
access_key = os.environ.get('RAKUTEN_ACCESS_KEY')
if not app_id or not access_key:
    sys.exit('RAKUTEN_APP_ID and RAKUTEN_ACCESS_KEY are required')

hotel_list = json.loads(HOTEL_LIST.read_text(encoding='utf-8'))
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

hotels = {}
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
        try:
            with urlopen(url, timeout=30) as response:
                data = json.load(response)
        except HTTPError as error:
            if error.code == 404:
                data = {}
            else:
                raise RuntimeError(f'楽天APIの取得に失敗しました: {hotel_id} HTTP {error.code}') from None
        except Exception:
            raise RuntimeError(f'楽天APIの取得に失敗しました: {hotel_id}') from None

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

        time.sleep(1.1)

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
temporary = OUTPUT.with_suffix('.tmp')
temporary.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
temporary.replace(OUTPUT)
print(f'Updated {len(hotels)} hotels with 3-month sampling (twoMeals & noMeals)')
