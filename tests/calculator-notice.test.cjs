const test=require('node:test');
const assert=require('node:assert/strict');
const {makeContent,Node}=require('./content-harness.cjs');
test('exact native calculator notice is marked',()=>{
 const c=makeContent();const notice=new Node('p');notice.textContent='You might need: Calculator';
 c.notices.push(notice);c.load();
 assert.equal(notice.hasAttribute('data-km-calculator-notice'),true);
 assert.equal(c.panel.hasAttribute('data-km-calculator-needed'),true);
});
test('question text mentioning calculators is not marked as a notice',()=>{
 const c=makeContent();const question=new Node('p');question.textContent='You might need: Calculator for this question';
 c.notices.push(question);c.load();
 assert.equal(question.hasAttribute('data-km-calculator-notice'),false);
 assert.equal(c.panel.hasAttribute('data-km-calculator-needed'),false);
});
test('notice marker clears when text changes to a different label',()=>{
 const c=makeContent();const notice=new Node('p');notice.textContent='You might need: Calculator';
 c.notices.push(notice);c.load();notice.textContent='Try again';c.api.scan();
 assert.equal(notice.hasAttribute('data-km-calculator-notice'),false);
 assert.equal(c.panel.hasAttribute('data-km-calculator-needed'),false);
});
