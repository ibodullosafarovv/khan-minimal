const test=require('node:test');
const assert=require('node:assert/strict');
const {makeContent,Node}=require('./content-harness.cjs');
test('logo styling marks white detail in the symbol, not the wordmark',()=>{
 const c=makeContent();const svg=new Node('svg');
 svg.getBoundingClientRect=()=>({left:0,right:200,width:200,height:32});
 const shape=(fill,right)=>{const n=new Node('path');n.setAttribute('fill',fill);n.getBoundingClientRect=()=>({right,width:10,height:10});return n;};
 const detail=shape('#fff',20),wordmark=shape('#ffffff',170),green=shape('#14a85c',30);
 svg.querySelectorAll=()=>[detail,wordmark,green];c.setLogo(svg);c.api.syncLogoIcon();
 assert.equal(detail.hasAttribute('data-km-logo-detail'),true);
 assert.equal(wordmark.hasAttribute('data-km-logo-detail'),false);
 assert.equal(green.hasAttribute('data-km-logo-detail'),false);
});
