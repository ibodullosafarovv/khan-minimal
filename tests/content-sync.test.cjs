const test=require('node:test');
const assert=require('node:assert/strict');
const {makeContent}=require('./content-harness.cjs');
test('local storage changes update width and feature attributes',()=>{
 const c=makeContent();c.load();c.external({navigation:false,exerciseWidth:680});
 assert.equal(c.root.properties.get('--km-exercise-width'),'680px');
 assert.equal(c.root.hasAttribute('data-km-enable-navigation'),false);
 assert.equal(c.getProxy(),null);
});
test('nonlocal storage changes do not modify the page',()=>{
 const c=makeContent();c.load();c.external({enabled:false,exerciseWidth:600},'sync');
 assert.equal(c.root.hasAttribute('data-km-enable-navigation'),true);
 assert.equal(c.root.properties.get('--km-exercise-width'),'820px');
});
test('missing settings restore the defaults',()=>{
 const c=makeContent();c.load({navigation:false});c.external(undefined);
 assert.equal(c.root.hasAttribute('data-km-enable-navigation'),true);
 assert.ok(c.getProxy());
});
