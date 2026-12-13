const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {root,read}=require('./helpers.cjs');
const docs=['README.md','CONTRIBUTING.md','PRIVACY.md','SECURITY.md','docs/BRAND.md','docs/ARCHITECTURE.md','docs/TESTING.md','docs/RELEASING.md','docs/TROUBLESHOOTING.md'];
for(const file of docs)test(file+' relative links resolve',()=>{
 const content=read(file);
 const targets=[...content.matchAll(/\]\(([^)\s]+)\)|(?:href|src)="([^"]+)"/g)].map(m=>m[1]||m[2]);
 for(const target of targets){
  if(/^(?:[a-z]+:|#)/i.test(target))continue;
  const local=target.split('#')[0];
  assert.ok(fs.existsSync(path.resolve(root,path.dirname(file),local)),file+': '+target);
 }
});
