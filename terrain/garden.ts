import {thinSurface} from './studio/transmission';
import {mossNap} from './verge';
import {trailDistance} from './trail';
import {rootAt} from './grass-pile';
import {inLibrary} from './library';
import {velvet,cushion} from './velvet';
import {woodFinish} from './daylight';
import {bellPetals,blossomTrees} from './botany';
import { nearBridge } from './bridge';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

type HeightField = (x: number, z: number) => number;
type Placement = { position: T.Vector3; rotation: T.Quaternion; scale: T.Vector3; color: T.Color };

function texture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d')!);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
export function texturedLeaf() {
  return texture(128, 256, ctx => {
    const fade = ctx.createLinearGradient(0, 0, 128, 0);
    fade.addColorStop(0,'#fffedc');
    fade.addColorStop(.18,'#edf0d6');
    fade.addColorStop(.49,'#e2e9ca');
    fade.addColorStop(.51,'#f9f9dd');
    fade.addColorStop(.84,'#edf0d6');
    fade.addColorStop(1,'#fffedc');
    ctx.fillStyle=fade;
    ctx.fillRect(0,0,128,256);
    const base=ctx.createLinearGradient(0,0,0,256);
    base.addColorStop(0,'#fff4ba08');
    base.addColorStop(.55,'#4662240c');
    base.addColorStop(1,'#24481888');
    ctx.fillStyle=base;
    ctx.fillRect(0,0,128,256);
    ctx.lineCap='round';
    for(const sign of [-1,1]){
      for(let i=0;i<7;i++){
        const y=225-i*28, reach=54*Math.sin(Math.PI*(i+1)/9);
        ctx.beginPath();ctx.moveTo(64,y);
        ctx.bezierCurveTo(64+sign*reach*.28,y-5,64+sign*reach*.83,y-18,64+sign*reach,y-38);
        ctx.strokeStyle='#46622528';ctx.lineWidth=3;ctx.stroke();
        ctx.strokeStyle='#ffffb98a';ctx.lineWidth=1.3;ctx.stroke();
      }
    }
  });
}
export function leafGeometry(){return cushion(true);}
function pack(scene: T.Scene, geo: T.BufferGeometry, material: T.Material, items: Placement[]) {
  if (!items.length) return;
  const set=new T.InstancedMesh(geo,material,items.length);
  const matrix=new T.Matrix4();
  items.forEach((item,index)=>{
    set.setMatrixAt(index,matrix.compose(item.position,item.rotation,item.scale));
    set.setColorAt(index,item.color);
  });
  scene.add(set);
  return set;
}
const up = new T.Vector3(0,1,0);
function placement(position: T.Vector3, scale: [number,number,number], color: string, rotation=new T.Quaternion()): Placement{
  return {position,scale:new T.Vector3(...scale),color:new T.Color(color),rotation};
}
function tube(scene:T.Scene, points:T.Vector3[], radius:number, material:T.Material,segments=16) {
  const curve=new T.CatmullRomCurve3(points);
  const sides=radius>.025?22:radius>.012?16:9;
  if(radius>.01&&points.length>=5)segments=Math.max(segments,40);
  const geo=new T.TubeGeometry(curve,segments,radius,sides,false);
  if(radius>.025){
    const pos=geo.attributes.position;
    for(let row=0;row<=segments;row++){
      const t=row/segments, center=curve.getPointAt(t);
      for(let j=0;j<=sides;j++){
        const i=row*(sides+1)+j;
        const taper=1.13-.79*t+.44*Math.exp(-16*t);
        const point=new T.Vector3().fromBufferAttribute(pos,i).sub(center).multiplyScalar(taper).add(center);
        pos.setXYZ(i,point.x,point.y,point.z);
      }
    }
    geo.computeVertexNormals();
  }
  const mesh=new T.Mesh(geo,material);
  scene.add(mesh);
  return curve;
}

