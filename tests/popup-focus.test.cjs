const test=require('node:test');
const assert=require('node:assert/strict');
const {makePopup}=require('./popup-harness.cjs');
test('pausing focus retains selected filters',()=>{
 const p=makePopup();p.load({comments:false,exerciseWidth:900});p.toggle('master',false);
 assert.equal(p.get('mode').textContent,'Paused');
 assert.equal(p.get('comments').checked,false);
 assert.equal(p.get('donations').disabled,true);
 assert.equal(p.get('exercise-width').disabled,true);
 assert.equal(p.writes[0].exerciseWidth,900);
 assert.equal(p.writes[0].enabled,false);
 p.ack();p.toggle('master',true);
 assert.equal(p.get('comments').checked,false);
 assert.equal(p.get('donations').disabled,false);
 assert.equal(p.get('mode').textContent,'Active');
});
test('navigation filter governs width control',()=>{
 const p=makePopup();p.load();p.toggle('navigation',false);
 assert.equal(p.get('exercise-width').disabled,true);
 p.ack();p.toggle('navigation',true);
 assert.equal(p.get('exercise-width').disabled,false);
});
