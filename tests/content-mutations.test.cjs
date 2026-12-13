const test=require('node:test');
const assert=require('node:assert/strict');
const {makeContent}=require('./content-harness.cjs');
test('observer watches child and text changes',()=>{
 const c=makeContent();c.load();const o=c.observerOptions();
 assert.equal(o.childList,true);assert.equal(o.subtree,true);assert.equal(o.characterData,true);
});
test('rapid DOM changes share one scheduled scan',()=>{
 const c=makeContent();c.load();c.mutate();c.mutate();c.mutate();
 assert.equal(c.pending(),1);c.flush();assert.equal(c.pending(),0);
});
test('disabled focus does not schedule new scans',()=>{
 const c=makeContent();c.load({enabled:false});c.mutate();
 assert.equal(c.pending(),0);
});
