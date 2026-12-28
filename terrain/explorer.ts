import {readingVisit} from './visit';
import {footpaths} from './footpaths';
import {climb} from "./treehouse";
import {relief} from './daylight';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { crossing } from './bridge';

export function createExplorer(scene:T.Scene,path:(z:number)=>number,lift:(x:number,z:number)=>number){
  const group=(parent:T.Object3D,x=0,y=0,z=0)=>{
    const g=new T.Group(); parent.add(g); g.position.set(x,y,z); return g;
  };
  const root=group(scene),body=group(root),head=group(body,0,.805,0);
  const sphere=new T.SphereGeometry(1,24,16);
  const materials=new Map<string,T.MeshStandardMaterial>();
  function shape(parent:T.Object3D,color:string,geo:T.BufferGeometry,x:number,y:number,z:number){
    if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({
      color,roughness:.68,normalMap:relief('cloth'),normalScale:new T.Vector2(.28,.28)
    }));
    const obj=new T.Mesh(geo,materials.get(color)); parent.add(obj);obj.position.set(x,y,z);return obj;
  }
  function round(parent:T.Object3D,color:string,x:number,y:number,z:number,w:number,h:number,d:number){
    const obj=shape(parent,color,sphere,x,y,z);obj.scale.set(w,h,d);return obj;
  }
  function box(parent:T.Object3D,color:string,x:number,y:number,z:number,w:number,h:number,d:number,r:number){
    return shape(parent,color,new RoundedBoxGeometry(w,h,d,4,r),x,y,z);
  }
  function cord(parent:T.Object3D,color:string,r:number,pts:number[][]){
    const line=new T.CatmullRomCurve3(pts.map(([x,y,z])=>new T.Vector3(x,y,z)));
    return shape(parent,color,new T.TubeGeometry(line,20,r,8),0,0,0);
  }
  const skin='#ae603b',coat='#ff8724',trim='#ce5922',bag='#44866d',gold='#ffce70',linen='#efcca1';
  round(head,skin,0,0,-.014,.146,.148,.14);
  round(head,skin,0,-.035,-.15,.021,.016,.019);
  cord(head,'#652e27',.004,[[-.028,-.061,-.139],[0,-.071,-.136],[.028,-.061,-.139]]);
  round(head,'#321f22',0,.069,.021,.174,.148,.168);
  // Stagger the curl rings and leave a higher hairline above the eyes.
  const coil=new T.SphereGeometry(1,28,18);
  const strands=coil.attributes.position;
  for(let i=0;i<strands.count;i++){
    const x=strands.getX(i),y=strands.getY(i),z=strands.getZ(i);
    const twist=7*Math.atan2(z,x)+5*y;
    const r=1+.12*Math.cos(twist)+.044*Math.cos(twist*2.0);
    strands.setXYZ(i,x*r+.14*Math.sin(y*4),y,z*r);
  }
  coil.computeVertexNormals();
  const curls=new T.InstancedMesh(coil,new T.MeshPhysicalMaterial({roughness:.5,sheen:.5,sheenColor:0xb67448,normalMap:relief('hair'),normalScale:new T.Vector2(.54,.54)}),120);
  const local=new T.Object3D();
  let count=0;
  for(let row=0;row<6;row++){
    const n=[16,21,20,17,12,5][row];
    for(let j=0;j<n;j++){
      const a=j*2*Math.PI/n+row*1.73;
      const t=row*.31-.12;
      const size=.035+.013*(.5+.5*Math.sin(j*31+row*13));
      local.position.set(.161*Math.sin(a)*Math.cos(t),.045+.15*Math.sin(t)-.09*Math.cos(a)*Math.max(0,1-row*.32),.016+.16*Math.cos(a)*Math.cos(t));
      local.scale.set(size,size*1.14,size);
      local.rotation.set(a*.31,t+j,.69*Math.sin(j)); local.updateMatrix();
      curls.setMatrixAt(count,local.matrix);
      curls.setColorAt(count++,new T.Color(['#4b3025','#342125','#563128','#472725'][(j+row)%4]));
    }
  }
  curls.count=count; head.add(curls);
  round(body,skin,0,.68,0,.067,.087,.066);
  box(body,coat,0,.515,0,.31,.332,.224,.087);
  round(body,trim,0,.651,.025,.179,.072,.141);
  round(body,coat,0,.669,.032,.166,.053,.13);
  box(body,trim,0,.37,0,.303,.035,.213,.017);
  box(body,gold,0,.50,-.112,.009,.25,.007,.003);
  const pack=group(body,0,.53,.149);
  pack.scale.set(.94,.92,1);
  cord(pack,'#c79451',.009,[[-.041,.12,0],[-.029,.154,0],[.029,.154,0],[.041,.12,0]]);
  cord(pack,'#a1c397',.003,[[-.109,.075,.082],[-.106,.017,.082],[0,.001,.083],[.106,.017,.082],[.109,.075,.082]]);
  box(pack,bag,0,0,0,.255,.273,.136,.052);
  box(pack,'#619f7e',0,.059,.045,.252,.137,.074,.036);
  box(pack,'#488b69',0,-.078,.055,.195,.068,.057,.02);
  cord(pack,gold,.004,[[0,.023,.084],[0,.05,.085],[.007,.083,.084]]);
  const eyes:T.Mesh[]=[];
  const limbs=[-1,1].map(side=>{
    const x=side*.054;
    round(head,skin,side*.143,-.016,0,.026,.034,.021);
    eyes.push(round(head,'#251922',x,-.01,-.144,.014,.019,.009));
    eyes.push(round(head,'#fff8de',x-.003,-.005,-.152,.004,.005,.003));
    round(head,'#41241d',x,.024,-.138,.023,.006,.005).rotation.z=side*.09;
    const arm=group(body,side*.149,.596);
    arm.rotation.z=.12*side;
    round(arm,coat,0,-.091,0,.058,.14,.067);
    round(arm,trim,0,-.208,0,.049,.027,.055);
    round(arm,skin,0,-.244,-.004,.035,.038,.036);
    for(let j=0;j<4;j++)round(arm,skin,side*.005,-.27,-.027+j*.016,.016,.024+.004*Math.sin(j),.01);
    cord(arm,gold,.003,[[side*.037,-.2,.025],[side*.049,-.181,.02],[side*.049,-.154,.008]]);
    for(const k of [-1,1])
      round(arm,gold,side*.048,-.17+.012*k,.019+k*.011,.007,.017,.006).rotation.x=k*.68;
    round(arm,skin,-side*.02,-.235,-.036,.017,.028,.016);
    const leg=group(body,side*.076,.368);
    round(leg,linen,0,-.091,0,.071,.134,.078);
    const shin=group(leg,0,-.17);
    round(shin,linen,0,-.045,0,.062,.093,.068);
    box(shin,'#764169',0,-.124,-.02,.12,.112,.183,.045);
    round(shin,'#ac658a',0,-.079,0,.067,.031,.068);
    box(shin,'#713d28',0,-.176,-.022,.128,.039,.19,.017);
    cord(shin,gold,.003,[[0,-.154,.071],[0,-.13,.072],[.009,-.107,.069]]);
    for(const sign of [-1,1])round(shin,gold,.013*sign,-.127+.006*sign,.071,.006,.013,.004).rotation.z=-sign*.69;
    cord(body,bag,.016,[[side*.104,.551,.14],[side*.123,.647,.056],[side*.12,.645,-.071],[side*.108,.56,-.106],[side*.14,.435,-.075]]);
    box(pack,'#ba743d',side*.083,-.029,.084,.024,.088,.012,.005);
    box(pack,gold,side*.083,-.028,.092,.033,.026,.009,.004);
    box(pack,'#7a502a',side*.083,-.028,.098,.019,.012,.003,.001);
    cord(pack,'#a0bf88',.0035,[[side*.104,.09,.053],[side*.117,.025,.063],[side*.117,-.081,.055],[side*.096,-.116,.051],[side*.043,-.129,.044]]);
    cord(body,gold,.003,[[side*.064,.369,.107],[side*.105,.393,.105],[side*.126,.419,.091]]);
    for(let j=0;j<3;j++)round(body,gold,side*(.086+.016*j),.385+.012*j,.111-j*.006,.007,.014,.004).rotation.z=.44*side;
    round(pack,gold,side*.016,.063+side*.009,.084,.009,.023,.004).rotation.z=-side*.78;
    return {side,arm,leg,shin};
  });
  // Use the same arch profile as the visible planks.
  const approach=[1.30,.98,.55,.12,-.35,-.65].map(z=>{
    const x=T.MathUtils.lerp(path(z),-3.87,T.MathUtils.smoothstep(z,-.65,1.08));
    return new T.Vector3(x,lift(x,z)+.023,z);
  });
  approach.push(new T.Vector3(-3.80,.36,-.95),new T.Vector3(-3.36,.36,-1.18));
  const route=new T.CatmullRomCurve3([...approach,...crossing(),...climb()]);
  route.arcLengthDivisions=1000;
  const distance=route.getLength();
  const trails=footpaths(route,path,lift);
  let manual=false,strideDistance=0;
  let progress=0, facing=1;
  function pose(direction:number,moving:boolean){
    facing=direction;
    head.rotation.set(0,0,0);
    body.rotation.x=body.rotation.z=pack.rotation.x=0;
    body.scale.y=1;
    eyes.forEach((eye,i)=>eye.scale.y=i%2?.005:.019);
    const t=progress/distance;
    root.position.copy(route.getPointAt(t));
    const forward=route.getTangentAt(t).multiplyScalar(direction);
    root.rotation.y=Math.atan2(-forward.x,-forward.z);
    // Turn toward the sea on reaching the balcony.
    if(direction>0)root.rotation.y+=1.43*T.MathUtils.smoothstep(t,.976,1);
    animate(progress*10,moving,direction,t===0);
  }
  function animate(phase:number,moving:boolean,direction:number,start=false){
    body.position.y=moving?.011*Math.sin(phase)**2:0;
    body.rotation.y=moving?.055*Math.sin(phase):0;
    pack.rotation.z=moving?.04*Math.sin(phase):0;
    for(const {side,arm,leg,shin} of limbs){
      const stride=moving?side*Math.sin(phase)*direction:(start?side*.52:0);
      const bend=moving?Math.max(0,side*Math.cos(phase))*.54:0;
      arm.rotation.x=-stride*.39;
      leg.rotation.x=stride*.45+bend*.45;
      shin.rotation.x=-bend;
    }
  }
  pose(1,false);
  function ahead(amount:number){
    return route.getPointAt(T.MathUtils.clamp((progress+amount*facing)/distance,0,1)).sub(root.position);
  }
  function steer(displacement:T.Vector3,dt:number,rejoin=false){
    manual=true;
    const old=root.position.clone();
    if(rejoin){
      if(!trails.rejoin(root.position,progress,displacement.length())){manual=false;return;}
    }else progress=trails.step(root.position,displacement,progress);
    const change=root.position.clone().sub(old);
    strideDistance+=change.length();
    if(change.lengthSq()>1e-9){
      const yaw=Math.atan2(-change.x,-change.z)-root.rotation.y;
      root.rotation.y+=Math.atan2(Math.sin(yaw),Math.cos(yaw))*(1-Math.exp(-dt*16));
    }
    head.rotation.set(0,0,0);
    body.rotation.x=0;
    body.scale.y=1;
    animate(strideDistance*10,change.lengthSq()>1e-9,1);
  }
  function move(delta:number,dt:number){
    if(manual){
      steer(new T.Vector3(delta,0,0),dt,true);
      if(manual)return false;
    }
    const yaw=root.rotation.y;
    const remaining=delta>0?distance-progress:progress;
    delta*=.32+.68*T.MathUtils.smoothstep(remaining,0,.45);
    progress=T.MathUtils.clamp(progress+delta,0,distance);
    const done=progress===0||progress===distance;
    pose(Math.sign(delta),!done);
    if(!done){
      const turn=root.rotation.y-yaw;
      root.rotation.y=yaw+Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-dt*13));
      const grade=ahead(.22).y;
      body.rotation.x=-.33*grade;
      head.rotation.x=.46*grade;
      body.rotation.z=.024*Math.cos(progress*10);
      pack.rotation.x=.028*Math.sin(progress*20-.6);
    }
    return done;
  }
  // Rejoin the normal route before taking the short branch into the library.
  const turnoff=route.getLengths(1000)[Math.round(5*1000/(route.points.length-1))];
  const visit=readingVisit({
    position:root.position,
    reach(dt){
      const remaining=turnoff-progress;
      if(!manual&&Math.abs(remaining)<.025)return true;
      move(Math.sign(remaining||1)*Math.min(dt*1.65,Math.max(.01,Math.abs(remaining))),dt);
      return false;
    },
    walk(point,dt){
      const step=point.clone().sub(root.position);
      strideDistance+=step.length();
      if(step.lengthSq()>1e-9){
        const angle=Math.atan2(-step.x,-step.z)-root.rotation.y;
        root.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*(1-Math.exp(-dt*14));
      }
      root.position.copy(point);
      head.rotation.set(0,0,0);
      body.rotation.set(0,0,0);
      animate(strideDistance*10,true,1);
    },
    settle(point,yaw,bend,room){
      const study=room==='study';
      const angle=yaw-root.rotation.y;
      root.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*.23;
      root.position.copy(point);
      animate(0,false,1);
      head.rotation.set((study?-.47:-.21)*bend,0,0);
      body.rotation.x=(study?-.115:-.055)*bend;
      for(const {arm,leg,shin} of limbs){
        leg.rotation.x=1.49*bend;
        shin.rotation.x=-1.57*bend;
        arm.rotation.x=(study?1.31:.66)*bend;
      }
    }
  });
  function idle(t:number){
    const breath=Math.sin(t*1.69);
    const glance=Math.sin(t*.65)*(.5+.5*Math.sin(t*.93));
    body.scale.y=1+.008*breath;
    head.rotation.set(-.042+.038*Math.cos(.83*t),.26*glance,.037*Math.sin(1.22*t));
    if(visit.phase==='seated'&&visit.room==='study'){
      head.rotation.set(-.47+.017*breath,.072*Math.sin(1.38*t),.014*glance);
    }else if(visit.phase==='seated'){
      head.rotation.x-=.23;
      head.rotation.y=.28+.043*glance;
    }
    pack.rotation.z=.008*breath;
    const blink=1-.95*Math.exp(-Math.pow(((t%5.37)-3.21)/.066,2));
    eyes.forEach((eye,i)=>eye.scale.y=(i%2?.005:.019)*blink);
  }
  function goToBalcony(){
    trails.reset();
    progress=distance;
    manual=false;
    pose(1,false);
  }
  return {root,visit,goToBalcony,nearStudy:()=>distance-progress<.26,move,steer,idle,lookAhead:()=>ahead(.63),stop:()=>manual?animate(0,false,1):pose(facing,false),
    atEnd:()=>!manual&&progress===distance,atStart:()=>!manual&&progress===0};
}
