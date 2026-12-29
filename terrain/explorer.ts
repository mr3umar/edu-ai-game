import {addCurls,sleeve,tailored} from './explorer-detail';
import {activityVisit} from './visit';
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
      color,roughness:color===gold?.36:.68,metalness:color===gold?.3:0,
      normalMap:color===skin||color===gold?null:relief('cloth'),normalScale:new T.Vector2(.11,.11)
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
  round(head,'#321f22',0,.069,.021,.162,.136,.151);
  addCurls(head);
  const sleeveShape=sleeve();
  round(body,skin,0,.68,0,.067,.087,.066);
  shape(body,coat,tailored([
    [.352,0,0],[.357,.142,.104],[.378,.161,.122],[.414,.157,.12],
    [.474,.14,.107],[.551,.143,.111],[.594,.146,.109],[.632,.125,.091],[.655,0,0]
  ],.89,(x,y,z)=>.004*Math.sin(37*x+14*z)*Math.exp(-(((y-.395)/.05)**2))),0,0,0).material.userData.coat=true;
  round(body,trim,0,.649,.026,.161,.068,.15);
  round(body,coat,0,.659,.028,.167,.068,.158);
  const collar=Array.from({length:17},(_,i)=>{
    const a=i*Math.PI/8;
    return [.144*Math.sin(a),.667-.035*Math.cos(a),.025+.127*Math.cos(a)];
  });
  cord(body,'#ff922f',.034,collar);
  cord(body,'#e66620',.003,collar.map(([x,y,z])=>[x*1.18,y-.008,.025+(z-.025)*1.21]));
  shape(body,trim,tailored([[.348,0,0],[.35,.139,.105],[.36,.159,.121],[.372,.161,.122],[.379,.155,.118]],.89),0,0,0);
  cord(body,gold,.004,[[0,.351,-.106],[0,.382,-.123],[0,.413,-.121],[0,.474,-.108],[0,.551,-.112],[0,.61,-.108]]);
  round(body,gold,0,.573,-.116,.008,.015,.004);
  const pack=group(body,0,.53,.149);
  pack.scale.set(.97,.92,1);
  cord(pack,'#c79451',.009,[[-.041,.12,0],[-.029,.154,0],[.029,.154,0],[.041,.12,0]]);
  shape(pack,bag,tailored([
    [-.139,0,0],[-.13,.082,.054],[-.11,.115,.068],[-.065,.127,.074],
    [.015,.123,.072],[.083,.112,.066],[.12,.083,.05],[.138,0,0]
  ],.8),0,0,0);
  shape(pack,'#598f6d',tailored([
    [-.118,0,0],[-.107,.077,.025],[-.079,.104,.035],[-.035,.104,.035],[.004,.082,.024],[.014,0,0]
  ],.78),0,0,.061);
  // A domed flap with a dipped lower edge and piping following the seam.
  const flap=tailored([[-.021,0,0],[-.014,.08,.032],[.012,.113,.048],
    [.053,.12,.057],[.094,.11,.048],[.126,.075,.033],[.14,0,0]],.83,
    (x,y)=>1.8*x*x*(1-T.MathUtils.smoothstep(y,-.02,.125)));
  shape(pack,'#315f50',flap,0,-.009,.047);
  shape(pack,'#68a17a',flap,0,0,.05);
  cord(pack,'#cfdb9e',.002,[[-.104,.066,.085],[-.096,.038,.085],[-.073,.015,.089],
    [0,-.003,.094],[.073,.015,.089],[.096,.038,.085],[.104,.066,.085]]);
  cord(pack,gold,.003,[[0,.018,.101],[0,.052,.108],[.008,.094,.099]]);
  round(pack,gold,.006,.086,.102,.008,.019,.004).rotation.z=-.22;
  const thigh=tailored([[-.206,0,0],[-.192,.05,.056],[-.162,.066,.07],
    [-.095,.071,.081],[-.035,.076,.083],[.014,.066,.074],[.034,0,0]]);
  const calf=tailored([[-.073,0,0],[-.065,.055,.06],[-.053,.068,.071],
    [-.036,.066,.07],[-.027,.062,.066],[-.007,.068,.073],[.024,.061,.063],[.048,0,0]],1,
    (x,y,z)=>.008*Math.sin(32*x+19*z+40*y));
  const boot=tailored([[-.178,0,0,-.026],[-.17,.061,.093,-.026],[-.146,.062,.094,-.027],
    [-.126,.059,.082,-.018],[-.111,.056,.063,-.002],[-.073,.057,.06],[-.066,0,0]],.89);
  const sole=tailored([[-.195,0,0],[-.194,.053,.087],[-.187,.064,.098],[-.168,.065,.099],
    [-.162,.057,.092],[-.16,0,0]],.83,(_,y,z)=>.012*T.MathUtils.smoothstep(-z,.058,.1));
  const eyes:T.Mesh[]=[];
  const limbs=[-1,1].map(side=>{
    const x=side*.054;
    round(head,skin,side*.143,-.016,0,.026,.034,.021);
    eyes.push(round(head,'#251922',x,-.01,-.144,.014,.019,.009));
    eyes.push(round(head,'#fff8de',x-.003,-.005,-.152,.004,.005,.003));
    round(head,'#41241d',x,.024,-.138,.023,.006,.005).rotation.z=side*.09;
    const arm=group(body,side*.149,.596);
    arm.rotation.z=.15*side;
    shape(arm,coat,sleeveShape,0,0,0);
    round(arm,trim,0,-.208,-.012,.054,.025,.06);
    round(arm,'#ff9e42',0,-.196,-.01,.055,.014,.061);
    round(arm,skin,0,-.244,-.004,.035,.038,.036);
    for(let j=0;j<4;j++)round(arm,skin,side*.005,-.27,-.027+j*.016,.016,.024+.004*Math.sin(j),.01);
    cord(arm,gold,.003,[[side*.022,-.194,.046],[side*.028,-.171,.055],[side*.02,-.139,.058]]);
    for(const k of [-1,1])
      round(arm,gold,side*(.025+.012*k),-.16+.005*k,.056-.006*k,.006,.016,.004).rotation.z=-side*k*.68;
    round(arm,skin,-side*.02,-.235,-.036,.017,.028,.016);
    const leg=group(body,side*.076,.368);
    shape(leg,linen,thigh,0,0,0);
    const shin=group(leg,0,-.17);
    shape(shin,linen,calf,0,0,0);
    round(shin,'#e2b786',0,-.056,0,.069,.016,.073).rotation.z=.08*side;
    shape(shin,'#814465',boot,0,0,0);
    round(shin,'#ac658a',0,-.084,0,.062,.016,.065);
    shape(shin,'#713d28',sole,0,0,-.026);
    cord(shin,gold,.0025,[[0,-.155,.068],[0,-.128,.065],[.006,-.103,.06]]);
    for(const sign of [-1,1])round(shin,gold,.011*sign,-.127+.005*sign,.064,.006,.012,.004).rotation.z=-sign*.69;
    const strap=[[side*.102,.551,.14],[side*.116,.62,.088],[side*.115,.637,-.071],
      [side*.099,.56,-.107],[side*.118,.46,-.094],[side*.154,.431,-.026],[side*.141,.433,.061],[side*.09,.445,.15]];
    cord(body,bag,.019,strap);
    cord(body,'#8eb78a',.002,strap.slice(0,5).map(([x,y,z])=>[x+side*.008,y,z-.016]));
    box(body,'#285846',side*.112,.49,-.113,.047,.026,.026,.008).rotation.z=side*.2;
    box(body,gold,side*.112,.49,-.128,.039,.008,.006,.003).rotation.z=side*.2;
    const tab=group(pack,side*.069,-.034,.089);
    tab.rotation.y=side*.22;
    box(tab,'#99552e',0,0,0,.026,.11,.012,.006);
    box(tab,'#d38b48',0,-.002,.004,.021,.105,.012,.006);
    box(tab,gold,0,.005,.012,.037,.032,.009,.004);
    box(tab,'#70422a',0,.005,.017,.023,.017,.003,.001);
    box(tab,gold,0,.001,.019,.004,.016,.004,.002);
    round(tab,gold,0,-.036,.01,.004,.004,.003);
    cord(body,gold,.0025,[[side*.056,.369,.117],[side*.092,.39,.107],[side*.118,.421,.088]]);
    for(let j=0;j<3;j++)round(body,gold,side*(.076+.016*j),.381+.012*j,.115-j*.009,.006,.014,.004).rotation.z=.44*side;
    round(pack,gold,side*.017,.054+side*.004,.107,.009,.022,.004).rotation.z=-side*.78;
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
    pack.rotation.z=moving?.047*Math.sin(phase-.36):0;
    pack.position.y=.53+(moving?.005*Math.sin(2*phase-.65):0);
    pack.rotation.x=moving?.031*Math.cos(2*phase):0;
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
  const visit=activityVisit({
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
      if(room==='workshop'){
        body.rotation.x=-.045*bend;head.rotation.set(-.13*bend,0,0);
        for(const {arm} of limbs)arm.rotation.x=.52*bend;
        return;
      }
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
    if(visit.phase==='active'&&visit.room==='study'){
      head.rotation.set(-.47+.017*breath,.072*Math.sin(1.38*t),.014*glance);
    }else if(visit.isActive()&&visit.room==='workshop'){
      head.rotation.set(-.13+.02*breath,.09*glance,0);
    }else if(visit.phase==='active'){
      head.rotation.x-=.23;
      head.rotation.y=.28+.043*glance;
    }
    pack.rotation.z=.008*breath;
    const blink=1-.95*Math.exp(-Math.pow(((t%5.37)-3.21)/.066,2));
    eyes.forEach((eye,i)=>eye.scale.y=(i%2?.005:.019)*blink);
  }
  function goToWorkshop(){
    progress=trails.workshopStart(root.position);manual=true;
    root.rotation.y=-Math.PI/2;animate(0,false,1);
  }
  function goToBalcony(){
    trails.reset();
    progress=distance;
    manual=false;
    pose(1,false);
  }
  function updateSoles(points:T.Vector3[]){
    limbs.forEach(({shin},i)=>shin.localToWorld(points[i].set(0,-.195,-.022)));
  }
  return {root,visit,updateSoles,goToWorkshop,goToBalcony,nearStudy:()=>distance-progress<.26,move,steer,idle,lookAhead:()=>ahead(.63),stop:()=>manual?animate(0,false,1):pose(facing,false),
    atEnd:()=>!manual&&progress===distance,atStart:()=>!manual&&progress===0};
}
