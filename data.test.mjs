import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readData, filterData, summarize } from './data.mjs';

const header = 'city_ar,city_en,country_ar,country_en,year,projects';
const data = readData(header + '\nدبي,Dubai,الإمارات,UAE,2025,12\nدبي,Dubai,الإمارات,UAE,2024,8\nالقاهرة,"Cairo, City",مصر,Egypt,2025,3');
test('filters Arabic and English text with exact country and year filters', () => {
  assert.equal(filterData(data, { query: 'دبي', country: 'UAE', year: '2025' }).length, 1);
  assert.equal(filterData(data, { query: 'CAIRO' })[0].city_en, 'Cairo, City');
});
test('summarizes counts and rejects invalid numeric values and duplicate headers', () => {
  assert.deepEqual(summarize(data).map(item => item.total), [20, 3]);
  assert.throws(() => readData(header + '\nدبي,Dubai,الإمارات,UAE,2025,Infinity'));
  assert.throws(() => readData(header + ',year'));
});
