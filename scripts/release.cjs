const fs=require('node:fs'),path=require('node:path');
const version=process.argv[2];
if(!/^\d+(\.\d+){2,5}$/.test(version||''))throw Error('Usage: node scripts/release.cjs VERSION');
const dest=path.join('versions',version);
if(fs.existsSync(dest))throw Error('Archive already exists');
const html=fs.readFileSync('development/index.html','utf8');
if(!html.includes('3D-Modelling '+version)&&!html.includes('3D-Modelling · '+version))throw Error('Version mismatch');
require('./check.cjs');
fs.mkdirSync(dest,{recursive:true});
for(const f of ['index.html','manifest.webmanifest','icon.svg','sw.js']){
 let s=fs.readFileSync(path.join('development',f),'utf8');
 if(f==='sw.js'){
  const stamp=version.replaceAll('.','');
  s=s.replace(/const CACHE=PREFIX\+'[^']+'/,"const CACHE=PREFIX+'"+stamp+"'");
  fs.writeFileSync(f,s.replace('sbs-dev-','sbs-stable-'));
  fs.writeFileSync(path.join(dest,f),s.replace('sbs-dev-','sbs-archive-'));
 }else{fs.writeFileSync(f,s);fs.writeFileSync(path.join(dest,f),s);}
}
console.log('Release prepared; run checks, then commit.');
