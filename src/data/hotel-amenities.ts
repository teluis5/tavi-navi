import hotels from './rakuten-hotels.json' with { type: 'json' };

export type Coverage = 'all' | 'partial' | 'unknown';
export type HotelRoom = {
  id: string;
  name: string;
  unit: '個室' | '一棟' | '連結室' | '相部屋のベッド';
  style?: '和室' | '洋室' | '和洋室' | 'その他' | null;
  minGuests?: number;
  maxGuests?: number;
  maxAdults?: number;
  areaSqm?: number;
  bedCount?: number;
  smoking?: string;
  toilet?: '室内専用' | '室外専用' | '共用' | 'なし';
  hasTub?: boolean;
  shower?: boolean;
  separateToilet?: '別室' | '同室' | '対象外';
  sources: string[];
  [key: string]: unknown;
};
export type HotelTub = {
  id: string;
  name: string;
  access: '客室専用' | '共用' | '貸切';
  roomId?: string;
  setting: '内風呂' | '露天' | '半露天' | null;
  water: '天然温泉' | '温泉（詳細不明）' | '人工温泉' | '非温泉' | null;
  largeBath?: boolean;
  sources: string[];
  [key: string]: unknown;
};
export type HotelAmenities = {
  coverage: { rooms: Coverage; tubs: Coverage };
  sources: Record<string, { kind: string; url: string; checkedAt: string; section: string }>;
  rooms: HotelRoom[];
  tubs: HotelTub[];
  details: { id: string; unit: string; sources: string[]; [key: string]: unknown }[];
  issues: string[];
};

const amenitiesByNo = new Map<string, HotelAmenities>();
for (const hotel of hotels as unknown as { hotelNo: string; amenities?: HotelAmenities }[]) {
  if (hotel.amenities) amenitiesByNo.set(hotel.hotelNo, hotel.amenities);
}
export function getHotelAmenitiesByNo(hotelNo: string | number): HotelAmenities | undefined {
  return amenitiesByNo.get(String(hotelNo));
}

// Unknown remains null. Positive features must be supported by the same room or tub.
export function getHotelAmenityFeatures(amenities: HotelAmenities) {
  const { rooms, tubs, details, coverage } = amenities;
  const roomFeature = (test: (room: HotelRoom) => boolean, known: (room: HotelRoom) => boolean) =>
    rooms.some(test) ? true : coverage.rooms === 'all' && rooms.length > 0 && rooms.every(known) ? false : null;
  const bathFeature = (test: (tub: HotelTub) => boolean) =>
    tubs.some(test) ? true : coverage.tubs === 'all' && tubs.length > 0 && tubs.every(t => t.water !== null && t.setting !== null) ? false : null;
  const maxGuests = coverage.rooms === 'all' && rooms.length > 0 &&
    rooms.every(r => r.unit === '個室' && typeof r.maxGuests === 'number')
    ? Math.max(...rooms.map(r => r.maxGuests!)) : null;
  const onsen = (t: HotelTub) => t.water === '天然温泉' || t.water === '温泉（詳細不明）';
  const linked = (t: HotelTub) => t.access === '客室専用' && rooms.some(r => r.id === t.roomId);
  return {
    japanese: roomFeature(r => r.style === '和室', r => !!r.style),
    western: roomFeature(r => r.style === '洋室', r => !!r.style),
    japaneseWestern: roomFeature(r => r.style === '和洋室', r => !!r.style),
    maxGuests,
    toilet: roomFeature(r => r.toilet === '室内専用', r => !!r.toilet),
    roomBath: roomFeature(r => r.hasTub === true, r => typeof r.hasTub === 'boolean'),
    roomOnsen: bathFeature(t => linked(t) && onsen(t)),
    roomOpenAir: bathFeature(t => linked(t) && t.setting === '露天'),
    roomOpenAirOnsen: bathFeature(t => linked(t) && t.setting === '露天' && onsen(t)),
    largeBath: tubs.some(t => t.largeBath) ? true : details.some(d => d.largeBath === false) ? false : null,
    naturalOnsen: details.some(d => d.naturalOnsen === true) ? true : bathFeature(t => t.water === '天然温泉'),
    privateBath: tubs.some(t => t.access === '貸切') ? true : details.some(d => d.privateUse === false) ? false : null,
    privateOnsen: bathFeature(t => t.access === '貸切' && onsen(t)),
  };
}

type AmenityItem = {
  icon: 'roomStyle' | 'capacity' | 'largeBath' | 'privateBath' | 'shuttle' | 'parking';
  label: string;
  value: string;
  detail?: string;
  caution?: boolean;
};

// Values can be passed to the existing HotelAmenities component.
export function getHotelAmenityItems(amenities: HotelAmenities): AmenityItem[] {
  const items: AmenityItem[] = [];
  const features = getHotelAmenityFeatures(amenities);
  const styles = [...new Set(amenities.rooms.flatMap(r => r.style ? [r.style] : []))];
  if (styles.length) items.push({ icon: 'roomStyle', label: '客室', value: styles.join('・'),
    ...(amenities.coverage.rooms !== 'all' ? { detail: '確認できた客室タイプ' } : {}) });
  if (features.maxGuests !== null) items.push({ icon: 'capacity', label: '1室の定員', value: '最大' + features.maxGuests + '名', detail: '客室タイプによる' });
  const large = amenities.tubs.find(t => t.largeBath);
  if (large) items.push({ icon: 'largeBath', label: '大浴場',
    value: large.water === '天然温泉' ? '天然温泉' : large.water === '温泉（詳細不明）' ? '温泉' : 'あり',
    detail: [large.name, large.note].filter(Boolean).join('。') });
  const privateTubs = amenities.tubs.filter(t => t.access === '貸切');
  for (const tub of privateTubs) {
    const note = [tub.water === '非温泉' ? '温泉ではありません' : null, tub.booking, tub.note].filter(Boolean).join('。');
    items.push({ icon: 'privateBath', label: tub.name, value: typeof tub.fee === 'string' ? tub.fee : '貸切利用可',
      detail: note, caution: tub.water === '非温泉' });
  }
  for (const detail of amenities.details) {
    if (typeof detail.shuttleRule === 'string') items.push({ icon: 'shuttle', label: '送迎', value: '利用条件あり', detail: detail.shuttleRule });
    if (typeof detail.parking === 'string') items.push({ icon: 'parking', label: '駐車場', value: detail.parking });
  }
  return items;
}
