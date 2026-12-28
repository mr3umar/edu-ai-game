import {sunlight} from './daylight';
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {woodFinish} from './daylight';

type Knot=[number,number,number,number];
const pi=Math.PI, tau=2*pi;

// Hand-shaped centre lines with a radius at each knot. The flutes turn with the grain.
export function limb(knots:Knot[]){
  const axis=new T.CatmullRomCurve3(knots.map(([x,y,z])=>new T.Vector3(x,y,z)));
  const steps=(knots.length-1)*8,sides=22;
  const frames=axis.computeFrenetFrames(steps,false);
  const g=new T.PlaneGeometry(1,1,sides,steps);
  const {position,uv}=g.attributes;
  const colors:number[]=[];
  for(let i=0;i<=steps;i++){
    const t=i/steps,s=axis.getUtoTmapping(t,0)*(knots.length-1);
    const k=Math.min(Math.floor(s),knots.length-2);
    const r=T.MathUtils.lerp(knots[k][3],knots[k+1][3],s-k);
    const point=axis.getPointAt(t);
    for(let j=0;j<=sides;j++){
      const a=-tau*j/sides;
      const hollow=Math.sin(5*a+5*t+Math.sin(t*7));
      const radius=r*(1+.094*hollow+.032*Math.sin(9*a-4*t));
      const p=point.clone().addScaledVector(frames.normals[i],Math.cos(a)*radius)
        .addScaledVector(frames.binormals[i],Math.sin(a)*radius);
      position.setXYZ(i*(sides+1)+j,p.x,p.y,p.z);
      uv.setXY(i*(sides+1)+j,j/sides,t*axis.getLength());
      const value=(.78+.22*hollow)*(.77+.23*T.MathUtils.smoothstep(p.y,0,.35));
      colors.push(value,value*.96,value*.89);
    }
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();
  return g;
}

// Each leaf has a curved blade, folded rim, midrib and paired secondary veins.
function blade(droop:number,twist:number){
  const g=new T.PlaneGeometry(1,1,24,32);
  const {position,uv}=g.attributes;
  const colors:number[]=[];
  for(let i=0;i<position.count;i++){
    const u=uv.getX(i)*2-1,t=1-uv.getY(i);
    const w=Math.sin(pi*t)**.61*(1.08-.23*t);
    const x=.5*u*w;
    const rib=Math.exp(-u*u*190);
    const side=Math.cos(37*(t-.16*Math.abs(u)**.78));
    const y=.26*Math.sin(pi*t)-droop*t*t+w*(.025*rib+.012*side-.147*u*u)+twist*t*x;
    position.setXYZ(i,x+.052*Math.sin(t*tau),y,t);
    const edge=Math.abs(u)**14;
    const v=.65+.39*t+.14*edge+.24*rib+.07*side;
    colors.push(v+.17*edge,v,v-.095*edge);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();return g;
}

function veins(){
  const canvas=document.createElement('canvas');
  canvas.width=384;canvas.height=512;
  const ctx=canvas.getContext('2d')!;
  ctx.fillStyle='#faf9ee';ctx.fillRect(0,0,384,512);
  ctx.lineCap='round';
  for(const shade of [true,false]){
    ctx.strokeStyle=shade?'#918676':'#fffed5';
    for(let i=0;i<7;i++){
      for(const sign of [-1,1]){
        const y=30+i*62+(sign===1?0:9)+(shade?3:0);
        ctx.lineWidth=shade?5:4;
        ctx.beginPath();ctx.moveTo(192,y);
        ctx.bezierCurveTo(192+sign*57,y+38,192+sign*115,y+28,192+sign*178,y+85);
        ctx.stroke();
      }
    }
    ctx.lineWidth=shade?11:8;
    ctx.beginPath();ctx.moveTo(shade?195:192,0);ctx.lineTo(shade?195:192,510);ctx.stroke();
  }
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return map;
}

export function blossomTrees(scene:T.Scene,lift:(x:number,z:number)=>number){
  const bark=woodFinish('#bd814e','bark');
  bark.vertexColors=true;
  const tendril=new T.MeshStandardMaterial({color:'#87a948',roughness:.66});
  const leafMap=veins();
  const canopy=new T.MeshStandardMaterial({map:leafMap,vertexColors:true,roughness:.44,
    side:T.DoubleSide,bumpMap:leafMap,bumpScale:.013});
  canopy.onBeforeCompile=shader=>{
    shader.uniforms.sunDirection={value:sunlight};
    shader.fragmentShader='uniform vec3 sunDirection;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
      float glow=max(0.,dot(-normal,mat3(viewMatrix)*sunDirection));
      outgoingLight+=diffuseColor.rgb*(.12+.64*glow+.19*rim)*vec3(1.,.94,.65);
      outgoingLight+=vec3(.62,.48,.24)*rim*smoothstep(-.24,.68,dot(normal,mat3(viewMatrix)*sunDirection));
      #include <opaque_fragment>`);
  };
  const blades=[blade(.43,.18),blade(.22,-.25),blade(.06,.12)];
  const leaves=blades.map(g=>new T.InstancedMesh(g,canopy,128));
  for(const mesh of leaves){mesh.count=0;scene.add(mesh);}
  const dummy=new T.Object3D();
  function leaf(tree:T.Group,x:number,y:number,z:number,a:number,tilt:number,l:number,w:number,tint:string,kind:number){
    const set=leaves[kind];
    if(tree.scale.x>3 && y>1.29){l*=1.37;w*=1.36;}
    dummy.position.set(x,y,z);dummy.rotation.set(tilt,a,0,'YXZ');
    dummy.scale.set(w,l,l);dummy.updateMatrix();
    set.setMatrixAt(set.count,new T.Matrix4().multiplyMatrices(tree.matrix,dummy.matrix));
    set.setColorAt(set.count++,new T.Color(tint));
  }
  // Amber seed pods with a scalloped glass shell and six bronze ribs.
  const bronze=new T.MeshStandardMaterial({color:0x9b5524,metalness:.32,roughness:.42});
  const glass=new T.MeshStandardMaterial({color:0xffaa23,emissive:0xff9415,emissiveIntensity:1.22,vertexColors:true});
  const profile=[[0,-.096],[.014,-.078],[.042,-.044],[.059,-.002],[.056,.023],[.04,.044],[.015,.056],[0,.059]];
  const shell=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),36);
  const tint=[];
  for(let i=0;i<shell.attributes.position.count;i++){
    const v=shell.attributes.position.getY(i);
    tint.push(1,.55+.45*Math.cos(v*24),.32);
  }
  shell.setAttribute('color',new T.Float32BufferAttribute(tint,3));
  const ribs=Array.from({length:6},(_,i)=>{
    const a=i*tau/6;
    const curve=new T.CatmullRomCurve3(profile.map(([r,y])=>new T.Vector3(r*Math.sin(a),y,r*Math.cos(a))));
    return new T.TubeGeometry(curve,16,.0036,5,false);
  });
  const frame=mergeGeometries([...ribs,new T.CylinderGeometry(.007,.007,.16,8).translate(0,.14,0),
    new T.CylinderGeometry(.011,.038,.025,12).translate(0,.058,0),
    new T.SphereGeometry(.009,10,6).translate(0,-.095,0)]);
  function lantern(root:T.Group,side:number){
    const lamp=new T.Group();
    lamp.name='seed-lantern';
    lamp.add(new T.Mesh(shell,glass),new T.Mesh(frame,bronze));
    lamp.position.set(side*.60,(side>0?.99:.81)-.21,.085);
    root.add(lamp);
  }
  function tree(x:number,z:number,size:number,rotation:number,lavender:boolean){
    const root=new T.Group();root.position.set(x,lift(x,z)-.035,z);
    root.rotation.y=rotation;root.scale.set(size,size*(x>0?1.12:1.05),size);root.updateMatrix();scene.add(root);
    const wood=[
      limb([[0,-.13,0,.255],[-.09,.23,.02,.164],[.052,.56,0,.139],[.025,.87,-.04,.106],[-.09,1.12,0,.087],[.04,1.42,0,.031]]),
      limb([[.018,.46,.015,.11],[-.24,.69,.062,.091],[-.44,.94,.04,.062],[-.37,1.14,.015,.049],[-.12,1.31,0,.027]]),
      limb([[.01,.62,0,.117],[.28,.84,.04,.093],[.46,.93,.09,.071],[.56,1.12,.08,.046],[.31,1.26,.03,.022]]),
      limb([[-.068,.16,.055,.077],[-.16,.38,.1,.057],[-.019,.62,.132,.041],[.09,.72,.122,.042],[.255,.82,.091,.012]])
    ];
    for(const side of [-1,1]){
      const y=side>0?.99:.81;
      const spiral:Knot[]=[[side*.36,y+.04,.05,.052],[side*.60,y,.085,.044]];
      for(let j=0;j<=16;j++){
        const a=j*.46,r=.238-.013*j;
        spiral.push([side*(.66+r*Math.sin(a)),y+.214-r*Math.cos(a),.085+.027*Math.sin(a),.043-.00175*j]);
      }
      wood.push(limb(spiral));
      if(size>1.6 && (z < -5 || side*x < 0))lantern(root,side);
      for(let j=0;j<5;j++){
        const [u,v,d]=spiral[j+3];
        leaf(root,u,v,d,side*(1.1+j*.25),-.04-j*.25,.225,.122,j%2?'#cee37b':'#99c970',2);
      }
    }
    for(let i=0;i<6;i++){
      const a=i*2.4,dx=Math.sin(a),dz=Math.cos(a);
      wood.push(limb([[0,.27,0,.096],[dx*.19,.088,dz*.19,.075],[dx*.32,.032,dz*.32,.043],[dx*.46,-.075,dz*.46,.014]]));
    }
    root.add(new T.Mesh(mergeGeometries(wood),bark));wood.forEach(g=>g.dispose());
    const vine:Knot[]=[[-.22,.01,.15,.017],[-.155,.24,.164,.016],[-.033,.5,.156,.015],[.15,.692,.137,.011],[.31,.845,.107,.005]];
    root.add(new T.Mesh(limb(vine),tendril));
    const line=new T.CatmullRomCurve3(vine.map(([x,y,z])=>new T.Vector3(x,y,z)));
    for(let i=0;i<15;i++){
      const p=line.getPointAt(.07+i*.061);
      leaf(root,p.x,p.y,p.z,i%2?1.42:-1.1,-.74,.082+(i%3)*.014,.054,i%2?'#a3ca61':'#c1dc72',2);
    }
    const shades=lavender?['#bea5dd','#a3d6a5','#e0b6df','#b9daa1','#9bceb1']:['#a5ce75','#80c4a0','#dbdf87','#a6d88d','#84cbb5'];
    for(let i=0;i<10;i++){
      const a=tau*i/10+.23;
      leaf(root,0,1.32,0,a,.035*Math.cos(i),.76+.108*Math.sin(i*4.2),.62,shades[i%5],0);
    }
    for(let i=0;i<8;i++){
      const a=tau*i/8-.11;
      leaf(root,0,1.4,0,a,-.19+.085*Math.cos(i),.68+.104*Math.sin(i*2),.54,shades[(i+3)%5],1);
    }
    for(let i=0;i<5;i++)leaf(root,0,1.44,0,tau*i/5,-.49,.48,.43,i%2?'#cfe48a':'#acdca4',2);
  }

  tree(4.14,-1.30,1.86,-.84,false);
  tree(2.34,-5.66,3.27,-.56,true);
  tree(-5.21,-5.43,1.04,-.1,false);
}

export function bellPetals(){
  const parts:T.BufferGeometry[]=[];
  for(let k=0;k<5;k++){
    const petal=new T.PlaneGeometry(1,1,10,14);
    const {position,uv}=petal.attributes;
    const colors:number[]=[];
    for(let i=0;i<position.count;i++){
      const u=uv.getX(i)*2-1,t=1-uv.getY(i);
      const angle=tau*k/5+u*(.68+.087*Math.sin(pi*t));
      const radius=.09+.65*t**.63+.23*t**4+.124*(1-u*u)*Math.sin(t*pi);
      const y=.5-t+.23*u*u*t**3-.042*(1-u*u)*t;
      position.setXYZ(i,Math.sin(angle)*radius,y,Math.cos(angle)*radius);
      const edge=.68+.32*(1-u*u);
      colors.push(edge,(.52+.47*t)*edge,.1+.6*t);
    }
    petal.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    petal.computeVertexNormals();parts.push(petal);
  }
  return mergeGeometries(parts);
}
