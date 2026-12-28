import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { cedar, cutBoard } from './cedar';

const {sin,cos,PI}=Math;
const origin=new T.Vector3(3.10,.574,-6.81), yaw=-.36;
const rise=2.08, steps=16, run=1.16+.8*PI;
const deckY=origin.y+rise;
const world=(v:T.Vector3)=>v.applyAxisAngle(new T.Vector3(0,1,0),yaw).add(origin);
// Straight entry then a half-turn. Positive offset follows the outside rail.
function stair(i:number,offset=0){
  const s=run*i/steps;
  const a=Math.max(0,(s-1.16)/.8);
  return new T.Vector3(Math.min(.34+s,1.5)+(.8+offset)*sin(a),rise*i/steps,1.13+(.8+offset)*cos(a));
}
export const balconyHeight=deckY;
export function climb(){
  return [new T.Vector3(-.24,0,2.14),new T.Vector3(-.04,0,1.9),...Array.from({length:steps+1},(_,i)=>stair(i)),new T.Vector3(1.18,rise,.4),
    new T.Vector3(.82,rise,.7),new T.Vector3(.43,rise,.94),new T.Vector3(.02,rise,1)].map(world);
}
export function addHouse(scene:T.Scene){
  const root=new T.Group();root.position.copy(origin);root.rotation.y=yaw;root.updateMatrix();scene.add(root);
  const oak=cedar('#cc8650'),maple=cedar('#ffcd88'),honey=cedar('#eca967'),
    dark=cedar('#844427'),sage=cedar('#81ab68');
  const light=new T.MeshStandardMaterial({color:'#fff2ac',emissive:'#ffb658',emissiveIntensity:1.36});
  const parts=new Map<T.Material,T.BufferGeometry[]>();
  let board=0;
  function put(mat:T.Material,g:T.BufferGeometry,p=new T.Vector3(),angle=0){
    if(mat instanceof T.MeshPhysicalMaterial)cutBoard(g,++board);
    const geo=g.index?g.toNonIndexed():g;
    geo.rotateY(angle).translate(p.x,p.y,p.z);
    if(!parts.has(mat))parts.set(mat,[]);
    parts.get(mat)!.push(geo);
  }
  function pole(mat:T.Material,p:T.Vector3,r:number,h:number,top=r){
    put(mat,new T.CylinderGeometry(top,r,h,32),p.clone().add(new T.Vector3(0,h/2,0)));
  }
  function rail(mat:T.Material,points:T.Vector3[],r:number){
    put(mat,new T.TubeGeometry(new T.CatmullRomCurve3(points),points.length*3,r,10,false));
  }
  function bead(mat:T.Material,p:T.Vector3,r:number){
    put(mat,new T.SphereGeometry(r,14,10),p);
  }
  // A level landing branches off the trail before the first riser.
  for(let i=0;i<4;i++){
    put(i%2?maple:honey,new RoundedBoxGeometry(.216,.13,1.18,4,.025),
      new T.Vector3(.23-i*.216,-.065,1.80));
  }
  for(let i=1;i<=steps;i++){
    const p=stair(i-.5);p.y=rise*i/steps-.075;
    const angle=Math.max(0,(run*(i-.5)/steps-1.16)/.8);
    const tread=new RoundedBoxGeometry(.256,.15,.88,3,.028);
    const pos=tread.attributes.position;
    if(angle>0)for(let j=0;j<pos.count;j++)pos.setX(j,pos.getX(j)*(1+pos.getZ(j)/.8));
    tread.computeVertexNormals();
    put(i%3===1?maple:honey,tread,p,angle);
    if(i===3||i===8||i===13)pole(oak,new T.Vector3(p.x,-.53,p.z),.125,p.y+.45,.085);
  }
  for(const side of [-1,1]){
    const line=Array.from({length:steps+1},(_,i)=>stair(i,side*.38));
    rail(dark,line.map(v=>v.clone().add(new T.Vector3(0,-.135,0))),.084);
    rail(honey,line.map(v=>v.clone().add(new T.Vector3(0,.59,0))),.045);
    line.forEach((p,i)=>{
      if(i%2)return;
      pole(oak,p.clone().add(new T.Vector3(0,-.08,0)),.044,.67,.032);
      if(!i||i===steps)bead(maple,p.clone().add(new T.Vector3(0,.61,0)),.072);
    });
  }
  const v=(x:number,y:number,z:number)=>new T.Vector3(x,rise+y,z);
  pole(dark,v(0,-.21,0),1.32,.11,1.5);
  pole(honey,v(0,-.12,0),1.52,.12);
  pole(maple,v(0,-.06,0),1.535,.04);
  const rim=(a:number,y=0)=>v(1.448*sin(a),y,1.448*cos(a));
  const ring=Array.from({length:21},(_,i)=>rim(1.05-i*.282,.59));
  rail(maple,ring,.044);
  // Pale curved balcony panels with a raised botanical motif.
  const birch=cedar('#ffe0a7');
  for(let i=0;i<20;i++){
    const a=1.05-(i+.5)*.282;
    put(birch,new T.CylinderGeometry(1.434,1.434,.41,8,1,true,a-.14,.28),v(0,.211,0));
    const brace=rim(a,-.11);
    if(i%3===0)rail(oak,[brace,rim(a,-.28).multiply(new T.Vector3(.83,1,.83)),v(.32*Math.sin(a),-.67,.32*Math.cos(a))],.046);
  }
  ring.forEach((p,i)=>{
    pole(maple,p.clone().add(new T.Vector3(0,-.59,0)),.048,.59,.032);

    if(i%2===1)for(const side of [-1,1]){
      const g=new T.SphereGeometry(1,14,10).scale(.078,.144,.036).rotateZ(side*.66);
      const a=1.05-i*.282;
      put(sage,g,rim(a+side*.066,.23),a);
    }
  });
  // Round cedar cabin with alternating staves and arched amber panes.
  const wall=(a:number,y:number,r:number)=>v(-.23+r*sin(a),y,-.39+r*cos(a));
  pole(oak,wall(0,0,0),.924,1.53,.924);
  for(let i=0;i<38;i++){
    const a=i*2*PI/38;
    put(Math.sin(i*14.79)>.47?oak:honey,new RoundedBoxGeometry(.153,1.5,.05,2,.012),wall(a,.75,.92),a);
  }
  pole(dark,wall(0,1.42,0),1.03,.12,1.12);
  pole(oak,wall(0,1.54,0),1.16,.62,.23);
  for(const a of [.55,-.57,1.72,-1.72,PI]){
    const front=a===.55,door=front||a===PI;
    const size=front?1.115:a===-.57?.84:1;
    // Invert the pane transform so the threshold meets the deck at y = 0.
    const bottom=door?.29-.29/size:.29;
    const pane=(x:number,y:number,r:number)=>wall(a,.29+(y-.29)*size,r).add(new T.Vector3(x*cos(a),0,-x*sin(a)));
    for(const [m,r,w] of [[dark,.95,.335],[maple,.981,.299],[door?sage:light,1,.25]] as const){
      put(m,new T.BoxGeometry(2*w*size,(.99-bottom)*size,.049),pane(0,(.99+bottom)/2,r),a);
      put(m,new T.CylinderGeometry(w*size,w*size,.049,24,1,false,PI/2,PI).rotateX(PI/2),pane(0,.99,r),a);
    }
    put(maple,new RoundedBoxGeometry(.74,.063,.18,2,.02),pane(0,bottom,1),a);
    if(front){
      // Recessed planks, a luminous arched fanlight and a brass latch.
      for(const x of [-.165,-.055,.055,.165])
        put(dark,new T.BoxGeometry(.009,.71,.009),pane(x,.32,1.025),a);
      for(const [mat,r,depth] of [[dark,.198,1.034],[maple,.178,1.048],[light,.15,1.062]] as const){
        put(mat,new T.BoxGeometry(2*r,.206,.022),pane(0,.862,depth),a);
        put(mat,new T.CylinderGeometry(r,r,.022,24,1,false,PI/2,PI).rotateX(PI/2),pane(0,.965,depth),a);
      }
      put(oak,new T.BoxGeometry(.024,.38,.018),pane(0,.93,1.08),a);
      put(oak,new T.BoxGeometry(.31,.024,.018),pane(0,.965,1.08),a);
      put(dark,new RoundedBoxGeometry(.085,.152,.025,3,.012),pane(.19,.625,1.047),a);
      bead(new T.MeshStandardMaterial({color:'#ffbf50',metalness:.42,roughness:.24}),pane(.19,.625,1.095),.052);
    }else if(door){
      bead(honey,pane(.18,.49,1.055),.045);
      put(light,new T.CylinderGeometry(.139,.139,.04,30).rotateX(PI/2),pane(0,.93,1.044),a);
    }else{
      put(oak,new T.BoxGeometry(.044,.95*size,.042),pane(0,.765,1.035),a);
      put(oak,new T.BoxGeometry(.52*size,.044,.042),pane(0,.82,1.035),a);
    }
  }
  for(const [mat,gs] of parts){
    root.add(new T.Mesh(mergeGeometries(gs),mat));
    gs.forEach(g=>g.dispose());
  }
  return root;
}