export function addGarden(scene:T.Scene, lift:HeightField, bank:HeightField, path:(z:number)=>number) {
  const leaves:Placement[]=[],leaflets:Placement[]=[];
  const moss:Placement[]=[];
  const bells:Placement[]=[];
  const calyx:Placement[]=[];
  const petals:Placement[]=[];
  const centers:Placement[]=[];
  const pads:Placement[]=[];
  const green=velvet({color:'#729338'});
  const stalk=velvet({color:'#a6b951'});
  const wood=woodFinish('#b88b47','bark');
  wood.emissive.setHex(0x3c240b);
  const branches=new T.Scene();
  const random=(()=>{let s=7083;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};})();
  const at=(x:number,z:number)=>new T.Vector3(x,lift(x,z),z);
  const originOf=(position:T.Vector3,x:number,y:number,z:number)=>position.clone().add(new T.Vector3(x,y,z));

  function addLeaf(root:T.Vector3, azimuth:number, rise:number, length:number, width:number, color:string) {
    const rotation=new T.Quaternion().setFromEuler(new T.Euler(rise,azimuth,0,'YXZ'));
    leaves.push(placement(root,[width,length,length*.65],color,rotation));
  }
  function addMoss(root:T.Vector3, radius:number, color:string){
    rootAt(root.x,root.z,radius*1.72);
    moss.push(placement(originOf(root,0,radius*.21,0),[radius,radius*.58,radius*.87],color));
  }
  function rosette(root:T.Vector3,size:number){
    rootAt(root.x,root.z,size*.76);
    const shades=['#6f942e','#7eaa41','#a5bc55','#51772a'];
    for(let i=0;i<8;i++) {
      const length=size*(.74+.25*random());
      addLeaf(originOf(root,0,.025,0),i*2.40,.62+random()*.62,length,length*(.35+random()*.16),shades[i%4]);
    }
  }
  function fern(root:T.Vector3,size:number){
    rootAt(root.x,root.z,size*.76);
    const colors=['#7eae66','#a8c95c','#609966','#9bbb52'];
    for(let strand=0;strand<4;strand++){
      const angle=strand*1.57+.31;
      const dx=Math.sin(angle),dz=Math.cos(angle);
      const points=[root,originOf(root,dx*.12*size,size*.33,dz*.12*size),
        originOf(root,dx*.39*size,size*.72,dz*.39*size),originOf(root,dx*.72*size,size*.80,dz*.72*size),
        originOf(root,dx*.81*size,size*.68,dz*.81*size)];
      const curve=tube(branches,points,.015*size,stalk,32);
      const lateral=new T.Vector3(dz,0,-dx);
      for(let i=0;i<10;i++){
        const t=.21+i*.079;
        const tangent=curve.getTangentAt(t);
        const normal=tangent.clone().cross(lateral).normalize();
        for(const side of [-1,1]){
          const base=curve.getPointAt(t+.009*side);
          const along=lateral.clone().multiplyScalar(side).addScaledVector(tangent,.38+.51*t).normalize();
          const across=along.clone().cross(normal).normalize();
          const rotation=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(across,along,normal));
          const length=size*(.31-.16*t)*(.88+.13*Math.sin(3*t));
          leaflets.push(placement(base,[size*(.127-.032*t),length,length*.74],colors[strand],rotation));
        }
      }
      addLeaf(curve.getPointAt(.94),angle,1.92,size*.14,size*.073,colors[strand]);
    }
  }
  function bellClump(root:T.Vector3,size:number){
    rootAt(root.x,root.z,size*.76);
    for(let i=0;i<3;i++){
      const angle=i*2.39+.22,dx=Math.sin(angle),dz=Math.cos(angle);
      const h=size*(.74+i*.14);
      const end=originOf(root,dx*.27*size,h-.085*size,dz*.27*size);
      tube(branches,[root,originOf(root,dx*.10*size,h*.49,dz*.10*size),
        originOf(root,dx*.19*size,h,dz*.19*size),originOf(root,dx*.255*size,h-.016*size,dz*.255*size),end],.019*size,green,32);
      const orientation=new T.Quaternion().setFromEuler(new T.Euler(.12,angle,(-.14+i*.08)));
      calyx.push(placement(end,[size*.052,size*.042,size*.052],'#83a43c',orientation));
      const base=new T.Vector3(0,-size*.103,0).applyQuaternion(orientation).add(end);
      bells.push(placement(base,[size*.126,size*.226,size*.126],i%2?'#ffc535':'#ffd740',orientation));
    }
    rosette(root,size*.56);
  }
  function daisyPatch(root:T.Vector3,size:number){
    rootAt(root.x,root.z,size*.76);
    for(let i=0;i<5;i++){
      const angle=i*2.40, x=root.x+Math.cos(angle)*size*.29, z=root.z+Math.sin(angle)*size*.29;
      if(Math.abs(x-path(z))<1.23 || bank(x,z)<-.09)continue;
      const bottom=at(x,z);
      const flower=originOf(bottom,.015,size*(.21+random()*.20),.01);
      const tilt=.35+random()*.5;
      const face=new T.Quaternion().setFromEuler(new T.Euler(tilt,random()*2-1,0,'YXZ'));
      tube(branches,[bottom,bottom.clone().lerp(flower,.48),flower],.008*size,green,5);
      centers.push(placement(flower,[size*.046,size*.028,size*.046],'#ffb62b',face));
      for(let j=0;j<5;j++){
        const branch=j*Math.PI*.4+angle;
        const pos=new T.Vector3(Math.cos(branch)*size*.064,size*.002,Math.sin(branch)*size*.064).applyQuaternion(face).add(flower);
        const rotation=face.clone().multiply(new T.Quaternion().setFromAxisAngle(up,-branch)).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),.29));
        petals.push(placement(pos,[size*.053,size*.018,size*.042],i%2?'#fff6d3':'#fff9e7',rotation));
      }
    }
  }
  function curlTree(root:T.Vector3,size:number){
    rootAt(root.x,root.z,size*.76);
    const yaw=Math.atan2(-3.54-root.x,4.25-root.z)+.36*(random()-.5);
    const local=(x:number,y:number,z=0)=>new T.Vector3(x,y,z).multiplyScalar(size).applyAxisAngle(up,yaw).add(root);
    const trunk=tube(branches,[local(0,-.08),local(-.09,.29),local(.03,.71),local(-.06,1.01),local(.07,1.22)],.084*size,wood,26);
    const shades=['#a8d363','#8bc99d','#d8e883','#69b689','#b0d975'];
    for(let i=0;i<4;i++){
      const a=i*Math.PI*.5;
      tube(branches,[local(0,.22),local(.13*Math.cos(a),.065,.13*Math.sin(a)),local(.29*Math.cos(a),-.065,.29*Math.sin(a))],.047*size,wood);
    }
    for(const side of [-1,1]){
      const height=side===1?.41:.25;
      const fork=trunk.getPoint(height);
      const reach=side*(.55+.12*random());
      const y=height+.52;
      const points=[fork,local(reach*.32,height+.18),local(reach*.59,y-.12)];
      for(let k=0;k<=26;k++){
        const a=k*.27, r=.23-.0075*k;
        points.push(local(reach-side*r*Math.cos(a),y+r*Math.sin(a),.04*Math.sin(a)));
      }
      const branch=tube(branches,points,.048*size,wood,56);
      for(let k=0;k<7;k++){
        const a=k*.48;
        const base=branch.getPoint((2+k*1.75)/28);
        addLeaf(base,yaw+side*(k%2?.84:2.35),.54+a*.37,size*(.38-.016*k),size*.20,shades[k%5]);
      }
    }
    for(let i=0;i<15;i++){
      const inner=i>8;
      const length=size*(inner?.54:.67)*(.87+random()*.24);
      addLeaf(trunk.getPoint(inner?.99:.89),yaw+2.4*i,inner?.85+random()*.29:1.42+random()*.34,
        length,length*.95,shades[i%5]);
    }
    // A second tier of pendant leaves below each small crown.
    const crownColors=['#a6ce87','#8dcaac','#c6df8d','#e0b5df','#dec2ed'];
    for(let i=0;i<11;i++){
      const angle=yaw+i*2.4;
      const length=size*(.44+.14*Math.cos(i*13.7));
      addLeaf(trunk.getPoint(.825),angle,1.84+.13*Math.sin(i),length,length*.94,crownColors[(i*3)%5]);
    }
    rosette(root,size*.38);
  }
  fern(at(-2.36,1.24),.49);
  // Broad foreground blades frame the path without covering the walking route.
  for(const [x,z,s] of [[-5.11,2.69,.58],[-5.30,2.52,.75],[-2.24,2.49,.46]]){
    if(bank(x,z)>.05 && Math.abs(x-path(z))>1.22){
      for(let i=0;i<6;i++)addLeaf(at(x,z),2.4*i,.7+.12*i,s*(1-.052*i),s*.49,['#539c61','#93b447','#6eba80'][i%3]);
    }
  }
  bellClump(at(-5.13,1.28),.61);
  fern(at(-5.24,1.015),.465);
  rosette(at(-5.11,2.25),.79);
  const patches: [number,number,number,number][] = [
    [-1,2.15,.68,1],[1,1.6,.62,1],[-1,1.82,.59,2],[1,2.1,.63,2],
    [-1,1.13,.58,2],[1,.38,.57,2],[-1,.21,.32,0],[1,-.51,.51,1],[-1,-.74,.29,0],[1,-2.1,.61,1],
    [-1,-3.03,.59,2],[1,-4.37,.58,1],[-1,-4.84,.64,0],[1,-5.87,.62,2],
  ];
  for(const [side,z,size,kind] of patches){
    const x=path(z)+side*(1.38+.12*random());
    if(inLibrary(x,z)||nearBridge(x,z,.2)||bank(x,z)<.02) continue;
    const root=at(x,z);

    if(kind===0) fern(root,size);
    else if(kind===1) bellClump(root,size);
    else daisyPatch(root,size);
  }
  for(const [x,z,size] of [[4.31,1.76,.92],[3.44,-1.44,1.25],[5.84,-4.36,.8],[-5.83,-3.47,1.5],[-5.25,-1.85,1.03],[-2.75,-4.74,1.14],[-5.21,4.12,.85],[1.73,4.99,1.12]]){
    if(trailDistance(x,z)>.27&&!inLibrary(x,z)&&bank(x,z)>.23 && Math.abs(x-path(z))>1.35){
      const root=at(x,z);
      if([-5.25,3.44,2.72,-5.83].includes(x)){
        rosette(root,size*.52);
      }else curlTree(root,size);
      addMoss(originOf(root,.28,0,.2),size*.27,'#8da43d');
    }
  }
  for(const [x,z,size] of [[2.30,2.09,.79],[2.61,.25,.64],[3.28,-1.24,.37],[1.89,-3.44,.65],[5.83,-4.03,.45],[-5.2,3.25,.58]]){
    if(trailDistance(x,z)>.44&&!nearBridge(x,z,.3)&&bank(x,z)>.02){
      const root=at(x,z);
      fern(root,size);
      bellClump(at(x+.23,z-.25),size*.87);
      daisyPatch(originOf(root,-.20,0,.23),size*.84);
      addMoss(originOf(root,.3,0,.17),size*.46,'#6e852c');
    }
  }
  for(const [x,z,size] of [[.42,-.53,.29],[.95,-.65,.31]]){
    if(!nearBridge(x,z,.21)&&bank(x,z)<-.42){
      const base=new T.Vector3(x,-.10,z);
      pads.push(placement(base,[size,.017,size*.83],'#8aab48',new T.Quaternion().setFromAxisAngle(up,x*6.1)));
      if(x===.95) {
        for(let i=0;i<15;i++){
          const angle=i*2.4;
          const tilt=i<9?.45:.97;
          const spread=i<9?.069:.036;
          petals.push(placement(originOf(base,Math.cos(angle)*spread,.018+.084*Math.sin(tilt),Math.sin(angle)*spread),
            [.088,.019,.036],i%2?'#fff2cf':'#fff9e4',new T.Quaternion().setFromAxisAngle(up,-angle).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),tilt))));
        }
        centers.push(placement(originOf(base,0,.097,0),[.058,.036,.058],'#ffd34f'));
      }
    }
  }
  fern(at(-6.47,-.10),.54);
  daisyPatch(at(-6.18,.06),.50);
  bellClump(at(-6.35,.12),.55);
  // Batch the static stems and trunks separately so they each use one draw call.
  for(const material of [wood,green,stalk]){
    const parts=branches.children.flatMap(child=>child instanceof T.Mesh && child.material===material?[child.geometry]:[]);
    if(parts.length)scene.add(new T.Mesh(mergeGeometries(parts),material));
    for(const part of parts)part.dispose();
  }
  const smoothBall=new T.SphereGeometry(1,13,9);
  const matte=velvet();
  const mossMap=texture(128,128,ctx=>{
    ctx.fillStyle='#d6dd8c';ctx.fillRect(0,0,128,128);
    for(let i=0;i<3600;i++){
      const gray=101+Math.floor(random()*145);
      ctx.fillStyle='rgba('+gray+','+(gray+4)+','+(gray*.70)+',.24)';
      const x=random()*128,y=random()*128;
      ctx.beginPath();ctx.ellipse(x,y,.5+random()*2.3,.5+random()*1.6,0,0,Math.PI*2);ctx.fill();
    }
  });
  const mounds=pack(scene,new T.SphereGeometry(1,24,16),new T.MeshStandardMaterial({roughness:.96,map:mossMap}),moss);
  if(mounds)mossNap(scene,mounds,random);
  const foliage=thinSurface(velvet({map:texturedLeaf()}),'smoothstep(.1,.49,abs(vMapUv.x-.5))');
  pack(scene,leafGeometry(),foliage,leaves);
  pack(scene,cushion(false),foliage,leaflets);
  blossomTrees(scene,lift);
  pack(scene,smoothBall,matte,calyx);
  const bell=velvet({vertexColors:true,side:T.DoubleSide,emissive:0xffa314,emissiveIntensity:.13});
  pack(scene,bellPetals(),thinSurface(bell,'.83',true),bells);
  pack(scene,smoothBall,thinSurface(velvet(),'.78',true),petals);
  pack(scene,smoothBall,matte,centers);
  const padTexture=texture(256,256,ctx=>{
    const gradient=ctx.createRadialGradient(128,128,0,128,128,128);
    gradient.addColorStop(0,'#d0df80');
    gradient.addColorStop(.94,'#f5ffce');
    gradient.addColorStop(1,'#fffff0');
    ctx.fillStyle=gradient;
    ctx.fillRect(0,0,256,256);
    ctx.strokeStyle='#ffffed';
    for(let i=0;i<21;i++){
      ctx.beginPath();
      ctx.moveTo(128,128);
      ctx.lineTo(128+Math.cos(i*.3)*124,128+Math.sin(i*.3)*124);
      ctx.stroke();
    }
  });
  pack(scene,new T.CylinderGeometry(1,1,.6,48,1,false,.27,Math.PI*2-.32),new T.MeshStandardMaterial({map:padTexture,roughness:.57}),pads);
  return {
    flowers:centers.map(c=>c.position).filter(p=>p.y>.14),
    padEdges:pads.map(p=>new T.Vector3(p.position.x,p.position.z,p.scale.x*.93))
  };
}
