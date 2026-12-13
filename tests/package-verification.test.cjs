const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {root,json}=require('./helpers.cjs');
const {packageExtension}=require('../scripts/package.cjs');
const {verifyPackage}=require('../scripts/verify-package.cjs');
const available=['zip','unzip'].every(tool=>!spawnSync(tool,['-v'],{stdio:'ignore'}).error);
test('package verification checks exact bytes and returns a SHA-256 digest',{skip:!available},()=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'km-verify-'));
 try{
  const archive=packageExtension({outputDir:temp});
  const result=verifyPackage(archive);
  assert.equal(result.version,json('extension/manifest.json').version);
  assert.equal(result.entries,10);
  assert.match(result.sha256,/^[a-f0-9]{64}$/);
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
});
test('verification rejects an archive with stale asset contents',{skip:!available},()=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'km-stale-'));
 try{
  fs.cpSync(path.join(root,'extension'),path.join(temp,'extension'),{recursive:true});
  const archive=packageExtension({root:temp});
  fs.appendFileSync(path.join(temp,'extension','popup.css'),'\n/* changed */\n');
  assert.throws(()=>verifyPackage(archive,temp),/Packaged asset differs/);
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
});
