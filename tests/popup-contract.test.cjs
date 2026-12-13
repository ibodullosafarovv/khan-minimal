const test=require('node:test');
const assert=require('node:assert/strict');
const {read,loadShared}=require('./helpers.cjs');
const html=read('extension/popup.html');
const {features}=loadShared('popup');
test('static popup controls have unique IDs',()=>{
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
 assert.equal(new Set(ids).size,ids.length);
});
test('width input exposes all supported values and a label',()=>{
 assert.match(html,/for="exercise-width"/);
 assert.match(html,/<input[^>]*id="exercise-width"[^>]*min="560"[^>]*max="1000"[^>]*step="20"/);
});
test('master and save status expose accessible names',()=>{
 assert.match(html,/aria-label="Focus mode"/);
 assert.match(html,/id="save-status"[^>]*role="status"/);
});
test('every configured filter is rendered by the popup',()=>{
 const p=require('./popup-harness.cjs').makePopup();p.load();
 for(const [key] of features)assert.ok(p.get(key),key);
});
