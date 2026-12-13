const test=require('node:test');
const assert=require('node:assert/strict');
const {makePopup}=require('./popup-harness.cjs');
test('load error keeps editing disabled',()=>{
 const p=makePopup();p.load(undefined,'storage unavailable');
 assert.equal(p.get('master').disabled,true);
 assert.match(p.get('save-status').textContent,/Could not load/);
 assert.equal(p.get('save-status').parentElement.classList.contains('error'),true);
});
test('write error is reported instead of claiming success',()=>{
 const p=makePopup();p.load();p.toggle('donations',false);
 p.ack('quota exceeded');
 assert.match(p.get('save-status').textContent,/Could not save/);
 assert.equal(p.get('save-status').parentElement.classList.contains('error'),true);
 p.toggle('comments',false);p.ack();
 assert.equal(p.get('save-status').textContent,'Saved on this device');
 assert.equal(p.get('save-status').parentElement.classList.contains('error'),false);
});
