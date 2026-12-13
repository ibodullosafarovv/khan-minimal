const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {root,json}=require('./helpers.cjs');
const {packageFiles,packageExtension}=require('../scripts/package.cjs');
const available=!spawnSync('zip',['-v'],{stdio:'ignore'}).error;
test('identical extension contents produce identical ZIP bytes despite different mtimes',{skip:!available},()=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'km-repro-'));
 try{
  const extension=path.join(temp,'extension');
  fs.cpSync(path.join(root,'extension'),extension,{recursive:true});
  const first=fs.readFileSync(packageExtension({root:temp}));
  for(const asset of packageFiles(json('extension/manifest.json'))){
   fs.utimesSync(path.join(extension,asset),new Date('2025-01-01'),new Date('2025-01-01'));
  }
  const second=fs.readFileSync(packageExtension({root:temp}));
  assert.deepEqual(first,second);
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
});
