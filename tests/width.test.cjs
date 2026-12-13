const test = require('node:test');
const assert = require('node:assert/strict');
const { loadShared } = require('./helpers.cjs');
for (const bundle of ['content', 'popup']) {
  const { normalizeWidth } = loadShared(bundle);
  for (let width = 560; width <= 1000; width += 20) {
    test(bundle + ' preserves supported width ' + width, () => assert.equal(normalizeWidth(width), width));
  }
  for (const [name, value, expected] of [
    ['below minimum', 100, 560], ['above maximum', 2000, 1000],
    ['round down', 829, 820], ['round up', 831, 840],
    ['half step', 830, 840], ['undefined', undefined, 820],
    ['null', null, 820], ['numeric string', '700', 820],
    ['NaN', NaN, 820], ['infinity', Infinity, 820],
    ['negative infinity', -Infinity, 820], ['boolean', false, 820],
    ['object', {}, 820]
  ]) {
    test(bundle + ' width: ' + name, () => assert.equal(normalizeWidth(value), expected));
  }
}
