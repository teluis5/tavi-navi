import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const require = (condition, message) => {
  if (!condition) throw new Error(message);
};
const positive = value => Number.isInteger(value) && value > 0;
export function validateHotelAmenities(hotel) {
  const a = hotel.amenities;
  if (!a) return;
  const prefix = 'hotel ' + hotel.hotelNo + ': ';
  const check = (condition, message) => require(condition, prefix + message);
  for (const group of ['rooms', 'tubs']) check(['all', 'partial', 'unknown'].includes(a.coverage?.[group]), 'invalid coverage ' + group);
  check(a.sources && typeof a.sources === 'object', 'sources required');
  for (const [id, source] of Object.entries(a.sources)) {
    let url;
    try { url = new URL(source.url); } catch { check(false, 'invalid source URL ' + id); }
    check(['https:', 'http:'].includes(url.protocol) && !url.username && !url.password, 'invalid source URL ' + id);
    check(![...url.searchParams.keys()].some(k => /^(applicationid|accesskey|apikey|token|secret|password)$/i.test(k.replace(/[-_]/g, ''))), 'secret in source URL');
    check(['official', 'plan', 'api', 'other'].includes(source.kind) && /^\d{4}-\d{2}-\d{2}$/.test(source.checkedAt) &&
      !Number.isNaN(Date.parse(source.checkedAt)) && typeof source.section === 'string' && source.section.length > 0, 'invalid source ' + id);
  }
  const ids = new Set();
  for (const group of ['rooms', 'tubs', 'details']) {
    check(Array.isArray(a[group]), 'invalid ' + group);
    for (const row of a[group]) {
      check(typeof row.id === 'string' && row.id && !ids.has(row.id), 'duplicate or empty ID');
      ids.add(row.id);
      check(Array.isArray(row.sources) && row.sources.length > 0 && new Set(row.sources).size === row.sources.length &&
        row.sources.every(id => Object.hasOwn(a.sources, id)), 'invalid references ' + row.id);
    }
  }
  const rooms = new Map(a.rooms.map(r => [r.id, r]));
  for (const r of a.rooms) {
    check(typeof r.name === 'string' && r.name && ['個室', '一棟', '連結室', '相部屋のベッド'].includes(r.unit), 'invalid room ' + r.id);
    check(r.style == null || ['和室', '洋室', '和洋室', 'その他'].includes(r.style), 'invalid style ' + r.id);
    for (const key of ['minGuests', 'maxGuests', 'maxAdults', 'bedCount']) check(r[key] == null || positive(r[key]), 'invalid ' + key + ' ' + r.id);
    for (const key of ['minGuests', 'maxAdults']) check(r[key] == null || r.maxGuests == null || r[key] <= r.maxGuests, 'invalid capacity ' + r.id);
    for (const key of ['hasTub', 'shower']) check(r[key] == null || typeof r[key] === 'boolean', 'invalid ' + key + ' ' + r.id);
    check(r.toilet == null || ['室内専用', '室外専用', '共用', 'なし'].includes(r.toilet), 'invalid toilet ' + r.id);
  }
  for (const t of a.tubs) {
    check(typeof t.name === 'string' && t.name && ['客室専用', '共用', '貸切'].includes(t.access), 'invalid bath ' + t.id);
    check([null, '内風呂', '露天', '半露天'].includes(t.setting) &&
      [null, '天然温泉', '温泉（詳細不明）', '人工温泉', '非温泉'].includes(t.water), 'invalid bath type ' + t.id);
    check(t.access === '客室専用' ? rooms.has(t.roomId) && rooms.get(t.roomId).hasTub !== false : t.roomId == null, 'invalid room link ' + t.id);
  }
  check(Array.isArray(a.issues), 'issues required');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const hotels = JSON.parse(readFileSync(new URL('../src/data/rakuten-hotels.json', import.meta.url), 'utf8'));
  const ids = new Set();
  for (const h of hotels) {
    require(!ids.has(h.hotelNo), 'duplicate hotel ' + h.hotelNo);
    ids.add(h.hotelNo);
    validateHotelAmenities(h);
  }
  console.log('設備情報を検証しました。' + hotels.filter(h => h.amenities).length + '施設');
}
