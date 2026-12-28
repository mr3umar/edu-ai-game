import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {relief} from './daylight';

const V=T.Vector3;
const {sin,cos,PI}=Math;
function group(parent:T.Object3D,x=0,y=0,z=0){
  const child=new T.Group();child.position.set(x,y,z);parent.add(child);return child;
}
function shape(parent:T.Object3D,material:T.Material,geometry:T.BufferGeometry,x=0,y=0,z=0){
  const m=new T.Mesh(geometry,material);
  m.position.set(x,y,z);parent.add(m);return m;
}
function thread(points:T.Vector3[],radius:number){
  return new T.TubeGeometry(new T.CatmullRomCurve3(points),14,radius,6,false);
}

// Folded leaves share a surface function with the embroidered veins.
function capeLeaf(parent:T.Group,color:string,angle:number,length:number,drop:number){
  const leaf=group(parent,0,-.45,0);
  leaf.rotation.y=angle;
  const surface=(t:number,u:number)=>{
    const w=Math.pow(Math.max(0,sin(PI*t)),.68);
    return new V(.32*w*u,-drop*t+.062*sin(PI*2*t)+.08*w*u*u,-t*length);
  };
  const xyz:number[]=[],idx:number[]=[],uv:number[]=[];
  for(let i=0;i<=32;i++)for(let j=0;j<=16;j++){
    const t=i/32;
    xyz.push(...surface(t,j/8-1).toArray());
    uv.push(j/16,t);
    const n=i*17+j;
    if(i&&j)idx.push(n-18,n-17,n,n-18,n,n-1);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(idx);geo.computeVertexNormals();
  shape(leaf,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.84,normalMap:relief('cloth'),normalScale:new T.Vector2(.25,.25)}),geo);
  const gold=new T.MeshStandardMaterial({color:'#f4c465',metalness:.23,roughness:.52});
  const edges:T.BufferGeometry[]=[],veins:T.BufferGeometry[]=[];
  veins.push(thread(Array.from({length:24},(_,i)=>surface(i/24,0)),.008));
  for(const side of [-1,1]){
    edges.push(thread(Array.from({length:30},(_,i)=>surface(i/29,side)),.012));
    for(let n=0;n<4;n++){
      const start=.18+.145*n;
      veins.push(thread(Array.from({length:9},(_,i)=>surface(start+.022*i,side*.09*i)),.005));
    }
  }
  shape(leaf,gold,mergeGeometries(veins));
  shape(leaf,new T.MeshStandardMaterial({color:'#ccda87'}),mergeGeometries(edges));
  return leaf;
}

