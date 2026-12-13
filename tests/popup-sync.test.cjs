const test=require('node:test');
const assert=require('node:assert/strict');
const {makePopup}=require('./popup-harness.cjs');
test('external local changes synchronize idle popup',()=>{
 const p=makePopup();p.load();p.external({enabled:false,exerciseWidth:960});
 assert.equal(p.get('master').checked,false);
 assert.equal(p.get('width-value').textContent,'960 px');
 assert.equal(p.writes.length,0);
});
test('nonlocal storage changes are ignored',()=>{
 const p=makePopup();p.load();p.external({enabled:false},'sync');
 assert.equal(p.get('master').checked,true);
});
test('pending writes are not overwritten by stale change events',()=>{
 const p=makePopup();p.load();p.width(960);p.external({exerciseWidth:600});
 assert.equal(p.get('width-value').textContent,'960 px');
 p.ack();
});
