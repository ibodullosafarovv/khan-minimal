const test=require('node:test');
const assert=require('node:assert/strict');
const {makePopup}=require('./popup-harness.cjs');
test('all off and all on preserve the master switch and width',()=>{
 const p=makePopup();p.load({exerciseWidth:940});p.click('none');
 assert.equal(p.get('count').textContent,'0 of 9 filters enabled');
 assert.equal(p.writes[0].enabled,true);
 assert.equal(p.writes[0].exerciseWidth,940);
 p.ack();p.click('all');
 assert.equal(p.get('count').textContent,'9 of 9 filters enabled');
 assert.equal(p.writes[1].exerciseWidth,940);
});
test('reset restores defaults including focus and width',()=>{
 const p=makePopup();p.load({enabled:false,navigation:false,exerciseWidth:600});p.click('reset');
 assert.equal(p.get('master').checked,true);
 assert.equal(p.get('navigation').checked,true);
 assert.equal(p.get('exercise-width').value,'820');
 assert.equal(p.writes[0].enabled,true);
});
