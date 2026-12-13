const test=require('node:test');
const assert=require('node:assert/strict');
const {makeContent,Node}=require('./content-harness.cjs');
test('protected ancestors block generic cleanup',()=>{
 const c=makeContent();const el=new Node();el.closest=()=>new Node('form');
 assert.equal(c.api.safe(el,'comments'),false);
 c.api.mark(el,'comments');assert.equal(el.hasAttribute('data-km-comments'),false);
});
test('interactive descendants block generic cleanup',()=>{
 const c=makeContent();const el=new Node();el.querySelector=()=>new Node('input');
 assert.equal(c.api.safe(el,'recommendations'),false);
});
test('course main area prevents generic navigation removal',()=>{
 const c=makeContent();const el=new Node();el.closest=s=>s.includes('main,article')?new Node('main'):null;
 assert.equal(c.api.safe(el,'navigation'),false);
});
test('unprotected optional content can be marked',()=>{
 const c=makeContent();const el=new Node();
 assert.equal(c.api.safe(el,'donations'),true);
 c.api.mark(el,'donations');assert.equal(el.hasAttribute('data-km-donations'),true);
});
