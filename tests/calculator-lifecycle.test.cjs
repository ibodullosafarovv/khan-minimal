const test=require('node:test');
const assert=require('node:assert/strict');
const {makeContent,Node}=require('./content-harness.cjs');
test('proxy disappears when navigating away from an exercise',()=>{
 const c=makeContent();c.load();c.setPanel(false);c.setCheck(false);c.api.scan();
 assert.equal(c.getProxy(),null);
 assert.equal(c.native.hasAttribute('data-km-native-calculator'),false);
});
test('proxy follows replacement native control after a question changes',()=>{
 const c=makeContent();c.load();
 const next=new Node('button');next.textContent='Show Calculator';
 c.setButtons([next]);c.api.scan();
 c.getProxy().click();
 assert.equal(next.clicks,1);
 assert.equal(c.native.clicks,0);
});
test('duplicate native toggles are marked while a single proxy is active',()=>{
 const c=makeContent();const extra=new Node('button');extra.textContent='Show Calculator';
 c.setButtons([c.native,extra]);c.load();
 assert.ok(c.getProxy());
 assert.equal(extra.hasAttribute('data-km-native-calculator'),true);
});
test('missing calculator control does not leave a proxy behind',()=>{
 const c=makeContent();c.load();c.setButtons([]);c.api.scan();
 assert.equal(c.getProxy(),null);
});
