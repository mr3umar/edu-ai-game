import {cedarSheet} from './wood-grain';
import {relief} from './daylight';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const start=new T.Vector2(-2.88,-1.45), end=new T.Vector2(1.36,-4.06);
export const bridgeEnds=new T.Vector4(start.x,start.y,end.x,end.y);
const length=start.distanceTo(end), axis=end.clone().sub(start).normalize();
const along=(x:number,z:number)=>(x-start.x)*axis.x+(z-start.y)*axis.y;
const across=(x:number,z:number)=>(z-start.y)*axis.x-(x-start.x)*axis.y;

export function nearBridge(x:number,z:number,pad=0){
  const s=along(x,z);
  return s>-.51-pad && s<length+.66+pad && Math.abs(across(x,z))<.84+pad;
}

export function atLanding(x:number,z:number,pad=0){
  const s=along(x,z);
  return nearBridge(x,z,pad) && (s<.55+pad || s>length-.55-pad);
}

export function landing(x:number,z:number,y:number){
  const s=along(x,z);
  const blend=1-T.MathUtils.smoothstep(Math.abs(across(x,z)),.8,1.24);
  if(s<length/2)return T.MathUtils.lerp(y,.327,blend*(1-T.MathUtils.smoothstep(Math.abs(s),.29,.69)));
  return T.MathUtils.lerp(y,.54,blend*(1-T.MathUtils.smoothstep(Math.abs(s-length-.24),.57,1.04)));
}

const height=(s:number)=>.364+.21*s/length+.635*Math.sin(Math.PI*s/length);

export function crossing(){
  return Array.from({length:26},(_,i)=>{
    const s=length*i/24;
    return new T.Vector3(start.x+s*axis.x,height(Math.min(length,s)),start.y+s*axis.y);
  });
}

export function addBridge(scene:T.Scene,grain:T.Texture){
  const bridge=new T.Group();
  bridge.position.set(start.x,0,start.y);
  bridge.rotation.y=-Math.atan2(axis.y,axis.x);
  scene.add(bridge);
  function wood(color:string){
    const material=new T.MeshStandardMaterial({color,roughness:.47,normalMap:relief('wood'),normalScale:new T.Vector2(.32,.32)});
    material.onBeforeCompile=shader=>{
      shader.uniforms.plankMap={value:cedarSheet()};
      shader.vertexShader='varying vec3 timber;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n timber=position;');
      shader.fragmentShader='uniform sampler2D plankMap; varying vec3 timber;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        float u=timber.x+.012*timber.z+.008*sin(timber.y*15.+timber.x*4.+timber.z*5.)+.003*sin(timber.y*26.+timber.z*8.);
        vec3 cut=texture2D(plankMap,vec2(u+timber.y*.29,timber.z*.52+timber.y*.17)).rgb;
        diffuseColor.rgb*=cut*1.096;`).replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor+=.58*(.91-cut.g);`);
    };
    return material;
  }
  const maple=wood('#ffe4ae'), edge=wood('#d8935b'), rail=wood('#9ac582'), vein=wood('#719949');
  const boards=['#f59b78','#ffb28b','#ffbd8d','#fca981'].map(wood);
  const slope=(s:number)=>Math.atan((.21+.635*Math.PI*Math.cos(Math.PI*s/length))/length);
  function mesh(geometry:T.BufferGeometry,material:T.Material,x:number,y:number,z:number){
    const obj=new T.Mesh(geometry,material);
    obj.position.set(x,y,z);
    bridge.add(obj);
    return obj;
  }
  function line(points:T.Vector3[],r:number,material:T.Material){
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),points.length*3,r,12),material,0,0,0);
  }
  const step=length/17;
  for(let i=0;i<17;i++){
    const x=(i+.5)*step;
    const plank=new RoundedBoxGeometry(step/Math.cos(slope(x))+.003,.144,1.62,5,.055);
    mesh(plank,boards[(i*7+Math.floor(i/3))%4],x,height(x)-.069,0).rotation.z=slope(x);
  }
  for(let i=0;i<2;i++){
    // Continue the deck over the angled seam with the library path.
    mesh(new RoundedBoxGeometry(.36,.10,1.60+i*.06,4,.045),maple,-.17-i*.34,.313,0);
    mesh(new RoundedBoxGeometry(.36,.105,1.6-i*.12,4,.05),maple,length+.17+i*.34,.513,0);
  }
  const cap=new T.SphereGeometry(.076,20,12);
  const bolt=new T.SphereGeometry(.038,16,10);
  const brass=wood('#eaa447');
  for(const x of [.24,length-.24]){
    mesh(new RoundedBoxGeometry(.52,.36,1.66,4,.08),edge,x,height(x)-.295,0);
  }
  // Seat the timber on weathered stone at both water edges.
  const limestone=new T.MeshStandardMaterial({color:'#d3b49e',map:grain,bumpMap:grain,bumpScale:.034,roughness:.91});
  const base=new T.SphereGeometry(1,28,18);
  for(const x of [.29,length-.37]){
    for(const side of [-1,0,1]){
      const stone=mesh(base,limestone,x,.031,side*.67);
      stone.scale.set(.46,.39+(x>1?.19:0),.48);
      stone.rotation.y=side*.58;
    }
  }
  mesh(new RoundedBoxGeometry(.58,.099,1.59,4,.048),maple,-.27,.303,0);
  // Sweep an oval along a bent stem. The post flares out where it meets the deck.
  const support=new T.LatheGeometry(Array.from({length:31},(_,i)=>{
    const t=i/30;
    const width=.044+.103*(1-T.MathUtils.smoothstep(t,.14,.95));
    return new T.Vector2(width,-.14+.746*t);
  }),28);
  const pos=support.attributes.position;
  for(let i=0;i<pos.count;i++){
    const y=pos.getY(i),t=(y+.14)/.746;
    const bend=-.097*Math.sin(Math.PI*t)*t*1.67;
    pos.setXYZ(i,pos.getX(i)+bend,y,pos.getZ(i)*(.74+.36*t));
  }
  support.computeVertexNormals();
  for(const side of [-1,1]){
    const arch=(dy:number,z:number)=>Array.from({length:41},(_,i)=>{
      const x=length*i/40;
      return new T.Vector3(x,height(x)+dy,z*side);
    });
    line(arch(-.13,.734),.1,edge);
    line(arch(-.06,.792),.048,maple);
    const handrail=arch(.625,.77);
    line(handrail,.076,rail);
    for(const tip of [handrail[0],handrail[40]])mesh(cap,rail,tip.x,tip.y,tip.z);
    for(let i=0;i<=7;i++){
      const x=.062+i*(length-.124)/7,y=height(x);
      const post=mesh(support,maple,x,y,side*.77);
      post.rotation.y=i>3?Math.PI:0;
      mesh(bolt,brass,x,y-.022,side*.88);
      if(i===0||i===7){
        const emblem=(h:number,w:number)=>new T.Vector3(x-.153,y+h,side*.77+w);
        line([emblem(-.053,0),emblem(.08,0),emblem(.227,0)],.007,vein);
        for(const sign of [-1,1]){
          const leaf=mesh(new T.SphereGeometry(1,16,10),vein,x-.154,y+.072+sign*.044,side*.77+sign*.028);
          leaf.scale.set(.015,.056,.020);
          leaf.rotation.x=sign*.53;
        }
      }
    }
  }
}
