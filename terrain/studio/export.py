"""Run from discovery-island. Export the generated island without the renderer."""
from pathlib import Path
import subprocess,base64
from playwright.sync_api import sync_playwright
src=Path('terrain/study.ts').read_text()
src=src[:src.index('  const renderer=new T.WebGLRenderer')]+src[src.index('  const scene=new T.Scene();',src.index('async function start')):]
src=src[:src.index('  light.shadow.mapSize')]+src[src.index('  const ground=terrain();'):]
src=src[:src.index("  if(new URLSearchParams(location.search).has('bake')")]+"""
  scene.updateMatrixWorld(true);
  const blobs=[];
  function data(attr){
    const a=attr.array;
    const i=blobs.push(new Uint8Array(a.buffer,a.byteOffset,a.byteLength))-1;
    return [i,a.constructor.name,a.length];
  }
  const items=[];
  scene.traverse(obj=>{
    if(!(obj instanceof T.Mesh)||obj===turf||obj.userData.fibres||!obj.material.isMeshStandardMaterial)return;
    const g=obj.geometry,m=obj.material;
    const count=obj.isInstancedMesh?obj.count:1;
    items.push({ground:obj===ground,count,mat:m.color.toArray(),emit:m.emissive.toArray().map(v=>v*m.emissiveIntensity),
      pos:data(g.attributes.position),idx:g.index&&data(g.index),world:obj.matrixWorld.toArray(),
      matrices:obj.instanceMatrix&&data(obj.instanceMatrix),colors:obj.instanceColor&&data(obj.instanceColor)});
  });
  window.items=items;
  window.chunk=(i,k)=>{
    const a=blobs[i].subarray(k,k+196608);let s='';
    for(let j=0;j<a.length;j+=8192)s+=String.fromCharCode(...a.subarray(j,j+8192));
    return btoa(s);
  };
  window.sizes=blobs.map(a=>a.length);
}
start();
"""
out=Path('../studio-data')
out.mkdir(exist_ok=True)
subprocess.run(['../node_modules/.bin/esbuild','--bundle','--loader=ts','--loader:.png=binary','--loader:.gz=binary','--outfile=../../studio-data/model.js'],input=src.encode(),cwd='terrain',check=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page()
 page.on('pageerror',lambda e:print(e,flush=True))
 page.set_default_timeout(180000)
 page.set_content('<main id="study"><div id="viewport"></div></main>')
 page.add_script_tag(path=str(out/'model.js'))
 items=page.evaluate('window.items')
 print(len(items),sum(x['pos'][2]*x['count']//3 for x in items),flush=True)
 (out/'items.json').write_text(page.evaluate('JSON.stringify(window.items)'))
 with (out/'mesh.bin').open('wb') as f:
  for i,size in enumerate(page.evaluate('window.sizes')):
   for k in range(0,size,196608):
    f.write(base64.b64decode(page.evaluate(f'chunk({i},{k})')))
 b.close()
