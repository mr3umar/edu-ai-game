import * as T from 'three';
import {relief} from './daylight';

// A lock winds from a buried root to a tucked tip. Fluting follows its
// centreline, so the highlights turn with each curl.
function ringlet(turn:number){
  const points=Array.from({length:33},(_,i)=>{
    const u=i/32, a=u*turn, r=.9-.76*u;
    return new T.Vector3(r*Math.cos(a),r*Math.sin(a),.47*Math.sin(u*2.7)-.69*(1-u)**4);
  });
  const line=new T.CatmullRomCurve3(points);
  const geo=new T.TubeGeometry(line,36,1,12);
  const {position,normal,uv}=geo.attributes;
  const color=new T.BufferAttribute(new Float32Array(3*position.count),3);
  const v=new T.Vector3(),n=new T.Vector3();
  for(let i=0;i<position.count;i++){
    const u=uv.getX(i),a=uv.getY(i)*Math.PI*2;
    const rib=Math.sin(a*4+u*5);
    const radius=(.45+.054*rib)*Math.sqrt((1-u**6)*(1-(1-u)**18));
    v.fromBufferAttribute(position,i).addScaledVector(n.fromBufferAttribute(normal,i),radius-1);
    position.setXYZ(i,v.x,v.y,v.z);
    const shade=.34+.63*T.MathUtils.smoothstep(v.z,-.15,.78)+.045*rib;
    color.setXYZ(i,shade,shade,shade);
  }
  geo.setAttribute('color',color);
  geo.computeVertexNormals();
  return geo;
}

export function addCurls(head:T.Group){
  const material=new T.MeshPhysicalMaterial({vertexColors:true,roughness:.64,sheen:.55,
    sheenColor:0x965b40,normalMap:relief('hair'),normalScale:new T.Vector2(.18,.18)});
  const locks=[7.2,9.1].map(turn=>{
    const batch=new T.InstancedMesh(ringlet(turn),material,96);
    batch.count=0;head.add(batch);return batch;
  });
  const local=new T.Object3D();
  let seed=127;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  // Tilt the hairline down at the nape and scatter locks over the crown.
  [17,21,21,18,13,6].forEach((count,row)=>{
    for(let i=0;i<count;i++){
      const a=(i+rand()*.32)*2*Math.PI/count+row*1.73;
      const t=row*.30-.12+(rand()-.5)*.12;
      const x=Math.sin(a)*Math.cos(t),z=Math.cos(a)*Math.cos(t),y=Math.sin(t);
      const size=.039+.015*rand();
      local.position.set(.169*x,.055+.163*y-.083*Math.cos(a)*Math.max(0,1-row*.27),.017+.179*z);
      local.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(x,y-.36*Math.max(0,z),z).normalize());
      local.rotateZ(rand()*Math.PI*2);
      local.rotateX((rand()-.5)*.9);
      local.scale.set(size,size*(.84+rand()*.43),size);
      local.updateMatrix();
      const batch=locks[rand()<.4?0:1];
      batch.setMatrixAt(batch.count,local.matrix);
      batch.setColorAt(batch.count++,new T.Color(['#482b23','#382322','#583329','#422623'][Math.floor(rand()*4)]));
    }
  });
}

// Cross sections from cuff to shoulder. Offset the folds around the elbow
// instead of putting horizontal rings across the sleeve.
export function sleeve(){
  const geo=new T.CylinderGeometry(1,1,1,36,40,true);
  const p=geo.attributes.position;
  const profile=new T.SplineCurve([[.043,-.215],[.058,-.188],[.061,-.142],[.058,-.106],
    [.059,-.055],[.055,-.012],[.038,.025],[0,.042]].map(([x,y])=>new T.Vector2(x,y)));
  for(let i=0;i<p.count;i++){
    const a=Math.atan2(p.getZ(i),p.getX(i));
    const {x,y}=profile.getPoint(p.getY(i)+.5);
    const fold=y+.013*Math.cos(a*2)+.009*Math.sin(a);
    const r=x*(1+.045*Math.sin(3*a+9*y))-.006*Math.exp(-(((fold+.169)/.007)**2))
      -.005*Math.exp(-(((fold+.112)/.009)**2));
    p.setXYZ(i,r*Math.cos(a),y,1.12*r*Math.sin(a)-.014*Math.max(0,(-y-.1)*9));
  }
  geo.computeVertexNormals();
  return geo;
}

// Sections run from hem to shoulder or sole to ankle. Interpolate both
// radii and the centre so the toe can extend forward independently.
type Section=[y:number,width:number,depth:number,centreZ?:number];
export function tailored(sections:Section[],power=1,fold?:(x:number,y:number,z:number)=>number){
  const path=new T.CatmullRomCurve3(sections.map(([y,x,z])=>new T.Vector3(x,y,z)),false,'catmullrom',.35);
  const centre=new T.SplineCurve(sections.map(([y,,,offset])=>new T.Vector2(y,offset??0)));
  const geometry=new T.CylinderGeometry(1,1,1,48,4*(sections.length-1),true);
  const p=geometry.attributes.position;
  const curve=(v:number)=>Math.sign(v)*Math.pow(Math.abs(v),power);
  for(let i=0;i<p.count;i++){
    const t=p.getY(i)+.5;
    const section=path.getPoint(t);
    const x=curve(p.getX(i))*section.x;
    const z=curve(p.getZ(i))*section.z+centre.getPoint(t).y;
    p.setXYZ(i,x,section.y+(fold?.(x,section.y,z)??0),z);
  }
  geometry.computeVertexNormals();
  return geometry;
}
