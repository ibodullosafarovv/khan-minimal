const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const {spawnSync}=require('node:child_process');
const {packageFiles}=require('./package.cjs');
const root=path.resolve(__dirname,'..');
function unzip(args){
 const result=spawnSync('unzip',args,{encoding:'utf8',maxBuffer:4*1024*1024});
 if(result.error)throw result.error;
 if(result.status!==0)throw Error('Invalid ZIP: '+(result.stderr||result.stdout));
 return result.stdout;
}
function verifyPackage(archive,project=root){
 const manifest=JSON.parse(fs.readFileSync(path.join(project,'extension','manifest.json'),'utf8'));
 const expected=packageFiles(manifest);
 const full=path.resolve(archive);
 unzip(['-tq',full]);
 const actual=unzip(['-Z1',full]).trim().split('\n').sort();
 if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error('Unexpected package entries');
 const included=JSON.parse(unzip(['-p',full,'manifest.json']));
 if(JSON.stringify(included)!==JSON.stringify(manifest))throw Error('Packaged manifest differs from source');
 for(const asset of expected){
  const result=spawnSync('unzip',['-p',full,asset],{maxBuffer:4*1024*1024});
  if(result.error||result.status!==0)throw Error('Could not read packaged asset: '+asset);
  if(!result.stdout.equals(fs.readFileSync(path.join(project,'extension',asset))))throw Error('Packaged asset differs: '+asset);
 }
 const digest=crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex');
 return {archive:full,version:manifest.version,entries:actual.length,sha256:digest};
}
if(require.main===module){
 try{
  const manifest=require('../extension/manifest.json');
  const file=process.argv[2]||path.join(root,'artifacts','khan-minimal-'+manifest.version+'.zip');
  const result=verifyPackage(file);
  fs.writeFileSync(result.archive+'.sha256',result.sha256+'  '+path.basename(result.archive)+'\n');
  console.log(JSON.stringify(result,null,2));
 }catch(error){console.error(error.message);process.exitCode=1;}
}
module.exports={verifyPackage};
