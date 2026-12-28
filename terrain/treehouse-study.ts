import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {cedar} from './cedar';

export const doorway=.24;

export function addStudy(put:(m:T.Material,g:T.BufferGeometry,p:T.Vector3,a:number)=>void,
  center:T.Vector3,wood:Record<'oak'|'maple'|'honey'|'dark'|'birch'|'light',T.Material>){
  const {oak,maple,honey,dark,birch,light}=wood;
  const paint=(color:string)=>new T.MeshStandardMaterial({color,roughness:.63,emissive:color,emissiveIntensity:.14});
  const green=cedar('#569a83'), brass=paint('#ffc053'), teal=paint('#27857c'),
    berry=paint('#bd5463'), lilac=paint('#9682c1'), blue=paint('#487dac'), paper=paint('#fff0ce');
  const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z);
  const up=v(0,1,0);
  function place(m:T.Material,g:T.BufferGeometry,x:number,y:number,z:number,a=0){
    put(m,g,v(x,y,z).applyAxisAngle(up,doorway).add(center),doorway+a);
  }
  function box(m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,r=.012){
    place(m,new RoundedBoxGeometry(w,h,d,2,r),x,y,z);
  }
  function disc(m:T.Material,x:number,y:number,z:number,r:number,h:number,top=r){
    place(m,new T.CylinderGeometry(top,r,h,32),x,y,z);
  }
  function ball(m:T.Material,x:number,y:number,z:number,r:number){
    place(m,new T.SphereGeometry(r,16,10),x,y,z);
  }
  // The doorway spans a chord of the round cabin, with a curved lintel above it.
  const width=.47, spring=.94;
  const lintel=new T.Shape();
  lintel.moveTo(-.57,1.45);
  lintel.lineTo(-.57,spring);
  lintel.absarc(0,spring,width,Math.PI,0,true);
  lintel.lineTo(.57,spring);
  lintel.lineTo(.57,1.45);
  lintel.closePath();
  place(oak,new T.ExtrudeGeometry(lintel,{depth:.115,bevelEnabled:false}),0,0,.68);
  for(const [m,r,z,t] of [[dark,.55,.79,.066],[maple,.505,.845,.047],[birch,.473,.86,.019]] as const){
    const arc=new T.TorusGeometry(r,t,10,40,Math.PI);
    place(m,arc,0,spring,z);
    for(const side of [-1,1])disc(m,side*r,spring/2,z,t,spring);
  }
  box(maple,0,.012,.788,1.13,.036,.22);
  // Two short leaves swing clear of both the railing and the stair landing.
  for(const side of [-1,1]){
    const swing=side<0?-2.43:2.91;
    function door(m:T.Material,g:T.BufferGeometry,x:number,y:number,z:number){
      const p=v(-side*x,y,z).applyAxisAngle(up,swing);
      place(m,g,p.x+side*width,y,p.z+.86,swing);
    }
    const leaf=new T.Shape();
    leaf.moveTo(0,.035);leaf.lineTo(.46,.035);
    leaf.absarc(.46,spring,.46,Math.PI/2,Math.PI,false);leaf.closePath();
    door(green,new T.ExtrudeGeometry(leaf,{depth:.045,bevelSegments:3,bevelSize:.009,bevelThickness:.009})
      .rotateY(side===1?Math.PI:0),0,0,0);
    const face=side===1?-.06:-.014;
    door(maple,new T.TorusGeometry(.139,.02,10,36),.24,.965,face);
    door(light,new T.CylinderGeometry(.127,.127,.012,36).rotateX(Math.PI/2),.24,.965,face);
    for(const horizontal of [true,false])
      door(oak,new T.BoxGeometry(horizontal?.255:.019,horizontal?.019:.255,.025),.24,.965,face-.01);
    for(let i=1;i<4;i++)door(teal,new T.BoxGeometry(.009,.67,.009),i*.115,.412,face);
    for(const y of [.22,.72])door(brass,new RoundedBoxGeometry(.126,.032,.012,2,.006),.061,y,face-.014);
    door(brass,new T.SphereGeometry(.041,16,12),.387,.55,face-.034);
  }
  // Layered oval rug and a writing desk with a pair of drawers.
  for(const [m,r,y] of [[teal,.56,.006],[brass,.52,.009],[teal,.495,.012]] as const)
    place(m,new T.CylinderGeometry(r,r,.006,48).scale(1,1,.81),0,y,.16);
  for(const side of [-1,1]){
    for(const z of [-.515,-.15])disc(oak,side*.475,.26,z,.031,.52,.052);
    box(oak,side*.262,.455,-.33,.51,.125,.413);
    box(honey,side*.262,.455,-.115,.48,.1,.027);
    ball(brass,side*.262,.455,-.09,.018);
  }
  box(maple,0,.55,-.33,1.16,.075,.51,.032);
  // A spread book with cream leaves and a little ribbon bookmark.
  for(const side of [-1,1]){
    for(const [m,y,h] of [[berry,.603,.013],[paper,.625,.031]] as const)
      place(m,new RoundedBoxGeometry(.176,h,.229,2,.006).rotateZ(side*.1),side*.088,y,-.246);
    for(let line=0;line<8;line++){
      const length=line===7?.078:.125-.006*(line%3);
      const x=side*.088+(length-.125)/2;
      place(dark,new T.BoxGeometry(length,.001,.004).rotateZ(side*.1),
        x,.6415+(x-side*.088)*side*.1,-.326+line*.022);
    }
  }
  box(berry,.025,.637,-.16,.014,.005,.14);
  disc(teal,-.403,.607,-.32,.084,.04);
  disc(brass,-.403,.726,-.32,.014,.21);
  disc(light,-.403,.882,-.32,.128,.148,.071);
  disc(brass,-.403,.813,-.32,.132,.013);
  ball(brass,-.403,.966,-.32,.022);
  const colors=[teal,berry,brass,blue,lilac];
  for(let i=0;i<3;i++)box(colors[i+1],.362,.61+.043*i,-.315,.236,.041,.17);
  disc(teal,.38,.775,-.32,.048,.116,.055);
  for(let i=0;i<4;i++)place(colors[i+1],new T.CylinderGeometry(.009,.009,.18,8).rotateZ((i-1.5)*.24),.35+i*.02,.852,-.32);
  // Bookshelves follow the back wall above the desk.
  for(const y of [.835,1.125]){
    box(honey,0,y,-.638,1.04,.038,.164);
    for(let i=0;i<12;i++){
      const x=(i-5.5)*.077,h=.13+.084*(.5+.5*Math.sin(i*7.4+y*12));
      box(colors[(i+(y>1?2:0))%5],x,y+.019+h/2,-.632,.069,h,.124,.006);
      box(birch,x,y+.063,-.568,.057,.012,.006,.002);
    }
  }
  // A lavender upholstered stool tucked to the side of the entrance.
  for(const dx of [-.097,.097])for(const dz of [-.085,.085])
    disc(oak,-.24+dx,.16,.195+dz,.023,.29,.033);
  disc(maple,-.24,.294,.195,.183,.036);
  place(lilac,new T.SphereGeometry(1,24,14).scale(.193,.066,.191),-.24,.345,.195);
}
