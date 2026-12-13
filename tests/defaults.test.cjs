const test = require('node:test');
const assert = require('node:assert/strict');
const { loadShared } = require('./helpers.cjs');
const expected = ['donations','comments','rewards','navigation','footer','khanmigo','recommendations','illustrations','spacing'];
for (const bundle of ['content','popup']) {
  const { features, defaults } = loadShared(bundle);
  test(bundle + ' exposes exactly nine distinct filters', () => {
    assert.deepEqual(Array.from(features, feature => feature[0]), expected);
    assert.equal(new Set(features.map(feature => feature[0])).size, 9);
  });
  for (const key of expected) {
    test(bundle + ' defaults ' + key + ' to enabled', () => assert.equal(defaults[key], true));
  }
  test(bundle + ' enables focus by default', () => assert.equal(defaults.enabled,true));
  test(bundle + ' defaults to 820px', () => assert.equal(defaults.exerciseWidth,820));
}
test('popup and content default settings agree', () => {
  assert.deepEqual({...loadShared('popup').defaults}, {...loadShared('content').defaults});
});
