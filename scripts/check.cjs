const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dirs=['.','development',...fs.readdirSync('versions').map(v=>path.join('versions',v))];
for(const d of dirs){
 const html=fs.readFileSync(path.join(d,'index.html'),'utf8');
 const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
 if(!scripts.length)throw Error(d+': no scripts');
 scripts.forEach((s,i)=>new vm.Script(s[1],{filename:d+'/inline-'+i+'.js'}));
 new vm.Script(fs.readFileSync(path.join(d,'sw.js'),'utf8'));
 const m=JSON.parse(fs.readFileSync(path.join(d,'manifest.webmanifest'),'utf8'));
 for(const p of [m.start_url,...m.icons.map(i=>i.src)])if(!fs.existsSync(path.join(d,p)))throw Error(d+': missing '+p);
 console.log('PASS '+d);
}
