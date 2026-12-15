import test from 'node:test';
import assert from 'node:assert/strict';
import { getHotelAmenitiesByNo, getHotelAmenityFeatures, getHotelAmenityItems } from '../src/data/hotel-amenities.ts';
import { validateHotelAmenities } from './validate-hotel-amenities.mjs';

test('客室露天温泉と非温泉の貸切を区別する', () => {
  const yokote = getHotelAmenitiesByNo('55778');
  const katakuri = getHotelAmenitiesByNo('162793');
  assert.equal(getHotelAmenityFeatures(yokote).roomOpenAirOnsen, true);
  assert.equal(getHotelAmenityFeatures(katakuri).privateOnsen, null);
  assert.equal(getHotelAmenityItems(katakuri).find(x => x.icon === 'privateBath').caution, true);
});
test('全タイプの定員を確認できない宿の最大値は保留する', () => {
  assert.equal(getHotelAmenityFeatures(getHotelAmenitiesByNo('128566')).maxGuests, null);
  assert.equal(getHotelAmenityFeatures(getHotelAmenitiesByNo('11222')).maxGuests, 10);
});
test('客室専用と共用の条件を混ぜない', () => {
  const a = { coverage: { rooms: 'all', tubs: 'partial' }, rooms: [{ id: 'r', unit: '個室', maxGuests: 2 }],
    tubs: [{ access: '客室専用', roomId: 'r', setting: '露天', water: '非温泉' },
      { access: '共用', setting: '内風呂', water: '天然温泉' }], details: [] };
  assert.equal(getHotelAmenityFeatures(a).roomOpenAirOnsen, null);
});
test('参照先のない浴槽は拒否する', () => {
  const a = structuredClone(getHotelAmenitiesByNo('55778'));
  a.tubs[0].roomId = 'missing';
  assert.throws(() => validateHotelAmenities({ hotelNo: '55778', amenities: a }));
});
test('登録済みの設備情報を検証する', () => {
  for (const no of ['128566', '11222', '15408', '14338', '162793', '55778', '38467', '196272', '193363']) {
    validateHotelAmenities({ hotelNo: no, amenities: getHotelAmenitiesByNo(no) });
  }
});
