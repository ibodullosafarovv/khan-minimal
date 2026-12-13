const test=require('node:test');
const assert=require('node:assert/strict');
const {makePopup}=require('./popup-harness.cjs');
test('rapid changes serialize storage writes and retain the latest snapshot',()=>{
 const p=makePopup();p.load();p.toggle('donations',false);
 p.toggle('comments',false);p.width(960);
 assert.equal(p.writes.length,1);
 assert.equal(p.pending(),1);
 assert.equal(p.get('save-status').textContent,'Saving…');
 p.ack();
 assert.equal(p.writes.length,2);
 assert.equal(p.writes[1].donations,false);
 assert.equal(p.writes[1].comments,false);
 assert.equal(p.writes[1].exerciseWidth,960);
 p.ack();
 assert.equal(p.pending(),0);
 assert.equal(p.get('save-status').textContent,'Saved on this device');
});
test('write failure with newer pending settings still flushes latest snapshot',()=>{
 const p=makePopup();p.load();p.width(800);p.width(1000);
 p.ack('failed first write');
 assert.equal(p.writes[1].exerciseWidth,1000);
 p.ack();
 assert.equal(p.get('save-status').textContent,'Saved on this device');
});
