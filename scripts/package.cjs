const fs=require('node:fs');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
function packageFiles(manifest){
 const files=new Set(['manifest.json',manifest.action.default_popup,'popup.js','popup.css']);
 for(const file of Object.values(manifest.icons||{}))files.add(file);
 for(const file of Object.values(manifest.action.default_icon||{}))files.add(file);
 for(const script of manifest.content_scripts||[])for(const file of [...(script.js||[]),...(script.css||[])])files.add(file);
 return [...files].sort();
}
function packageExtension(options={}){
 const project=options.root||root;
 const extension=path.join(project,'extension');
 const manifest=JSON.parse(fs.readFileSync(path.join(extension,'manifest.json'),'utf8'));
 if(!/^\d+\.\d+\.\d+$/.test(manifest.version))throw Error('Invalid manifest version');
 const files=packageFiles(manifest);
 // Validate the entire allowlist before opening or replacing any output archive.
 for(const file of files){
  if(typeof file!=='string'||!file||file.startsWith('-')||file.includes('\\')||path.isAbsolute(file)||file.split('/').includes('..'))throw Error('Unsafe extension asset: '+file);
  const full=path.join(extension,file);
  if(!fs.existsSync(full))throw Error('Missing extension asset: '+file);
  if(!fs.lstatSync(full).isFile()||!fs.realpathSync(full).startsWith(fs.realpathSync(extension)+path.sep))throw Error('Not a regular extension asset: '+file);
 }
 const dest=path.resolve(options.outputDir||path.join(project,'artifacts'));
 fs.mkdirSync(dest,{recursive:true});
 const archive=path.join(dest,'khan-minimal-'+manifest.version+'.zip');
 const temp=fs.mkdtempSync(path.join(dest,'.pack-'));
 const draft=path.join(temp,'extension.zip');
 const staging=path.join(temp,'stage');
 // Normalize metadata so identical inputs produce identical archives with
 // the same ZIP implementation, independent of checkout timestamps.
 const epoch=new Date('2000-01-01T00:00:00Z');
 try{
  for(const file of files){
   const target=path.join(staging,file);
   fs.mkdirSync(path.dirname(target),{recursive:true});
   fs.copyFileSync(path.join(extension,file),target);
   fs.chmodSync(target,0o644);
   fs.utimesSync(target,epoch,epoch);
  }
  const result=spawnSync('zip',['-q','-X',draft,...files],{cwd:staging,encoding:'utf8',env:{...process.env,TZ:'UTC',ZIPOPT:''}});
  if(result.error)throw result.error;
  if(result.status!==0)throw Error(result.stderr||'zip exited with status '+result.status);
  fs.renameSync(draft,archive);
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
 return archive;
}
if(require.main===module){try{console.log('Packaged '+packageExtension());}catch(error){console.error(error.message);process.exitCode=1;}}
module.exports={packageFiles,packageExtension};
