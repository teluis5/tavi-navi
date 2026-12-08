// 旧記事の参照キーを共通台帳から組み立てる。
import hotels from './rakuten-hotels.json';
type Hotel = { hotelNo: string; name: string; legacyName?: string; legacyKeys?: string[]; [key: string]: unknown };
const hotelCatalog: Record<string, any> = {};
for (const { hotelNo, legacyName, legacyKeys, ...hotel } of hotels as Hotel[]) {
  for (const key of legacyKeys || []) hotelCatalog[key] = { ...hotel, name: legacyName || hotel.name, sourceHotelNo: hotelNo };
}
export default hotelCatalog;
