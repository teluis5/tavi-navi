// 旧記事の参照キーを共通台帳から組み立てる。
import hotels from './rakuten-hotels.json';
import { buildRakutenTravelUrl } from '../utils/affiliate';
import { normalizeHotelBookingUrl } from './hotel-booking-url';
type Hotel = { hotelNo: string; name: string; legacyName?: string; legacyKeys?: string[]; [key: string]: unknown };
const allHotels = (hotels as Hotel[]).map((hotel) => normalizeHotelBookingUrl(hotel, buildRakutenTravelUrl));
const hotelCatalog: Record<string, any> = {};
const hotelByNo = new Map(allHotels.map((hotel) => [String(hotel.hotelNo), hotel]));

export function getHotelByNo(hotelNo?: string | number | null): Hotel | undefined {
  return hotelNo == null ? undefined : hotelByNo.get(String(hotelNo));
}

for (const { hotelNo, legacyName, legacyKeys, ...hotel } of allHotels) {
  for (const key of legacyKeys || []) hotelCatalog[key] = { ...hotel, name: legacyName || hotel.name, sourceHotelNo: hotelNo };
}
export default hotelCatalog;
