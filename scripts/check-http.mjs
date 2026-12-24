import {readFile} from 'node:fs/promises';
const origins=process.argv.slice(2);
if(!origins.length) throw new Error('Usage: node scripts/check-http.mjs http://127.0.0.1:5173 http://127.0.0.1:4173');
const entries=JSON.parse(await readFile(new URL('../docs/baseline-integrity.json', import.meta.url)));
for(const origin of origins){
 let html;
 for(let i=0;i<30;i++){try{html=await (await fetch(origin+'/')).text();break}catch{await new Promise(r=>setTimeout(r,200))}}
 if(!html?.includes('id="stage"'))throw new Error('Entry HTML unavailable: '+origin)
 const paths=new Set(entries.filter(x=>x.path.startsWith('public/')).map(x=>'/'+x.path.slice(7)));
 for(const m of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) paths.add(m[1]);
 for(const p of paths){const response=await fetch(origin+p);if(!response.ok)throw new Error(origin+p+' '+response.status);const bytes=await response.arrayBuffer();if(!bytes.byteLength)throw new Error('Empty '+p)}
 console.log('PASS '+origin+': entry + '+paths.size+' resources returned nonempty HTTP 2xx');
}
