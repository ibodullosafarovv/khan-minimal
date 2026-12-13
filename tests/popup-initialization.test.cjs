const test=require('node:test');
const assert=require('node:assert/strict');
const {makePopup}=require('./popup-harness.cjs');
test('popup prevents writes before preferences load',()=>{
 const p=makePopup();
 p.toggle('master',false);p.click('all');p.width(600);
 assert.equal(p.writes.length,0);
 assert.equal(p.get('master').disabled,true);
});
test('popup loads defaults without writing them back',()=>{
 const p=makePopup();p.load();
 assert.equal(p.get('master').checked,true);
 assert.equal(p.get('master').disabled,false);
 assert.equal(p.get('exercise-width').value,'820');
 assert.equal(p.get('count').textContent,'9 of 9 filters enabled');
 assert.equal(p.writes.length,0);
});
test('popup respects saved filter and width preferences',()=>{
 const p=makePopup();p.load({donations:false,exerciseWidth:700});
 assert.equal(p.get('donations').checked,false);
 assert.equal(p.get('count').textContent,'8 of 9 filters enabled');
 assert.equal(p.get('width-value').textContent,'700 px');
});
