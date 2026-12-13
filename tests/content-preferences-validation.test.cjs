const test=require('node:test');
const assert=require('node:assert/strict');
const {makeContent}=require('./content-harness.cjs');
test('invalid preference types are ignored rather than coerced',()=>{
 const c=makeContent();c.load({enabled:'false',navigation:null,comments:0,exerciseWidth:'700'});
 assert.equal(c.root.hasAttribute('data-km-enable-navigation'),true);
 assert.equal(c.root.hasAttribute('data-km-enable-comments'),true);
 assert.equal(c.root.properties.get('--km-exercise-width'),'820px');
});
test('valid false values survive normalization alongside malformed keys',()=>{
 const c=makeContent();c.load({comments:false,donations:'off',exerciseWidth:831});
 assert.equal(c.root.hasAttribute('data-km-enable-comments'),false);
 assert.equal(c.root.hasAttribute('data-km-enable-donations'),true);
 assert.equal(c.root.properties.get('--km-exercise-width'),'840px');
});
test('malformed preference updates are normalized too',()=>{
 const c=makeContent();c.load();c.external({navigation:0,exerciseWidth:Infinity});
 assert.equal(c.root.hasAttribute('data-km-enable-navigation'),true);
 assert.equal(c.root.properties.get('--km-exercise-width'),'820px');
});
