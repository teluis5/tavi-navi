/** Replace mistakenly stored Rakuten image-API links with the hotel booking page. */
export function normalizeHotelBookingUrl<T extends { hotelNo: string; rakutenUrl?: unknown }>(
  hotel: T,
  buildUrl: (options: { hotelNo: string }) => string,
): T {
  if (!/^\d+$/.test(String(hotel.hotelNo)) || typeof hotel.rakutenUrl !== 'string') return hotel;
  try {
    const url = new URL(hotel.rakutenUrl);
    const target = url.searchParams.get('pc') || hotel.rakutenUrl;
    if (new URL(target).hostname.toLowerCase() !== 'img.travel.rakuten.co.jp') return hotel;
    return { ...hotel, rakutenUrl: buildUrl({ hotelNo: String(hotel.hotelNo) }) };
  } catch {
    return hotel;
  }
}
