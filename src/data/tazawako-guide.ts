// 田沢湖駅を起点とした旅行情報。駅ページ以外からも参照できる共有データ。
import lake from '../assets/photos/akita/01田沢湖.jpg';
import onsen from '../assets/photos/akita/05乳頭温泉郷　鶴の湯温泉.jpg';
import tamagawa from '../content/blog/tazawako-shared/tamagawa-geothermal.jpg';

export const tazawakoGuide = {
  localMap: [
    { id: 'station', label: '田沢湖駅・NewDays', type: '駅・お土産', lat: 39.700331, lon: 140.722691, description: 'NewDaysは駅1階の改札外、待合室の脇。', source: 'https://shop.jr-cross.co.jp/eki/spot/detail?code=1552496', mapQuery: 'NewDays KIOSK 田沢湖駅店' },
    { id: 'tazawako-ichi', label: '田沢湖市・そば五郎', type: 'お土産・飲食', lat: 39.699931, lon: 140.723158, description: '駅前物産館と館内のそば店。位置は公式地図の表示中心を使った目安です。', source: 'https://www.tsurunoyu.com/soba/access.html', mapQuery: '駅前物産館 田沢湖市' },
    { id: 'ekimae-shokudo', label: '駅前食堂', type: '飲食', lat: 39.700194, lon: 140.723064, description: '田沢湖駅前の食堂。営業状況は出発前に確認。', source: 'https://tazawako-kakunodate.com/spots/6192/', mapQuery: '駅前食堂 田沢湖' },
    { id: 'momoya', label: '割烹 桃屋', type: '飲食', lat: 39.699493, lon: 140.723882, description: '駅周辺の食事候補。営業日や貸切の有無を事前に確認。', source: 'https://tazawako-kakunodate.com/spots/6196/', mapQuery: '割烹 桃屋 田沢湖' },
  ],
  highlights: [
    { title: '田沢湖', description: '湖畔を巡り、たつこ像や湖の景色を楽しむ。', image: lake, alt: '紅葉に彩られた田沢湖と青空', href: '/akita/dokokanibyun-tazawako-no-car/', caption: '田沢湖（秋の風景）' },
    { title: '乳頭温泉郷', description: '山あいの温泉宿へ。宿ごとにバスや送迎を確認。', image: onsen, alt: '乳頭温泉郷の鶴の湯温泉', href: '/akita/dokokanibyun-nyuto-onsen-yumeguri/', caption: '乳頭温泉郷・鶴の湯温泉（秋の風景）' },
    { title: '玉川温泉', description: '噴気が上がる温泉地へ。季節により交通・営業が変わります。', image: tamagawa, alt: '玉川温泉の噴気地帯と自然研究路', href: '/akita/dokokanibyun-shintamagawa-onsen/', caption: '玉川温泉の自然研究路（夏の風景）' },
  ],
  courses: [
    { id: 'shintamagawa-1n', nights: 1, title: '朝一番の出発枠なら 新玉川温泉', description: '東京発6:00〜9:59枠が候補。列車とバスの接続を確認。夏は玉川温泉泊も選べます。', url: '/akita/dokokanibyun-shintamagawa-onsen/', image: '/thumbnails/akita-course-shintamagawa-v1.png' },
    { id: 'lake-1n', nights: 1, title: '田沢湖を散策する', description: '湖畔やたつこ像を巡る。到着後に乗れるバスと滞在時間を確認。', url: '/akita/dokokanibyun-tazawako-no-car/', image: '/thumbnails/akita-course-lake-v1.png' },
    { id: 'nyuto-1n', nights: 1, title: '乳頭温泉郷で湯めぐり', description: '日帰り入浴の受付時間に合わせて1日1軒を選ぶ。鶴の湯は列車の条件も確認。', url: '/akita/dokokanibyun-nyuto-onsen-yumeguri/', image: '/thumbnails/akita-course-onsen-v1.png' },
  ],
  extendedCourse: { id: 'tazawako-nyuto-2n', nights: 2, title: '田沢湖と乳頭温泉郷をゆっくり巡る', days: [
    '1日目：田沢湖駅からバスで湖畔へ。観光後、田沢湖周辺または乳頭温泉郷に宿泊。',
    '2日目：乳頭温泉郷で入浴や散策。バス・宿の送迎を確認して、周辺にもう1泊。',
    '3日目：田沢湖駅に戻り、駅前で食事や買い物。帰りのこまちで東京へ。',
  ], note: '行程は一例です。宿の営業・予約、入浴時間、バスと列車の接続を先に確認してください。' },
  souvenirs: [
    { id: 'tazawako-ichi', title: '駅前物産館 田沢湖市', description: '駅前で地元の特産品を探せる物産館。営業時間や品ぞろえは事前に確認。', url: '/akita/dokokanibyun-tazawako-no-car/' },
    { id: 'newdays', title: 'NewDays KIOSK 田沢湖駅店', description: '駅構内で飲み物やお土産、駅弁を探す。取り扱いや在庫は店舗に確認。', url: '/akita/dokokanibyun-tazawako-no-car/' },
  ],
  restaurants: [
    { id: 'soba-goro', title: 'そば五郎', description: '駅前物産館内のそば店。営業日・営業時間を確認して訪問。', url: '/akita/dokokanibyun-tazawako-no-car/' },
    { id: 'momoya', title: '割烹 桃屋', description: '駅周辺の食事候補。営業日や貸切の有無を事前に確認。', url: '/akita/dokokanibyun-tazawako-no-car/' },
    { id: 'ekimae-shokudo', title: '駅前食堂', description: '駅前で食事をしたいときの候補。営業状況は来店前に確認。', url: '/akita/dokokanibyun-tazawako-no-car/' },
  ],
  hotels: [
    { id: 'kamenoi-tazawako', title: '亀の井ホテル 田沢湖', shortLabel: '亀の井ホテル', category: '天然温泉ホテル', area: '田沢湖高原', image: 'https://img.travel.rakuten.co.jp/share/HOTEL/11222/11222.jpg', hotelData: { hotelNo: '11222', yahooUrl: 'https://travel.yahoo.co.jp/00901542/', jalanUrl: 'https://www.jalan.net/yad399626/' } },
    { id: 'tazawako-lake-resort', title: '天然温泉 田沢湖レイクリゾート', shortLabel: 'レイクリゾート', category: 'リゾートホテル', area: '田沢湖エリア', image: 'https://img.travel.rakuten.co.jp/share/HOTEL/4624/4624.jpg', hotelData: { hotelNo: '4624', yahooUrl: 'https://travel.yahoo.co.jp/00904258/', jalanUrl: 'https://www.jalan.net/yad341614/' } },
    { id: 'katakuri', title: '湖畔浪漫の宿 かたくりの花', shortLabel: 'かたくりの花', category: '温泉旅館', area: '田沢湖畔', image: 'https://img.travel.rakuten.co.jp/share/HOTEL/162793/162793.jpg', hotelData: { hotelNo: '162793', yahooUrl: 'https://travel.yahoo.co.jp/00917600/', jalanUrl: 'https://www.jalan.net/yad352096/' } },
  ],
  trivia: [
    { id: 'lake-history', title: '田沢湖はなぜ日本一深い？', description: '湖の成り立ちやクニマスの歴史を知る。', url: '/akita/tazawako-nature-history/', image: '/thumbnails/trivia/tazawako-history.jpg' },
    { id: 'tamagawa-science', title: '玉川温泉はなぜ強酸性？', description: '温泉の成分や北投石、中和の仕組みを紹介。', url: '/akita/tamagawa-onsen-science/', image: '/thumbnails/trivia/tamagawa-science.jpg' },
    { id: 'nyuto-history', title: '乳頭温泉郷の歴史', description: '温泉郷の歴史をたどる。', url: '/akita/nyuto-onsen-history/' },
  ],
} as const;
