import fs from 'fs'; import vm from 'vm';
const src = fs.readFileSync('public/assets/assets.js','utf8');
const bad = ['fetch(','XMLHttpRequest','WebAssembly','new Worker','type="module"','.glb','eval(','new Function','http://','https://'].filter(s=>src.includes(s));
const w = {}; vm.runInNewContext(src, {window:w}); const A = w.__NW_ASSETS;
let tot = 0;
for (const [n,m] of Object.entries(A.meshes)) {
  const b = Buffer.from(m.b64,'base64'); const ab = b.buffer.slice(b.byteOffset,b.byteOffset+b.length);
  let o=0; const v=m.vCount;
  const pos=new Int16Array(ab,o,v*3); o+=v*6; const nr=new Int8Array(ab,o,v*2); o+=v*2; if(o%2)o++;
  const uv=new Uint16Array(ab,o,v*2); o+=v*4; let ex=null;
  if(m.hasColor){ex=new Uint8Array(ab,o,v*4);o+=v*4}else if(m.hasAttr){ex=new Uint8Array(ab,o,v);o+=v;if(o%2)o++}
  const idx=new Uint16Array(ab,o,m.iCount); o+=m.iCount*2;
  let mx=0; for(const i of idx) mx=Math.max(mx,i);
  const mn=[1e9,1e9,1e9],MX=[-1e9,-1e9,-1e9];
  for(let i=0;i<v;i++)for(let k=0;k<3;k++){const x=m.min[k]+(pos[i*3+k]+32768)/65535*m.span[k];mn[k]=Math.min(mn[k],x);MX[k]=Math.max(MX[k],x)}
  tot+=m.tris;
  console.log(n.padEnd(18),'v',v,'tris',m.tris,'bytesOK',o===ab.byteLength,'maxIdx<v',mx<v,'bbox',mn.map(x=>x.toFixed(3)).join(','),'|',MX.map(x=>x.toFixed(3)).join(','), ex&&m.hasAttr?('attr max '+Math.max(...ex)):'');
}
console.log('TOTAL tris',tot,'forbidden hits:',bad.length?bad:'none');
