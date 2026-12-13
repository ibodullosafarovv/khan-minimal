const test=require('node:test');
const assert=require('node:assert/strict');
const {makeContent}=require('./content-harness.cjs');
test('content script applies all default root feature attributes',()=>{
 const c=makeContent();c.load();
 assert.equal([...c.root.attrs.keys()].filter(key=>key.startsWith('data-km-enable-')).length,9);
 assert.equal(c.root.properties.get('--km-exercise-width'),'820px');
});
test('saved filters and width apply without altering other choices',()=>{
 const c=makeContent();c.load({comments:false,exerciseWidth:900});
 assert.equal(c.root.hasAttribute('data-km-enable-comments'),false);
 assert.equal(c.root.hasAttribute('data-km-enable-navigation'),true);
 assert.equal(c.root.properties.get('--km-exercise-width'),'900px');
});
test('master switch removes all enabled attributes and calculator proxy',()=>{
 const c=makeContent();c.load();assert.ok(c.getProxy());
 c.external({enabled:false});
 assert.equal([...c.root.attrs.keys()].filter(key=>key.startsWith('data-km-enable-')).length,0);
 assert.equal(c.getProxy(),null);
 assert.equal(c.native.hasAttribute('data-km-native-calculator'),false);
});
