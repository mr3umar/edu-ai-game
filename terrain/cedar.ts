import * as T from 'three';
import {woodFinish} from './daylight';

import {cedarSheet} from './wood-grain';
export function cedar(color:string){
  const material=woodFinish(color,'timber');
  material.map=cedarSheet();
  material.color.multiplyScalar(1.085);
  material.roughnessMap=material.map;
  material.roughness=.53;
  material.clearcoat=.22;
  material.userData.studioHeight='.006*texelRoughness.g';
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      if(studio){
        float pore=clamp(.915-texelRoughness.g,-.08,.19);
        roughnessFactor=.48+1.2*pore;
        diffuseColor.rgb*=1.-vec3(.54,.69,.86)*pore;
      }`);
  };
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
