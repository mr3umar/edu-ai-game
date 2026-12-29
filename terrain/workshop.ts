import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {cedar,cutBoard} from './cedar';

const origin=new T.Vector3(5.17,.62,-.84);
export const benchOffset=.29;
export const workshopYaw=-Math.PI/2+.32;
const cos=Math.cos(workshopYaw),sin=Math.sin(workshopYaw);
export function benchSpot(x:number,y:number,z:number){
  return new T.Vector3(x*cos+z*sin,y,z*cos-x*sin).add(origin);
}
export function workshopBase(x:number,z:number){
  const dx=x-origin.x,dz=z-origin.z;
  return Math.max(Math.abs(dx*cos-dz*sin)-1.78,Math.abs(dx*sin+dz*cos)-1.31);
}

export function addWorkshop(scene:T.Scene){
  const root=new T.Group();
  root.position.copy(origin);
  root.rotation.y=workshopYaw;
  scene.add(root);
  const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z);
  const paint=(color:string)=>new T.MeshStandardMaterial({color,roughness:.58});
  const ash=cedar('#ffda96'),oak=cedar('#c37942'),plum=cedar('#aa80ad'),rose=cedar('#e1a6bd');
  const teal=paint('#229c98'),blue=paint('#477ac1'),red=paint('#ed6851'),gold=paint('#ffbc38');
  const cream=paint('#fff1c8'),leaf=paint('#80b453'),bronze=paint('#9d532c');
  const glow=new T.MeshStandardMaterial({color:'#fff290',emissive:'#ffa01a',emissiveIntensity:1.35});
  const paints=[teal,red,gold,blue,leaf];
  const groups=[root,...Array.from({length:3},()=>new T.Group())];
  root.add(...groups.slice(1));
  let stage=0,part=0,offset=0;
  const batches=groups.map(()=>new Map<T.Material,T.BufferGeometry[]>());
  function put(m:T.Material,g:T.BufferGeometry,p=v(0,0,0)){
    if(m instanceof T.MeshPhysicalMaterial)cutBoard(g,++part);
    const geo=g.index?g.toNonIndexed():g;
    geo.translate(p.x,p.y,p.z+offset);
    const batch=batches[stage];
    if(!batch.has(m))batch.set(m,[]);
    batch.get(m)!.push(geo);
  }
  function box(m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,r=.014,a=0){
    put(m,new RoundedBoxGeometry(w,h,d,2,r).rotateZ(a),v(x,y,z));
  }
  function pole(m:T.Material,x:number,y:number,z:number,r:number,h:number,top=r){
    put(m,new T.CylinderGeometry(top,r,h,22),v(x,y,z));
  }
  function oval(m:T.Material,p:T.Vector3,w:number,h=w,d=w,a=0){
    put(m,new T.SphereGeometry(1,16,12).scale(w,h,d).rotateZ(a),p);
  }
  function rod(m:T.Material,points:T.Vector3[],r:number){
    const thin=r<.016;
    put(m,new T.TubeGeometry(new T.CatmullRomCurve3(points),points.length*(thin?1:3),r,thin?6:10));
  }
  const honey=cedar('#eda462'),birch=cedar('#ffe3ad'),shadow=cedar('#875134');
  const lilac=cedar('#d2a8d2'),inlay=cedar('#784963');
  const coral=cedar('#ff8652'),apricot=cedar('#ffac5b'),trim=cedar('#ffcf8b');
  const arc=(fn:(t:number)=>T.Vector3,n=16)=>Array.from({length:n+1},(_,i)=>fn(i/n));
  // Swept timber with variable thickness, following the grain up each arch.
  function timber(m:T.Material,path:T.Vector3[],radius:(t:number)=>number,depth=1){
    const curve=new T.CatmullRomCurve3(path);
    const g=new T.TubeGeometry(curve,48,1,20);
    const p=g.attributes.position;
    for(let i=0;i<=48;i++){
      const t=i/48,c=curve.getPointAt(t),r=radius(t);
      for(let j=0;j<=20;j++){
        const k=i*21+j;
        p.setXYZ(k,c.x+(p.getX(k)-c.x)*r,c.y+(p.getY(k)-c.y)*r,c.z+(p.getZ(k)-c.z)*r*depth);
      }
    }
    g.computeVertexNormals();
    put(m,g);
  }
  // Low rounded sill, with staggered warm maple boards.
  box(oak,0,-.16,0,3.58,.23,2.63,.11);
  box(honey,0,-.075,0,3.59,.075,2.64,.036);
  for(let i=-6;i<=6;i++)box([ash,birch,ash,honey,ash][(i+6)%5],0,-.032,i*.201,3.55,.064,.2,.009);
  function sprig(x:number,z:number,k:number,y:number,h:number){
    const line=(t:number)=>v(x+k*.047*Math.sin(4*t),y+h*t,z);
    rod(shadow,arc(line,8),.008);
    for(let i=0;i<5;i++){
      const side=i%2?1:-1;
      const p=line(.12+i*.185).add(v(.039*side,.05,0));
      oval(shadow,p,.028,.08,.011,-.57*side);
      oval(ash,p.clone().add(v(0,0,.006)),.021,.069,.009,-.57*side);
    }
  }
  // A shallow barrel vault on a pair of bowed frames. The rear frame
  // is narrower, leaving a clear side entrance between the two posts.
  for(const rear of [false,true]){
    const z=rear?-1.06:.86;
    const half=rear?1.28:1.54;
    const frame=[v(0,2.035,z)];
    for(const k of [-1,1]){
      const x=k*half;
      const side=[v(.51*k,2.005,z),v(.99*k,1.814,z),v(x*.924,1.36,z),
        v(x*1.038,.84,z),v(x*1.047,.42,z),v(x,-.02,z)];
      if(k===-1)frame.unshift(...side.reverse()); else frame.push(...side);
      const bolt=half*.926*k;
      oval(inlay,v(bolt,1.399,z+.112),.106,.106,.035);
      oval(honey,v(bolt,1.399,z+.142),.09,.09,.042);
      rod(shadow,arc(t=>v(bolt+.04*(1-t)*Math.cos(8*t),1.399+.04*(1-t)*Math.sin(8*t),z+.184)),.005);
      // A fork carries the secondary overhang beyond the post.
      timber(lilac,[v(x*1.02,.87,z),v(bolt,1.37,z),v(k*1.54,1.53,z),v(k*1.63,1.71,z*.62)],t=>.102*(1-.62*t));
      sprig(x*1.042,z+.158,k,.16,.68);
    }
    timber(lilac,frame,t=>.124+.088*Math.pow(2*t-1,6),.98);
    timber(plum,frame.map(p=>p.clone().add(v(0,-.06,-.055))),()=>.095);
  }
  for(const k of [-1,1]){
    timber(oak,[v(k*1.18,1.4,-1.06),v(k*1.34,1.59,0),v(k*1.43,1.4,.86)],()=>.075);
  }
  // A petal is lofted from different profiles at its lip, crown and tail.
  // Varying the extent along the eave exposes the golden interior at the tips.
  const underside=cedar('#ff9f41'),peach=cedar('#ff9965');
  underside.emissive.set('#ff882d');underside.emissiveIntensity=.26;
  type Section=[number,number,number][];
  function petal(front:Section,middle:Section,back:Section,finish:T.Material){
    const sections=[front,middle,back].map(row=>new T.CatmullRomCurve3(row.map(p=>v(...p))));
    function surface(u:number,t:number){
      const [a,b,c]=sections.map(s=>s.getPoint(u));
      return a.multiplyScalar((1-t)**2).addScaledVector(b,2*t*(1-t)).addScaledVector(c,t*t);
    }
    const cols=64,rows=22;
    const top=new T.PlaneGeometry(1,1,cols,rows);
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      const p=surface(i/cols,j/rows);
      top.attributes.position.setXYZ(j*(cols+1)+i,p.x,p.y,p.z);
    }
    // Parameter u runs to the right and t away from the front edge.
    const idx=top.index!;
    for(let i=0;i<idx.count;i+=3){
      const a=idx.getX(i);idx.setX(i,idx.getX(i+2));idx.setX(i+2,a);
    }
    top.computeVertexNormals();
    const lower=top.clone().translate(0,-.042,0);
    underside.side=T.BackSide;
    put(finish,top);put(underside,lower);
    for(const end of [0,1]){
      rod(apricot,arc(u=>surface(u,end).add(v(0,-.021,0)),48),.026);
      rod(apricot,arc(t=>surface(end,t).add(v(0,-.021,0)),22),.025);
    }
    const ridge=(u:number,t:number)=>surface(u,t).add(v(0,.005,0));
    for(const a of [.14,.31,.51,.69,.86]){
      const rib=(t:number)=>a+(.49-a)*.41*t+.051*Math.sin(Math.PI*t);
      rod(trim,arc(t=>ridge(rib(t),t),26),.009);
      for(const k of [-1,1])for(const t of [.085,.29,.48]){
        rod(apricot,arc(f=>ridge(rib(t+f*.16)+k*.065*f*f,t+f*.16),9),.004);
      }
    }
  }
  // Two offset leaves cup down below the main sail.
  petal([[-2.18,1.67,.44],[-1.93,1.54,.89],[-1.42,1.67,1.04],[-.8,1.95,1.21],[0,2.18,1.11],[.84,1.97,1.16],[1.47,1.65,.95],[1.91,1.73,.8],[2.16,1.68,.44]],
    [[-2.14,1.83,-.16],[-1.87,2.24,-.35],[-1.52,2.48,-.23],[-.9,2.69,-.2],[0,2.85,-.18],[.82,2.68,-.28],[1.47,2.52,-.28],[1.88,2.36,-.26],[2.12,1.96,-.21]],
    [[-1.95,1.57,-.93],[-1.64,1.43,-1.4],[-1.21,1.61,-1.55],[-.62,1.75,-1.61],[0,1.68,-1.81],[.62,1.51,-1.77],[1.18,1.63,-1.59],[1.62,1.45,-1.46],[1.97,1.56,-.98]],peach);
  petal([[-2.03,1.69,.96],[-1.78,1.91,1.36],[-1.21,1.829,1.61],[-.62,1.879,1.69],[-.05,2.134,1.61],[.52,2.487,1.41],[.985,2.407,1.19],[1.51,1.713,1.15],[2.005,1.765,.9]],
    [[-2,2.24,.03],[-1.69,2.57,.31],[-1.26,2.95,.44],[-.61,3.39,.55],[0,3.46,.53],[.58,3.16,.22],[1.08,2.85,.02],[1.58,2.54,-.04],[2,2.17,-.02]],
    [[-1.82,1.69,-.81],[-1.46,1.87,-1.21],[-1.03,2.19,-1.37],[-.49,2.32,-1.51],[0,2.17,-1.43],[.55,1.97,-1.31],[1.03,1.83,-1.21],[1.5,1.89,-1.12],[1.86,1.77,-.86]],coral);
  // Suspended amber seed lanterns.
  for(const k of [-1,1]){
    const x=k===1?.59:-.73,z=k===1?.51:-.91,y=k===1?1.635:1.43;
    const hook=k===1?1.99:1.9;
    rod(bronze,[v(x,hook,k===1?.86:-1.06),v(x,hook,z),v(x,hook-.044,z)],.018);
    pole(bronze,x,(hook+y)/2,z,.015,hook-y);
    const profile=[[0,-.205],[.05,-.14],[.113,-.046],[.119,.048],[.088,.124],[.04,.157],[0,.166]];
    put(glow,new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),32),v(x,y,z));
    pole(bronze,x,y+.16,z,.068,.052,.031);
    oval(gold,v(x,y-.197,z),.032);
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;
      rod(bronze,profile.map(([r,h])=>v(x+r*1.03*Math.sin(a),y+h,z+r*1.03*Math.cos(a))),.007);
    }
  }
  // Shelving on the far side only. Keep the left bay open to the landscape.
  box(oak,.69,.69,-1.20,1.1,1.13,.063);
  for(const x of [.18,1.2])box(oak,x,.63,-1.085,.072,1.26,.29);
  for(const y of [.14,.51,.92,1.26])box(honey,.69,y,-1.065,1.19,.058,.35,.025);
  timber(oak,[v(.14,1.19,-1.13),v(.26,1.42,-1.13),v(.61,1.54,-1.13),v(.97,1.46,-1.13),v(1.2,1.21,-1.13)],()=>.044);
  for(let i=0;i<7;i++){
    const x=.295+i*.132,h=.18+.076*Math.sin(i*1.5)**2;
    box(paints[i%5],x,.54+h/2,-1.02,.112,h,.186);
    box(ash,x,.59,-.923,.112,.014,.008);
  }
  for(let i=0;i<4;i++){
    const x=.36+i*.213;
    pole(paints[i],x,1.046,-1.02,.085,.19);
    pole(ash,x,1.15,-1.02,.089,.034);
    box(cream,x,1.04,-.939,.088,.051,.009);
  }
  box(ash,-.62,.45,-.9,1.25,.082,.42,.028);
  for(const x of [-1.11,-.14])box(oak,x,.214,-.89,.103,.425,.31);
  for(let i=0;i<3;i++)box(paints[i],-.97+i*.162,.57,-.89,.156,.156,.156);
  for(let i=0;i<2;i++)box(paints[3+i],-.89+i*.162,.726,-.89,.15,.15,.15);
  offset=benchOffset;
  // Wide splayed trestles with a leaf carved on each front face.
  for(const k of [-1,1]){
    for(const z of [-.415,.11])box(honey,k*.797,.274,z,.326,.568,.131,.025,k*.177);
    box(oak,k*.807,.19,-.15,.151,.093,.615);
    sprig(k*.785,.183,k,.065,.35);
  }
  box(oak,0,.502,-.14,1.91,.073,.5);
  box(ash,0,.567,-.14,2.145,.088,.807,.04);
  pole(teal,.814,.718,-.314,.084,.214,.098);
  for(let i=0;i<5;i++){
    const a=(i-2)*.15;
    put(paints[i],new T.CylinderGeometry(.014,.014,.286,8).rotateZ(a),v(.814-a*.23,.858,-.314));
    put(ash,new T.ConeGeometry(.014,.051,8).rotateZ(a),v(.814-a*.23-.168*Math.sin(a),.858+.168*Math.cos(a),-.314));
  }
  for(let i=0;i<3;i++){
    box(paints[i],-.83,.65+.078*i,-.256,.234,.077,.2,.015);
    pole(paints[i+1],.813,.64+i*.057,.078,.106-.012*i,.056);
  }
  // A little river and abutments remain in place between builds.
  box(teal,0,.632,-.112,1.21,.042,.478);
  for(const side of [-1,1])box(leaf,.487*side,.684,-.112,.227,.085,.466,.023);
  stage=1;
  for(let i=-5;i<=5;i++)box(ash,i*.096,.751,-.112,.095,.048,.337,.009);
  stage=2;
  for(const z of [-.262,.038]){
    for(let i=0;i<4;i++){
      const x=-.48+i*.24;
      rod(ash,[v(x,.78,z),v(x+.12,1.052,z)],.021);
      rod(ash,[v(x+.12,1.052,z),v(x+.24,.78,z)],.021);
      oval(honey,v(x+.12,1.052,z),.044);
      oval(cream,v(x+.12,1.052,z+.033),.022);
    }
    for(let i=-2;i<=2;i++)oval(red,v(i*.24,.777,z),.03);
  }
  stage=3;
  for(const z of [-.262,.038])box(ash,0,1.052,z,.756,.038,.038);
  for(const x of [-.36,.36])box(ash,x,1.052,-.112,.036,.036,.321);
  pole(bronze,.487,.93,-.112,.012,.325);
  box(red,.553,1.059,-.112,.125,.075,.017,.008);
  for(const [i,batch] of batches.entries()){
    for(const [mat,parts] of batch){
      groups[i].add(new T.Mesh(mergeGeometries(parts),mat));
      parts.forEach(g=>g.dispose());
    }
  }
  let built=0;
  const actions=['Lay deck','Add triangles','Finish bridge','Build again'];
  function show(displayOnly=false){
    groups.forEach((group,i)=>group.visible=displayOnly||i<=built);
    return actions[built];
  }
  return {show,advance(){built=(built+1)%actions.length;return show();}};
}
