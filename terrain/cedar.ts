import * as T from 'three';
import {woodFinish} from './daylight';

// A single sheet of warped long fibres shared by all the treehouse boards.
// Each component samples its own cut before geometry is batched.
let sheet:T.DataTexture|undefined;
function cedarSheet(){
  if(sheet)return sheet;
  const w=512,h=1024,bytes=new Uint8Array(w*h*4);
  let state=58351;
  const rand=()=>((state=Math.imul(1664525,state)+1013904223|0)>>>0)/4294967296;
  const field=Float32Array.from({length:256*256},()=>rand()-.5);
  function noise(x:number,y:number){
    const i=Math.floor(x),j=Math.floor(y);
    const u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);
    const at=(x:number,y:number)=>field[(x&255)+256*(y&255)];
    return (1-b)*((1-a)*at(i,j)+a*at(i+1,j))+b*((1-a)*at(i,j+1)+a*at(i+1,j+1));
  }
  for(let i=0;i<w*h;i++){
    const x=(i%w)/w,y=Math.floor(i/w)/h;
    let u=x+.049*noise(6*x,4*y)+.009*noise(24*x,12*y);
    let knot=0;
    for(const [cx,cy] of knots){
      const dx=x-cx,dy=(y-cy)*1.28,r=dx*dx+dy*dy;
      if(r>.014)continue;
      u+=dx*2.8*Math.exp(-r*720);
      knot+=.21*Math.exp(-r*13000)+.07*Math.cos(Math.sqrt(r)*445)*Math.exp(-r*1550);
    }
    const shade=.92+.12*noise(21*u,y*2)+.115*noise(80*u,y*6)+.105*noise(185*u,y*13)+.06*(rand()-.5)-knot;
    const k=i*4;
    bytes[k]=Math.min(255,255*shade);
    bytes[k+1]=Math.min(255,255*(1.15*shade-.14));
    bytes[k+2]=Math.min(255,255*(1.26*shade-.24));
    bytes[k+3]=255;
  }
  sheet=new T.DataTexture(bytes,w,h);
  sheet.wrapS=sheet.wrapT=T.MirroredRepeatWrapping;
  sheet.generateMipmaps=true;sheet.minFilter=T.LinearMipmapLinearFilter;
  sheet.magFilter=T.LinearFilter;sheet.anisotropy=4;sheet.needsUpdate=true;
  return sheet;
}
const knots=[[.18,.22],[.63,.76],[.84,.32],[.38,.57]];

export function cedar(color:string){
  const material=woodFinish(color,'timber');
  material.map=cedarSheet();
  material.color.multiplyScalar(1.085);
  material.roughness=.45;
  material.clearcoat=.29;
  material.onBeforeCompile=()=>{};
  material.customProgramCacheKey=()=> 'treehouse-cedar';
  return material;
}

export function cutBoard(g:T.BufferGeometry,part:number){
  const {position:p,uv}=g.attributes;
  const u0=Math.abs(Math.sin(part*34.49))*.81,v0=Math.abs(Math.sin(part*16.33))*.62;
  const width=.89+.19*Math.sin(part*74.1);
  g.computeBoundingBox();
  const span=g.boundingBox!.getSize(new T.Vector3());
  const upright=span.y>Math.max(span.x,span.z);
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    let u=x+z*.53,v=y;
    if(g instanceof T.TubeGeometry){
      u=uv.getY(i)*.29;v=uv.getX(i)*span.length();
    }else if(g instanceof T.CylinderGeometry && upright){
      u=uv.getX(i)*span.x*Math.PI;
    }else if(!upright){
      u=y+z*.69;v=x;
      if(span.z>span.x){u=y+.69*x;v=z;}
    }
    uv.setXY(i,u0+u*width,v0+v*.36);
  }
}
