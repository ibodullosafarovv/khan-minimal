const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {json}=require('./helpers.cjs');
const {packageExtension}=require('../scripts/package.cjs');
test('missing assets fail before creating a new archive directory',()=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'km-missing-'));
 try {
  fs.mkdirSync(path.join(temp,'extension'));
  fs.writeFileSync(path.join(temp,'extension','manifest.json'),JSON.stringify(json('extension/manifest.json')));
  assert.throws(()=>packageExtension({root:temp}),/Missing extension asset/);
  assert.equal(fs.existsSync(path.join(temp,'artifacts')),false);
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
});
