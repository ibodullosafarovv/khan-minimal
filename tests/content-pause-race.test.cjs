const test=require('node:test');
const assert=require('node:assert/strict');
const {makeContent}=require('./content-harness.cjs');
test('pausing focus cancels a queued scan',()=>{
 const c=makeContent();c.load();c.mutate();assert.equal(c.pending(),1);
 c.external({enabled:false});
 assert.equal(c.pending(),0);c.flush();
 assert.equal(c.getProxy(),null);
});
test('resuming after cancellation starts with exactly one working proxy',()=>{
 const c=makeContent();c.load();c.mutate();c.external({enabled:false});
 c.external({enabled:true});
 const proxy=c.getProxy();assert.ok(proxy);
 c.mutate();c.flush();assert.equal(c.getProxy(),proxy);
 proxy.click();assert.equal(c.native.clicks,1);
});
