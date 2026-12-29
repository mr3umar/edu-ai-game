import {limb} from './botany';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {woodFinish,relief} from './daylight';

const yaw=.57, x=-6.32, z=-1.94;
export function inLibrary(px:number,pz:number){
  const u=(px-x)*Math.cos(yaw)-(pz-z)*Math.sin(yaw);
  const v=(px-x)*Math.sin(yaw)+(pz-z)*Math.cos(yaw);
  return Math.abs(u)<1.72 && v> -2.12 && v<.53;
}

export function addLibrary(scene:T.Scene){
  const root=new T.Group();
  root.position.set(x,.46,z);root.rotation.y=yaw;scene.add(root);
  const pi=Math.PI,V=T.Vector3;
  const batches=new Map<T.MeshStandardMaterial,T.BufferGeometry[]>();
  function finish(color:string,wood=false,glow=.055){
    const mat=wood?woodFinish(color,'timber'):new T.MeshStandardMaterial({color,roughness:.68,side:T.DoubleSide});
    mat.emissive.set(color);
    mat.emissiveIntensity=glow;
    batches.set(mat,[]);return mat;
  }
  const honey=finish('#d38b51',true), maple=finish('#ffe1b6',true),rim=finish('#f9b973',true);
  const cedar=finish('#955333',true),cocoa=finish('#633523',true),gold=finish('#ffbb46');
  const rose=finish('#d86061',true), peach=finish('#f28a74',true),blush=finish('#ffb47b');
  const leaf=finish('#89b844'),mint=finish('#b6d465'),cream=finish('#ffebbb');
  const plum=finish('#a279a7'),violet=finish('#d4a9bd'),sea=finish('#418d99');
  const palette=['#e48c4c','#6da9a0','#e15949','#473f63','#ecbf70','#7c9360','#b96452','#768bb1'].map(c=>finish(c,false,.14));
  type Mat=T.MeshStandardMaterial;
  function add(g:T.BufferGeometry,m:Mat){
    batches.get(m)!.push(g.index?g.toNonIndexed():g);
    if(g.index)g.dispose();
  }
  function box(m:Mat,w:number,h:number,d:number,a:number,b:number,c:number,r=.016,angle=0){
    add(new RoundedBoxGeometry(w,h,d,1,r).rotateZ(angle).translate(a,b,c),m);
  }
  function oval(m:Mat,a:number,b:number,c:number,w:number,h:number,d:number,angle=0){
    const large=Math.max(w,d)>.2;
    add(new T.SphereGeometry(1,large?72:18,large?24:12).scale(w,h,d).rotateZ(angle).translate(a,b,c),m);
  }
  function disc(m:Mat,r:number,h:number,a:number,b:number,c:number){
    add(new T.CylinderGeometry(r,r,h,r>.2?72:48).translate(a,b,c),m);
  }
  function tube(m:Mat,r:number,points:number[][]){
    const curve=new T.CatmullRomCurve3(points.map(p=>new V(...p)));
    add(new T.TubeGeometry(curve,Math.max(12,points.length*2),r,r>.04?24:10),m);
  }
  // The open front is a cut through a seed-shaped vault.
  const arc=(r:number,depth:number,lo=-.67,hi=pi+.67)=>Array.from({length:65},(_,i)=>{
    const a=lo+(hi-lo)*i/64;
    return [r*Math.cos(a),.96+r*Math.sin(a),depth];
  });
  // Sweep a softened, slightly off-centre seed outline through the room.
  type Surface=(u:number,t:number)=>number[];
  function panel(mat:Mat,nu:number,nt:number,sample:Surface){
    const geo=new T.PlaneGeometry(1,1,nu,nt);
    const pos=geo.attributes.position;
    for(let j=0;j<=nt;j++)for(let i=0;i<=nu;i++){
      const [a,b,c]=sample(i/nu,j/nt);
      pos.setXYZ(j*(nu+1)+i,a,b,c);
    }
    geo.computeVertexNormals();add(geo,mat);
  }
  function trace(mat:Mat,r:number,curve:(t:number)=>number[],n=36){
    tube(mat,r,Array.from({length:n+1},(_,i)=>curve(i/n)));
  }
  function seed(a:number,r:number,d:number){
    const h=Math.sin(a),w=Math.cos(a),crown=Math.max(0,h)**9;
    return [r*w*(1.016-.095*h)+.135*crown,.96+r*h+.12*crown*(1-Math.abs(w)),d];
  }
  const sweep=(t:number)=>-.89+(pi+1.78)*t;
  panel(honey,96,22,(u,t)=>seed(sweep(u),1.52+.095*Math.sin(pi*t),.14-2.02*t));
  add(new T.CylinderGeometry(1.64,1.64,.14,80).rotateX(pi/2).translate(0,1,-1.86),cedar);
  box(cedar,2.99,1.56,2.12,0,-.85,-.88,.16);
  box(honey,3,.16,2.1,0,-.09,-.81,.06);
  for(let i=-6;i<=6;i++){
    const end=.35-.004*i*i;
    box(i%3?rim:maple,.225,.068,1.84+end,i*.226,0,(end-1.84)/2,.011);
  }
  // Fan out the threshold to meet the paving in a shallow ramp.
  panel(maple,48,10,(u,t)=>[(u-.5)*(2.8-.24*t),.036-.149*t,.35+.52*t-.155*(2*u-1)**2]);
  trace(rim,.033,t=>[(t-.5)*2.56,-.114,.87-.155*(2*t-1)**2]);
  for(const s of [-1,1])box(honey,.14,.15,.54,s*1.325,-.067,.35,.051);
  // Split arch with flattened faces for the vine inlay and rounded edges.
  const bevel=(t:number)=>Math.sign(t)*Math.pow(Math.abs(t),.47);
  for(const s of [-1,1]){
    const angle=(t:number)=>pi/2-s*2.404*t;
    const beam=(t:number)=>1.414+.018*Math.sin(7*t+s)*Math.sin(pi*t);
    panel(maple,32,78,(u,t)=>seed(angle(t),beam(t)+(.172+.032*Math.sin(t*pi))*bevel(Math.cos(2*pi*u)),.106+.203*bevel(Math.sin(2*pi*u))));
    trace(honey,.022,t=>seed(angle(t),beam(t)-.166-.03*Math.sin(t*pi),.225));
    trace(rose,.091,t=>seed(angle(t),1.66,.153));
    trace(blush,.027,t=>seed(angle(t),1.61,.24));
    const vine=(t:number,r=0,d=.312)=>seed(angle(t),beam(t)+.026*Math.sin(13*t)+r,d);
    trace(honey,.008,t=>vine(.08+.87*t));
    for(let j=0;j<12;j++){
      const t=.138+j*.071,side=j%2?-1:1;
      const sprig=(u:number,v:number)=>vine(t-.053*v,side*(.096*v+u*.034*Math.sin(pi*v)**.77),.313+.005*(1-u*u));
      panel(j%2?rim:honey,5,12,(u,v)=>sprig(2*u-1,v));
      for(const edge of [-1,1])trace(cedar,.0045,v=>sprig(edge,v),9);
    }
    trace(rim,.054,t=>seed(angle(t),1.46,-.65));
  }
  // The keystone covers the end grain where the two arch halves meet.
  oval(rim,.135,2.51,.312,.048,.162,.023);
  oval(maple,.135,2.51,.33,.037,.148,.018);
  // Crown to hem. Width swells over the middle, then the petals curl under.
  panel(rose,96,20,(u,t)=>seed(sweep(u),1.64+.19*Math.sin(pi*t),.084-2.08*t));
  for(let k=0;k<7;k++){
    const petal:Surface=(u,t)=>{
      const a=sweep((k-.048+1.096*u)/7)+.065*Math.sin(pi*t+k*.58);
      const fold=Math.sin(u*pi),belly=Math.sin(t*pi);
      const r=1.659+.285*belly+.108*fold+.035*Math.sin(k*2.4)+.19*Math.max(0,Math.sin(a))**6*(1-t);
      return seed(a,r,.14-2.18*t+.099*fold*(1-t));
    };
    panel(k%2?peach:rose,20,32,petal);
    trace(rose,.037,t=>petal(0,t));
    trace(peach,.045,t=>petal(t,0));
    trace(rose,.048,t=>petal(t,1));
    trace(blush,.014,t=>petal(.5,t));
  }
  // A folded blade with a broad base that rolls into a fine hooked tip.
  function bract(m:Mat,spine:number[][],width:number,bank:number){
    const curve=new T.CatmullRomCurve3(spine.map(([a,b,c])=>new V(a,b,c)));
    const surface:Surface=(u,t)=>{
      const p=curve.getPointAt(t),v=curve.getTangentAt(t);
      const offset=2*u-1,span=width*Math.sin(pi*t)**.64*(1.48-t);
      const roll=bank+.58*Math.sin(4*t);
      const lateral=offset*span*Math.cos(roll);
      return [p.x-v.y*lateral,p.y+v.x*lateral,p.z+offset*span*Math.sin(roll)+span*(.23-.38*offset*offset)];
    };
    panel(m,22,44,surface);
    for(const edge of [0,1])trace(rose,.026,t=>surface(edge,t));
    trace(blush,.012,t=>surface(.5,t));
    for(const side of [-1,1])for(let i=1;i<=5;i++)
      trace(rim,.005,u=>surface(.5+side*.42*u,.09*i+.18*u+.03*Math.sin(pi*u)),9);
  }
  bract(rose,[[.115,2.66,.325],[-.24,2.74,.34],[-.89,2.48,.30],[-1.44,1.95,.2]],.265,-.1);
  bract(peach,[[.17,2.68,.334],[.65,2.72,.32],[1.04,2.47,.28],[1.2,2.17,.23]],.23,.04);
  bract(blush,[[-.54,2.86,.28],[.076,2.922,.41],[.56,3.092,.28],[.9,3.35,.18],[1.11,3.32,.14],[1.19,3.21,.11]],.193,-.36);
  bract(rose,[[-.43,3.04,.3],[-.13,2.99,.43],[.135,2.68,.415]],.175,.1);
  // A walnut stem rises through a rosette at the crown. The finer shoots
  // fork behind the eaves and unfurl into the sky beside the library.
  const olive=finish('#918e39',true),citron=finish('#d5df73'),sage=finish('#92bb65');
  type Knot=[number,number,number,number];
  function branch(m:Mat,knots:Knot[]){
    const g=limb(knots);
    g.deleteAttribute('color');add(g,m);
  }
  function leaflet(m:Mat,p:number[],angle:number,len:number,width:number,lean=0){
    const g=new T.PlaneGeometry(1,1,8,12);
    const {position,uv}=g.attributes;
    const mid:number[][]=[];
    for(let j=0;j<position.count;j++){
      const u=2*uv.getX(j)-1,t=uv.getY(j),s=Math.sin(pi*t);
      const across=u*width*Math.pow(s,.62)*(.69+.58*t);
      const along=len*t, bend=len*(.16*s+lean*t-.076*s*Math.abs(u));
      const a=p[0]+Math.sin(angle)*along+Math.cos(angle)*across;
      const b=p[1]+Math.cos(angle)*along-Math.sin(angle)*across-.14*len*t*t;
      const c=p[2]+bend;
      position.setXYZ(j,a,b,c);
      if(j%9===4)mid.push([a,b,c+.003]);
    }
    g.computeVertexNormals();add(g,m);tube(citron,Math.max(.004,width*.043),mid);
  }
  function curl(base:Knot[],cx:number,cy:number,r:number,hand:number){
    const depth=base[base.length-1][2];
    for(let k=0;k<=24;k++){
      const a=k*.33,radius=r*(1-.94*k/24);
      base.push([cx-hand*radius*Math.cos(a),cy+radius*Math.sin(a),depth+.07*Math.sin(.48*a),r*(.132-.097*k/24)]);
    }
    branch(olive,base);
    const tip=base[base.length-1];
    oval(olive,tip[0],tip[1],tip[2],r*.045,r*.045,r*.045);
    for(const j of [0,3,6,9]){
      const q=base[base.length-25+j];
      leaflet(j%2?mint:sage,q,hand*(.33*j-1.12),r*(j===0?.95:.73),r*.224,.18);
    }
  }
  branch(honey,[[-.12,2.65,-.49,.23],[-.18,2.85,-.46,.22],[-.08,3.13,-.46,.18],[-.16,3.52,-.49,.14],[-.01,3.82,-.54,.054]]);
  branch(cedar,[[-.17,2.62,-.28,.084],[.025,3.06,-.4,.079],[-.13,3.35,-.34,.064],[-.29,3.57,-.44,.024]]);
  for(const [a,l,d] of [[-1.45,.88,.22],[-.84,.68,.46],[1.43,.79,.26],[.98,.55,.77],[-1.79,.58,.73]])
    leaflet(a<0?sage:mint,[-.12,2.83,-.22],a,l,l*.32,d);
  leaflet(mint,[-.14,3.51,-.47],-.97,.64,.20,.27);
  leaflet(sage,[-.08,3.69,-.49],1.17,.61,.21,.19);
  curl([[.87,2.42,-.65,.145],[1.09,2.46,-.63,.102],[1.25,2.82,-.57,.084]],1.81,3.16,.45,1);
  curl([[1.49,.07,-.48,.128],[1.76,.68,-.49,.099],[1.81,1.16,-.56,.07],[1.69,1.73,-.52,.06],[1.86,2.07,-.55,.049]],2.17,2.31,.27,1);
  curl([[1.75,.88,-.51,.075],[1.92,1.28,-.47,.057],[2.13,1.42,-.38,.04]],2.4,1.62,.20,1);
  curl([[-1.29,2.04,-.74,.15],[-1.46,2.11,-.65,.084],[-1.54,2.4,-.61,.067]],-1.88,2.68,.36,-1);
  for(const [a,b,c,tilt,size] of [[1.18,2.69,-.58,1.05,.34],[1.72,1.84,-.50,.72,.28],[1.81,1.13,-.53,1.10,.31],[1.71,.65,-.47,1.39,.33],[-1.53,2.37,-.59,-1.36,.38]]){
    leaflet(mint,[a,b,c],tilt,size,size*.29,.23);
  }
  for(const side of [-1,1])for(let j=0;j<(side===1?5:8);j++){
    const a=side*(1.44+.054*j);
    leaflet(j%2?leaf:sage,[a,-.082,.24],side*(j*.29-.44),.24+.18*Math.sin(j*1.36)**2,.084,.36);
    if(j%3===1){
      for(let k=0;k<6;k++)oval(cream,a+.045*Math.cos(k*pi/3),.15+.045*Math.sin(k*pi/3),.394,.038,.032,.026);
      oval(gold,a,.15,.411,.03,.031,.028);
    }
  }
  // Trailing ivy curls over the left-hand side of the wooden opening.
  for(let k=0;k<4;k++){
    const strand:number[][]=[];
    for(let j=0;j<=9;j++){
      const t=j/9;
      const a=-1.26+.15*k+.055*Math.sin(6*t+k);
      const b=1.83+.17*k-t*(.88-.093*k);
      const c=.395-.049*k+.055*Math.cos(t*4);
      strand.push([a,b,c]);
      const side=j%2?1:-1;
      const length=.112*(1-.4*t);
      leaflet(j%3?leaf:mint,[a,b,c],side*2.46,length*1.58,length*.54,.26);
    }
    tube(leaf,.012,strand);
  }
  // Wrap side stacks forward along the vault, leaving the middle for objects.
  const front=(a:number)=>-1.15+.51*Math.max(0,Math.abs(a)-.31)**2;
  for(let row=0;row<6;row++){
    const h=.12+row*.37, half=[1.255,1.41,1.43,1.35,1.19,.94][row];
    const shelf=new T.BoxGeometry(2*half,.057,.54,56,1,1);
    const pos=shelf.attributes.position;
    for(let i=0;i<pos.count;i++)pos.setZ(i,pos.getZ(i)+front(pos.getX(i))-.268);
    shelf.computeVertexNormals();add(shelf.translate(0,h,0),honey);
    trace(rim,.021,t=>{const a=(2*t-1)*half;return [a,h+.012,front(a)];});
    for(const side of [-1,1]){
      let cursor=.075+.42*(row<4?1:0);
      for(let i=0;i<15;i++){
        const n=i+row*13+side*37, w=.071+.043*(.5+.5*Math.sin(n*7.63));
        const height=.195+.112*(.5+.5*Math.cos(n*4.1));
        const lean=i===2&&row%2===0?side*.18:0;
        const a=side*(cursor+w/2+.025*(lean!==0?1:0));
        if(Math.abs(a)+w*.5>half-(row===5?.31:row===4?.19:.045))break;
        const depth=front(a)-.138+.017*Math.sin(n);
        const turn=-Math.atan(side*Math.max(0,Math.abs(a)-.31));
        const book=(mat:Mat,b:number,d:number,bw:number,bh:number,bd:number)=>{
          const g=new RoundedBoxGeometry(bw,bh,bd,1,.007);
          g.translate(0,b,d).rotateZ(lean).rotateY(turn).translate(a,h+.039+height/2,depth);
          add(g,mat);
        };
        book(palette[Math.abs(n*3+row)%8],0,0,w,height,.242);
        book(cream,height/2-.004,0,w*.79,.006,.196);
        if(n%3)book(gold,-height*.28,.121,w*.88,.011,.005);
        if(n%4===0)book(cream,.037,.121,w*.62,.033,.006);
        cursor+=w+.006+(lean?.056:0);
      }
    }
  }
  for(const side of [-1,1]){
    trace(honey,.052,t=>[side*(.435+.055*Math.sin(t*5)),.105+t*2.16,-1.168]);
    trace(cedar,.051,t=>[side*(1.22+.165*Math.sin(t*4.5)-.205*t),.102+t*1.91,-.935]);
  }
  for(const side of [-1,1]){
    const divider=new T.BoxGeometry(.077,2.12,.53,1,32,1);
    const edge=divider.attributes.position;
    for(let i=0;i<edge.count;i++){
      const y=edge.getY(i)+1.18;
      edge.setX(i,edge.getX(i)+side*(.435+.055*Math.sin((y-.105)*5/2.16)));
    }
    divider.computeVertexNormals();add(divider.translate(0,1.18,-1.435),cedar);
  }
  // Brass set square beside the globe.
  for(const [a,b,c,d] of [[.17,1.29,.365,1.29],[.365,1.29,.17,1.51],[.17,1.51,.17,1.29]])
    box(gold,Math.hypot(c-a,d-b)+.014,.026,.037,(a+c)/2,(b+d)/2,-1.199,.005,Math.atan2(d-b,c-a));
  disc(cedar,.13,.038,0,1.302,-1.26);
  tube(gold,.018,[[0,1.31,-1.26],[0,1.425,-1.26]]);
  oval(cream,0,1.49,-1.26,.134,.134,.134);
  tube(gold,.012,arc(.157,-1.26,-1.8,1.83).map(([a,b,c])=>[a,b+.53,c]));
  box(sea,.41,.069,.12,0,.575,-1.21,.033);
  tube(honey,.008,[[0,.59,-1.21],[0,.84,-1.21]]);
  for(const s of [-1,1]){
    const sail=new T.BufferGeometry();
    sail.setAttribute('position',new T.Float32BufferAttribute([s*.014,.64,-1.21,s*.014,.81,-1.21,s*.158,.64,-1.21],3));
    sail.computeVertexNormals();sail.setAttribute('uv',new T.Float32BufferAttribute([0,0,0,1,1,0],2));add(sail,s>0?cream:gold);
  }
  box(palette[2],.42,.074,.18,0,.94,-1.26);
  box(palette[1],.34,.065,.2,-.026,1.01,-1.26);
  // Brass latitude bands and a pennant on the mast.
  for(const y of [-.057,.057])add(new T.TorusGeometry(.122,.003,5,36).rotateX(pi/2).translate(0,1.49+y,-1.26),rim);
  box(rose,.088,.035,.012,.045,.823,-1.212,.005,-.09);
  oval(cream,0,.541,-1.21,.186,.027,.053);
  for(const fabric of [plum,violet]){
    fabric.normalMap=relief('cloth');fabric.normalScale.set(.43,.43);fabric.roughness=.91;
  }
  // Table, open book and upholstered floor cushions.
  for(const [a,c] of [[-.83,-.39],[.36,-.56],[.72,-.13]]){
    disc(plum,.224,.205,a,.161,c);
    oval(violet,a,.248,c,.232,.082,.232);
    add(new T.TorusGeometry(.228,.009,10,72).rotateX(pi/2).translate(a,.231,c),cream);
  }
  // A single rug surface with a flush border prevents overlapping discs
  // from peeking through one another at shallow viewing angles.
  add(new T.CylinderGeometry(1.02,1.02,.0195,96,1,true).scale(1,1,.626).translate(0,.04475,-.444),sea);
  for(const [m,inner,outer] of [[sea,0,.933],[cream,.933,.96],[sea,.96,1.02]] as const){
    add(new T.RingGeometry(inner,outer,96).rotateX(-pi/2).scale(1,1,.626).translate(0,.0545,-.444),m);
  }
  const pedestal=[[.25,.048],[.253,.073],[.226,.096],[.179,.121],[.142,.264],[.163,.362],[.216,.42],[.25,.442]];
  const profile=new T.SplineCurve(pedestal.map(([a,b])=>new T.Vector2(a,b))).getPoints(42);
  add(new T.LatheGeometry(profile,72).translate(-.28,0,-.34),honey);
  // Seat both bands on the actual profile, including its curved foot.
  for(const {x:r,y:h} of [profile[6],profile[30],new T.Vector2(.476,.477)])
    add(new T.TorusGeometry(r,.006,10,72).rotateX(pi/2).translate(-.28,h,-.34),maple);
  box(palette[3],.17,.032,.22,-.60,.53,-.4,.008);
  box(palette[0],.18,.035,.21,-.58,.565,-.39,.008);
  disc(honey,.476,.083,-.28,.46,-.34);oval(rim,-.28,.494,-.34,.478,.034,.478);
  for(const s of [-1,1]){
    box(sea,.197,.017,.263,-.28+s*.098,.537,-.29,.006,s*.09);
    box(cream,.186,.021,.25,-.28+s*.095,.555,-.29,.006,s*.09);
  }
  box(rose,.016,.008,.22,-.244,.574,-.201,.002);
  for(let i=0;i<5;i++)for(const sign of [-1,1])
    box(honey,i===4?.064:.117,.003,.005,-.28+sign*.097,.567,-.358+i*.034,.001,sign*.09);
  tube(cedar,.014,[[.34,2.49,-.48],[.34,2.15,-.48]]);
  add(new T.CylinderGeometry(.045,.18,.136,28).translate(.34,2.112,-.48),gold);
  for(let j=0;j<8;j++){
    const a=j*pi/4;
    trace(cedar,.006,t=>[.34+(.045+.135*t)*Math.cos(a),2.18-.136*t,-.48+(.045+.135*t)*Math.sin(a)],5);
  }
  oval(finish('#ffe5a1',false,1.25),.34,2.044,-.48,.103,.068,.103);
  const lamp=new T.PointLight(0xffc77a,2.1,2.9,1.65);lamp.position.set(.34,1.96,-.48);root.add(lamp);
  for(const [material,parts] of batches){
    if(parts.length)root.add(new T.Mesh(mergeGeometries(parts),material));
    for(const g of parts)g.dispose();
  }
}

// Floor, threshold and front cushion in the same frame as the furniture.
export function readingSpot(u:number,height:number,v:number){
  return new T.Vector3(x+u*Math.cos(yaw)+v*Math.sin(yaw),.46+height,z-u*Math.sin(yaw)+v*Math.cos(yaw));
}
export const readingYaw=yaw+Math.PI/2+.16;
