const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {json}=require('./helpers.cjs');
const {packageFiles,packageExtension}=require('../scripts/package.cjs');
const manifest=json('extension/manifest.json');
test('release asset list contains only the expected extension files',()=>{
 assert.deepEqual(packageFiles(manifest),['content.css','content.js','icons/icon-128.png','icons/icon-16.png','icons/icon-32.png','icons/icon-48.png','manifest.json','popup.css','popup.html','popup.js']);
});
const available=['zip','unzip'].every(tool=>!spawnSync(tool,['-v'],{stdio:'ignore'}).error);
test('ZIP contains manifest at root and precisely the allowed assets',{skip:!available},()=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'km-package-'));
 try{
  const archive=packageExtension({outputDir:temp});
  assert.equal(path.basename(archive),'khan-minimal-'+manifest.version+'.zip');
  const list=spawnSync('unzip',['-Z1',archive],{encoding:'utf8'});
  assert.equal(list.status,0,list.stderr);
  assert.deepEqual(list.stdout.trim().split('\n').sort(),packageFiles(manifest));
  const entry=spawnSync('unzip',['-p',archive,'manifest.json'],{encoding:'utf8'});
  assert.equal(JSON.parse(entry.stdout).version,manifest.version);
  const verify=spawnSync('unzip',['-tq',archive],{encoding:'utf8'});
  assert.equal(verify.status,0,verify.stderr);
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
});
test('packaging rejects an asset escaping extension directory',()=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'km-invalid-'));
 try{
  fs.mkdirSync(path.join(temp,'extension'));
  fs.writeFileSync(path.join(temp,'extension','manifest.json'),JSON.stringify({...manifest,action:{...manifest.action,default_popup:'../secret.txt'}}));
  assert.throws(()=>packageExtension({root:temp}),/Unsafe extension asset/);
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
});
