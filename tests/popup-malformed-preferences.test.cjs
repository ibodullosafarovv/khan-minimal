const test=require('node:test');
const assert=require('node:assert/strict');
const {makePopup}=require('./popup-harness.cjs');
test('popup ignores malformed booleans without discarding valid preferences',()=>{
 const p=makePopup();p.load({enabled:'false',navigation:0,comments:false});
 assert.equal(p.get('master').checked,true);
 assert.equal(p.get('navigation').checked,true);
 assert.equal(p.get('comments').checked,false);
});
test('popup does not propagate unknown settings keys into storage',()=>{
 const p=makePopup();p.load({unknownFlag:true});p.toggle('comments',false);
 assert.equal(Object.hasOwn(p.writes[0],'unknownFlag'),false);
});
