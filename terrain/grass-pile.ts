import * as T from 'three';

// Fine undergrowth between the instanced blades. Tile the edge-crossing tufts
// and filter away fine detail with distance to keep the moving camera stable.
export function grassPile(){
  const canvas=document.createElement('canvas');
  const n=canvas.width=canvas.height=512;
  const ctx=canvas.getContext('2d')!;
  let seed=843;
  function random(){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  }
  ctx.fillStyle='#808080';
  ctx.fillRect(0,0,n,n);
  ctx.lineCap='round';
  for(let i=0;i<5400;i++){
    const x=n*random(),y=n*random();
    const drift=.55*Math.sin(x*.039)+.44*Math.sin(y*.061)+random()-.5;
    for(let j=0;j<6;j++){
      const angle=drift+(random()-.5)*1.65;
      const len=4+random()*12;
      const dx=len*Math.sin(angle),dy=len*Math.cos(angle);
      ctx.lineWidth=.55+random()*1.25;
      ctx.strokeStyle=random()<.52?'rgba(24,24,24,.36)':'rgba(244,244,244,.38)';
      for(const u of x<17?[x,x+n]:x>n-17?[x,x-n]:[x])
        for(const v of y<17?[y,y+n]:y>n-17?[y,y-n]:[y]){
          ctx.beginPath();ctx.moveTo(u,v);
          ctx.quadraticCurveTo(u+dx*.21,v-dy*.61,u+dx,v-dy);
          ctx.stroke();
        }
    }
  }
  const map=new T.CanvasTexture(canvas);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.anisotropy=4;
  return map;
}

// World-space contact mask shared by the terrain and the strands above it.
// Stamp once during planting. Overlapping roots use the strongest shade.
const resolution=768;
const shade=new Uint8Array(resolution*resolution);
export const rootShade=new T.DataTexture(shade,resolution,resolution,T.RedFormat);
rootShade.magFilter=T.LinearFilter;
rootShade.minFilter=T.LinearMipmapLinearFilter;
rootShade.generateMipmaps=true;
rootShade.needsUpdate=true;
export function rootAt(x:number,z:number,radius:number){
  const scale=resolution/18, r=radius*scale;
  const cx=(x+9)*scale-.5,cy=(z+9)*scale-.5;
  for(let j=Math.max(0,Math.ceil(cy-r));j<=Math.min(resolution-1,cy+r);j++){
    for(let i=Math.max(0,Math.ceil(cx-r));i<=Math.min(resolution-1,cx+r);i++){
      const f=Math.max(0,1-((i-cx)**2+(j-cy)**2)/(r*r));
      const k=j*resolution+i;
      shade[k]=Math.max(shade[k],Math.round(255*f*f));
    }
  }
}
