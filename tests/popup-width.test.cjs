const test=require('node:test');
const assert=require('node:assert/strict');
const {makePopup}=require('./popup-harness.cjs');
test('width slider updates label and saved settings',()=>{
 const p=makePopup();p.load();p.width(840);
 assert.equal(p.get('width-value').textContent,'840 px');
 assert.equal(p.writes[0].exerciseWidth,840);
});
test('malformed stored width falls back to the default',()=>{
 const p=makePopup();p.load({exerciseWidth:'900'});
 assert.equal(p.get('width-value').textContent,'820 px');
});
test('width changes do not alter filter preferences',()=>{
 const p=makePopup();p.load({comments:false});p.width(980);
 assert.equal(p.writes[0].comments,false);
});
