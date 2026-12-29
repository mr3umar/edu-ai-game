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

const gradient=(s:number)=>(.21+.635*Math.PI*Math.cos(Math.PI*s/length))/length;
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
    const material=new T.MeshStandardMaterial({color,roughness:.47,normalMap:relief('wood'),normalScale:new T.Vector2(.12,.12)});
    material.userData.satin=true;
    material.userData.studioHeight='.007*cut.g';
    material.onBeforeCompile=shader=>{
      shader.uniforms.plankMap={value:cedarSheet()};
      shader.vertexShader='varying vec3 timber;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n timber=position;');
      shader.fragmentShader='uniform sampler2D plankMap; varying vec3 timber;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        float u=timber.x+.012*timber.z+.008*sin(timber.y*15.+timber.x*4.+timber.z*5.)+.003*sin(timber.y*26.+timber.z*8.);
        vec3 cut=texture2D(plankMap,vec2(u+timber.y*.29,timber.z*.52+timber.y*.17)).rgb;
        diffuseColor.rgb*=cut*1.096;`).replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor+=.58*(.91-cut.g);
        if(studio){
          float pore=clamp(.915-cut.g,-.08,.19);
          roughnessFactor+=.78*pore;
          diffuseColor.rgb*=1.-vec3(.57,.7,.83)*pore;
        }`);
    };
    return material;
  }
  const maple=wood('#ffe2bf'),edge=wood('#c38451'),trim=wood('#edaa73');
  const rail=new T.MeshStandardMaterial({color:'#78a77b',roughness:.41});
  const boards=['#ef9172','#f99f7c','#f69b78','#f39273'].map(wood);
  function mesh(geometry:T.BufferGeometry,material:T.Material,x=0,y=0,z=0){
    const obj=new T.Mesh(geometry,material);
    obj.position.set(x,y,z);
    bridge.add(obj);
    return obj;
  }
  function line(points:T.Vector3[],r:number,material:T.Material){
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),points.length*2,r,r>=.045?28:12),material);
  }
  // The deep arch carries the planks all the way across the channel.
  const depth=(x:number)=>.335+.095*(2*x/length-1)**2;
  const arch=new T.BoxGeometry(length,1,1.55,96,1,1);
  const p=arch.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i)+length/2;
    p.setXYZ(i,x,height(x)-.12-(.5-p.getY(i))*(depth(x)-.12),p.getZ(i));
  }
  arch.computeVertexNormals();
  mesh(arch,edge);
  const step=length/15;
  const sill=wood('#f6b689');
  for(const material of [sill,...boards])material.vertexColors=true;
  for(let i=0;i<15;i++){
    const x=(i+.5)*step;
    const plank=new RoundedBoxGeometry(step+.016,.176,1.51,5,.037);
    const tint=new T.BufferAttribute(new Float32Array(plank.attributes.position.count*3),3);
    plank.setAttribute('color',tint);
    // Shear the rounded treads along the walking profile, including their lips.
    const v=plank.attributes.position,n=plank.attributes.normal;
    for(let j=0;j<v.count;j++){
      const s=x+v.getX(j);
      const slope=gradient(s);
      // Darken the recessed edges without a gap in the walking surface.
      const lip=T.MathUtils.smoothstep(Math.abs(v.getX(j)),step/2-.03,step/2+.006);
      tint.setXYZ(j,1-.31*lip,1-.43*lip,1-.49*lip);
      v.setY(j,v.getY(j)+height(s)-height(x));
      n.setX(j,n.getX(j)-slope*n.getY(j));
    }
    plank.normalizeNormals();
    mesh(plank,i===0||i===14?sill:boards[i%4],x,height(x)-.088,0);
  }
  for(let i=0;i<2;i++){
    mesh(new RoundedBoxGeometry(.36,.10,1.60+i*.06,4,.028),maple,-.17-i*.34,.313,0);
    mesh(new RoundedBoxGeometry(.36,.105,1.6-i*.12,4,.028),maple,length+.17+i*.34,.52,0);
  }
  const limestone=new T.MeshStandardMaterial({color:'#c6aba0',map:grain,bumpMap:grain,bumpScale:.034,roughness:.91});
  const base=new T.SphereGeometry(1,32,22);
  for(const x of [.23,length-.29]){
    for(const side of [-1,0,1]){
      const stone=mesh(base,limestone,x,.005,side*.69);
      stone.scale.set(.48,.36+(x>1?.16:0),.48);
      stone.rotation.y=side*.58;
    }
  }
  const cap=new T.SphereGeometry(.084,32,20);
  const pin=new T.SphereGeometry(1,20,12);
  const bronze=wood('#ac6a34'),brass=wood('#f0b76d');
  const sage=wood('#aab77a');
  const railY=(x:number)=>height(x)+.605+.145*Math.sin(Math.PI*x/length);
  for(const side of [-1,1]){
    const curve=(y:(x:number)=>number,z:number,overhang=0)=>Array.from({length:51},(_,i)=>{
      const x=(length+2*overhang)*i/50-overhang;
      return new T.Vector3(x,y(x),z*side);
    });
    line(curve(x=>height(x)-.065,.77),.074,trim);
    const handrail=curve(railY,.798,.045);
    line(handrail,.084,rail);
    for(const tip of [handrail[0],handrail[50]])mesh(cap,rail,tip.x,tip.y,tip.z);
    for(let i=0;i<7;i++){
      const terminal=i===0||i===6;
      const x=.105+i*(length-.21)/6, inward=i<3?1:-1;
      // Outer ribs curl under the stringer. The wider terminal posts have
      // a flatter face for the three-leaf marquetry at each entrance.
      const bend=(h:number)=>terminal?inward*.079*T.MathUtils.smoothstep(h,.12,.63):
        inward*(-.118*Math.sin(Math.PI*(h+.32)/.99)+.045);
      const sections=40,sides=32;
      const vertices:number[]=[],indices:number[]=[],uv:number[]=[];
      const power=(a:number)=>Math.sign(a)*Math.abs(a)**(terminal?.47:.78);
      const low=terminal?-.34:-depth(x)-.038;
      const high=railY(x+bend(.68))-height(x);
      for(let j=0;j<=sections;j++){
        const t=j/sections,h=T.MathUtils.lerp(low,high,t);
        const taper=T.MathUtils.smoothstep(h,.035,high);
        const wrap=terminal?0:Math.pow(Math.max(0,1-t),2.4);
        const width=(terminal?.157:.155)*(1-.48*taper);
        const radius=(terminal?.204:.122)*(1-.63*taper);
        for(let k=0;k<sides;k++){
          const a=2*Math.PI*k/sides;
          const dx=bend(h)+width*power(Math.cos(a));
          const z=side*(.798+.13*Math.sin(Math.PI*wrap)-.16*wrap)+radius*power(Math.sin(a));
          const follow=terminal?0:1-T.MathUtils.smoothstep(h,0,.55);
          vertices.push(dx,h+follow*(height(x+dx)-height(x)),z);
          uv.push(k/sides,t);
          if(j<sections){
            const b=j*sides+k,c=j*sides+(k+1)%sides;
            indices.push(b,b+sides,c,c,b+sides,c+sides);
          }
        }
      }
      for(let k=1;k<sides-1;k++){
        const top=sections*sides;
        indices.push(0,k,k+1,top,top+k+1,top+k);
      }
      const post=new T.BufferGeometry();
      post.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
      post.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      post.setIndex(indices);
      post.computeVertexNormals();
      mesh(post,maple,x,height(x),0);
      if(!terminal)continue;
      for(const [mat,r,z] of [[bronze,.044,.999],[brass,.032,1.011]] as const){
        mesh(pin,mat,x,height(x)+.025,side*z).scale.set(r,r,.015);
      }
      const face=(h:number,w:number,offset=0)=>new T.Vector3(
        x+inward*(-.157+.155*T.MathUtils.smoothstep(h,.12,.63)-offset),height(x)+h,side*.798+w);
      line([face(-.029,0),face(.09,0),face(.18,0),face(.246,0)],.008,bronze);
      for(const sign of [-1,0,1]){
        const h=sign?.113:.245;
        // A tapered lens with a narrow walnut border follows the curved face.
        for(const [mat,scale,offset] of [[bronze,1,.005],[sage,.79,.009]] as const){
          const leaf=new T.SphereGeometry(1,20,16);
          const a=leaf.attributes.position;
          for(let j=0;j<a.count;j++){
            const u=a.getY(j),w=a.getZ(j)*Math.sqrt(1-u*u);
            const point=face(h+scale*(.075*u-.022*w*sign),sign*.048+scale*(.047*sign*u+.039*w),offset+.006*a.getX(j)*inward);
            a.setXYZ(j,point.x,point.y,point.z);
          }
          leaf.computeVertexNormals();
          mesh(leaf,mat);
        }
      }
    }
  }
}
