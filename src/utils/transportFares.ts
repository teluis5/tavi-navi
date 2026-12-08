import transportFares from '../data/transport-fares.json';

export const tokyoDate = (date = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);

/** Return only a fare valid on the requested date. The database is manually verified. */
export function findTransportFare(id: string, date = tokyoDate()) {
  return transportFares.fares.find((fare) =>
    fare.id === id && fare.validFrom <= date && date <= fare.validUntil
  );
}