export function createCompanion(scene:T.Scene){
  const root=group(scene),float=group(root),head=group(float);
  root.name='Leaf companion';root.scale.setScalar(.33);
  const charcoal=new T.MeshPhysicalMaterial({color:'#211f26',roughness:.96,sheen:1,sheenColor:'#77615b',sheenRoughness:.65,
    normalMap:relief('cloth'),normalScale:new T.Vector2(.19,.19)});
  const sphere=new T.SphereGeometry(1,32,20);
  function oval(parent:T.Group,mat:T.Material,x:number,y:number,z:number,w:number,h:number,d:number){
    const m=shape(parent,mat,sphere,x,y,z);m.scale.set(w,h,d);return m;
  }
  // Add a soft convex front to the rounded face.
  const face=new RoundedBoxGeometry(1,.94,.77,10,.335);
  const pos=face.attributes.position;
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    pos.setZ(i,z*(1.09-.32*x*x-.34*y*y));
  }
  face.computeVertexNormals();
  shape(head,charcoal,face);
  const cyan=new T.MeshBasicMaterial({color:'#60ecff'});
  const eyes=[-.181,.181].map(x=>shape(head,cyan,new T.CapsuleGeometry(.039,.094,8,18),x,.014,.415));
  const metal=new T.MeshStandardMaterial({color:'#7cb4bb',emissive:'#235564',metalness:.35,roughness:.36});
  shape(head,metal,new T.TorusGeometry(.143,.012,10,64),.181,.014,.433).rotation.y=.12;
  shape(head,metal,thread([new V(.20,-.128,.429),new V(.24,-.228,.41),new V(.31,-.302,.375),new V(.388,-.331,.31)],.006));
  const mouth=oval(head,cyan,0,-.195,.418,.058,.012,.01);
  mouth.visible=false;
  oval(float,charcoal,0,-.715,0,.22,.263,.215);
  const leaves=[capeLeaf(float,'#74964a',-.16,1.02,.63),capeLeaf(float,'#689852',.59,.86,.42),
    capeLeaf(float,'#88ad57',-.72,1.10,.39),capeLeaf(float,'#99bd69',-1.20,.97,.17)];
  const sage=new T.MeshStandardMaterial({color:'#739555',roughness:.86});
  oval(float,sage,0,-.464,0,.297,.098,.257);
  const gold=new T.MeshStandardMaterial({color:'#dfa143',metalness:.52,roughness:.37});
  const trim=new T.MeshStandardMaterial({color:'#ffe59e',metalness:.32,roughness:.4});
  oval(float,gold,0,-.485,.26,.087,.087,.029);
  shape(float,trim,new T.TorusGeometry(.07,.005,8,36),0,-.485,.28);
  for(const sign of [-1,1])oval(float,trim,sign*.021,-.493,.289,.011,.031,.006).rotation.z=-sign*.72;
  oval(float,trim,0,-.46,.289,.012,.025,.006);
  const hands=[-1,1].map(side=>{
    const hand=group(float,side*.40,-.69,.14);
    oval(hand,charcoal,0,0,0,.096,.097,.064);
    for(let i=-1;i<=1;i++)oval(hand,charcoal,i*.055,.078,.001,.034,i===0?.082:.068,.036).rotation.z=-.18*i;
    oval(hand,charcoal,-side*.088,.024,.026,.039,.07,.04).rotation.z=side*.56;
    return hand;
  });
  const target=new V(),last=new V(),velocity=new V();
  let initialized=false,speaking=false;
  let flank=-1,heading=Math.PI-.45,shoulder=0,lastWalk=-10;
  const turn=(from:number,to:number)=>Math.atan2(sin(to-from),cos(to-from));
  function update(player:T.Vector3,azimuth:number,time:number,dt:number,reduced:boolean,portrait:boolean,cameraPosition?:T.Vector3,readingPosition?:T.Vector3){
    const side=portrait?.52:.72;
    const t=reduced?0:time;
    const speed=initialized?Math.min(1,player.distanceTo(last)/Math.max(dt,.001)):0;
    const moving=speed>.025;
    if(moving){
      heading=Math.atan2(player.x-last.x,player.z-last.z);
      lastWalk=t;
      // Ease around the learner when walking. Orbiting at rest leaves the
      // companion in world space, so it can be seen from every side.
      shoulder+=turn(shoulder,azimuth)*(1-Math.exp(-dt*3));
    }
    last.copy(player);
    target.set(side*cos(shoulder)-.14*sin(shoulder),.918,-side*sin(shoulder)-.14*cos(shoulder)).add(player);
    if(readingPosition)target.copy(readingPosition);
    if(!initialized||reduced)root.position.copy(target);
    else root.position.lerp(target,1-Math.exp(-dt*8));
    velocity.subVectors(target,root.position);
    // A single greeting, then look along the trail and occasionally check in.
    const greeting=reduced?0:1-T.MathUtils.smoothstep(t,.65,1.65);
    const idle=reduced?0:T.MathUtils.smoothstep(t-lastWalk,.55,1.55);
    const cycle=t%18;
    const glance=idle*(T.MathUtils.smoothstep(cycle,8,8.65)-T.MathUtils.smoothstep(cycle,9.2,9.9));
    const scenery=heading+idle*(.74*sin(.83*t)+.32*sin(1.37*t));
    const learner=Math.atan2(player.x-root.position.x,player.z-root.position.z);
    const gaze=readingPosition?learner-.31+.24*sin(.73*t):scenery+turn(scenery,learner)*glance;
    // Use the actual sightline, including the offset in the close-up view.
    const view=cameraPosition?Math.atan2(cameraPosition.x-root.position.x,cameraPosition.z-root.position.z):azimuth;
    const relative=turn(view,gaze);
    // Keep the same cheek visible through small reversals and the +/-PI seam.
    if(sin(relative)*flank<-.55 && cos(relative)>-.72)flank=-flank;
    const profile=.59+.36*Math.abs(sin(relative))+.11*idle*sin(.94*t);
    const offset=flank*T.MathUtils.lerp(profile,1.04,glance);
    const desired=readingPosition?.54+.18*sin(.73*t):T.MathUtils.lerp(offset,-.35,greeting);
    const current=turn(view,root.rotation.y);
    const angle=(!initialized||reduced)?desired:
      T.MathUtils.clamp(T.MathUtils.lerp(current,desired,1-Math.exp(-dt*5)),-1.12,1.12);
    root.rotation.y=view+angle;
    initialized=true;
    float.position.y=.078*sin(t*2.06)+.019*sin(t*3.4);
    const look=.09*sin(.79*t)+.21*(desired-angle);
    head.rotation.set(-.07+.035*sin(t*1.66)+idle*.14*sin(.98*t),look,-.104+.065*sin(1.48*t));
    const blink=Math.exp(-(((t+1.87)%4.73-2.4)**2)/.003);
    for(const eye of eyes)eye.scale.y=1-.93*blink;
    mouth.visible=speaking;
    mouth.scale.y=.017+.015*sin(16*t);
    const wave=greeting*Math.max(0,1-t/2.4)**2;
    hands[0].position.y=-.695+.244*wave+.035*sin(t*2);
    hands[0].rotation.z=2.72-2.14*wave+.36*wave*sin(t*11);
    hands[1].rotation.z=-2.57+.13*sin(t*2.1);
    hands[1].position.y=-.74+.04*cos(t*2);
    leaves.forEach((leaf,i)=>leaf.rotation.x=.06*sin(2.67*t+i*.58)+.21*Math.min(1,velocity.length()*3)+.06*speed);
  }
  return {root,update,setSpeaking:(active:boolean)=>{speaking=active;}};
}
