const test=require('node:test');
const assert=require('node:assert/strict');
const {makeContent}=require('./content-harness.cjs');
test('floating button forwards precisely one native click and updates its label',()=>{
 const c=makeContent();c.load();const proxy=c.getProxy();
 assert.equal(proxy.textContent,'Show Calculator');
 proxy.click();
 assert.equal(c.native.clicks,1);
 assert.equal(proxy.textContent,'Hide Calculator');
 assert.equal(proxy.getAttribute('aria-expanded'),'true');
 proxy.click();
 assert.equal(c.native.clicks,2);
 assert.equal(proxy.textContent,'Show Calculator');
});
test('repeated scans do not create a replacement proxy',()=>{
 const c=makeContent();c.load();const proxy=c.getProxy();
 c.api.scan();c.api.scan();
 assert.equal(c.getProxy(),proxy);
 assert.equal(c.native.hasAttribute('data-km-native-calculator'),true);
});
test('native disabled state blocks proxy clicks',()=>{
 const c=makeContent();c.native.disabled=true;c.load();
 assert.equal(c.getProxy().disabled,true);
 c.getProxy().click();assert.equal(c.native.clicks,0);
});
test('native aria-disabled state is respected',()=>{
 const c=makeContent();c.native.setAttribute('aria-disabled','true');c.load();
 assert.equal(c.getProxy().disabled,true);
 c.getProxy().click();assert.equal(c.native.clicks,0);
});
test('proxy inherits native font properties',()=>{
 const c=makeContent();c.load();
 assert.equal(c.getProxy().properties.get('font-family'),'Fixture Sans');
 assert.equal(c.getProxy().properties.get('font-size'),'14px');
});
