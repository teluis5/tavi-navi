// 宿紹介と行程で同じ宿・プランを参照する。料金は日付未指定の掲載例。
export const shintamagawa = {
  name: '新玉川温泉',
  hotel: '/akita/shintamagawa-onsen/',
  course: '/akita/dokokanibyun-shintamagawa-onsen/',
  expedia: 'https://www.expedia.com/affiliates/senboku-hotels-shintamagawa-onsen.jwt1RAc',
  // 東京〜田沢湖、こまち普通車指定席の通常期片道（2026年3月14日購入分から）。
  eTicket: {
    oneWay: 16560,
    checked: '2026年12月16日',
    url: 'https://www.eki-net.com/top/e-ticket/pdf/pr_akita_normal.pdf',
  },
  rate: {
    room: 'B館 ツイン',
    min: 14850,
    max: 29700,
    bathTax: 150,
    plan: 'JTBの屋内岩盤浴半額プラン',
    checked: '2026年12月15日',
    url: 'https://www.jtb.co.jp/kokunai-hotel/htl/2135002/plan/?dateunspecified=1&displaymode=room&room=1&roomassign=m2&staynight=1&traveldays=2&tycode=bath_fami',
  },
};
