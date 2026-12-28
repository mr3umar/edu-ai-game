import {addHouse} from "./treehouse";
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
      if(studio){
        float base=smoothstep(.56,1.,vMapUv.y);
        float edge=smoothstep(.39,.50,abs(vMapUv.x-.5));
        outgoingLight*=vec3(.93,.995,.97)*(1.-.39*base);
        outgoingLight+=diffuseColor.rgb*edge*vec3(.39,.30,.09)*(.36+glow);
      }
      #include <opaque_fragment>`);
  };
  const blades=[blade(.43,.18),blade(.22,-.25),blade(.06,.12)];
  const leaves=blades.map(g=>new T.InstancedMesh(g,canopy,256));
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

  // The library tree grows around the outside of the left wall. Keep its
  // lower fork outboard until the branch has cleared the coral eaves.
  function libraryTree(){
    const root=new T.Group();
    root.position.set(-7.56,lift(-7.56,-.85)-.05,-.85);
    root.rotation.y=.57;
    root.updateMatrix();
    scene.add(root);
    const wood=[
      limb([[0,-.25,0,.52],[-.15,.5,.05,.37],[.04,1.21,-.03,.31],[-.15,1.94,-.07,.275],[.08,2.65,-.15,.236],[.54,3.18,-.32,.20],[1.14,3.55,-.35,.17],[1.46,4.15,-.39,.117],[1.35,4.62,-.4,.04]]),
      limb([[-.03,.24,.21,.185],[.13,.8,.13,.154],[-.09,1.45,.217,.127],[-.21,1.99,.109,.096],[.16,2.69,.023,.082],[.5,3.06,-.21,.035]]),
      limb([[-.14,1.88,-.08,.214],[-.62,2.5,-.26,.186],[-.61,3.14,-.26,.145],[-.04,3.73,-.32,.113],[.08,4.18,-.15,.043]]),
      limb([[.12,2.64,-.19,.19],[.32,3.31,-.09,.156],[.23,3.7,.04,.128],[.69,4.23,-.09,.08],[1.08,4.46,-.33,.028]]),
      limb([[.91,3.43,-.42,.14],[1.58,3.61,-.78,.12],[2.22,3.81,-.83,.104],[2.71,4.19,-.86,.078],[2.6,4.42,-.8,.028]])
    ];
    for(let i=0;i<5;i++){
      const a=1.48*i,dx=Math.sin(a),dz=Math.cos(a);
      wood.push(limb([[0,.59,0,.18],[dx*.29,.23,dz*.29,.16],[dx*.53,.05,dz*.53,.113],[dx*.86,-.22,dz*.86,.022]]));
    }
    const curl:Knot[]=[[-.49,2.51,-.24,.128],[-.93,2.84,-.15,.108]];
    for(let j=0;j<22;j++){
      const a=j*.39,r=.48-.020*j;
      curl.push([-1.13-r*Math.sin(a),3.29-r*Math.cos(a),-.13+.08*Math.sin(a),.093-.0036*j]);
    }
    wood.push(limb(curl));
    root.add(new T.Mesh(mergeGeometries(wood),bark));
    wood.forEach(g=>g.dispose());
    const runner:Knot[]=[[-.24,.02,.33,.039],[.06,.49,.36,.031],[.22,.98,.18,.028],[-.16,1.57,.29,.024],[-.31,2.07,.18,.018],[-.56,2.49,-.06,.008]];
    root.add(new T.Mesh(limb(runner),tendril));
    const line=new T.CatmullRomCurve3(runner.map(([x,y,z])=>new T.Vector3(x,y,z)));
    for(let i=0;i<13;i++){
      const p=line.getPointAt(.06+i*.074);
      leaf(root,p.x,p.y,p.z,i%2?1.13:-1.03,-.68,.23,.14,i%2?'#b4d965':'#96c55f',2);
    }
    const colors=['#bda6d7','#94c987','#bfdb84','#94cdb1','#e4c2dd'];
    for(const [x,y,z,r] of [[.03,4.10,-.22,1.37],[1.28,4.46,-.41,1.86],[2.51,4.31,-.82,1.24]]){
      for(let j=0;j<9;j++){
        const a=tau*j/9+x*.41;
        const len=r*(1+.1*Math.sin(j*4.3));
        leaf(root,x,y,z,a,.028*Math.cos(j),len,len*.77,colors[j%5],0);
      }
      for(let j=0;j<7;j++)
        leaf(root,x,y+.07,z,tau*j/7+.38,-.23,r*.81,r*.64,colors[(j+2)%5],1);
    }
  }
  libraryTree();

  tree(4.14,-1.30,1.86,-.84,false);
  function greatTree(){
    const root=addHouse(scene);
    const wood=[
      limb([[.2,-.73,-.42,.67],[.03,.45,-.25,.44],[-.23,1.27,-.37,.29],[.28,2,-.48,.33],[-.22,4.57,-.38,.27]]),
      limb([[-1.34,-.65,.32,.58],[-1.46,.31,.47,.39],[-1.76,1.23,.35,.32],[-1.48,2.14,.4,.24],[-1.55,2.92,.2,.21],[-.97,3.67,.16,.16],[-.65,4.47,.03,.08]]),
      limb([[-1.58,.45,.55,.22],[-1.39,1.07,.63,.18],[-1.67,1.73,.44,.14],[-1.56,2.46,.27,.11],[-1.93,3.26,.22,.074],[-1.68,4.15,.04,.025]]),
      limb([[-.1,.29,-.07,.29],[-.53,.97,.11,.245],[-1.27,1.57,.22,.21],[-1.52,2.11,.36,.15]]),
      limb([[.73,-.86,-.69,.58],[1.12,.39,-.56,.38],[1.43,1.08,-.58,.28],[1.29,1.86,-.72,.27],[1.56,2.69,-.78,.235],[1.26,3.37,-.45,.19],[.57,3.99,-.17,.14],[.51,4.58,-.03,.08]]),
      limb([[.25,.15,-.2,.26],[.69,.99,-.23,.213],[1.31,1.61,-.55,.18],[1.53,2.6,-.69,.074]])
    ];
    for(const side of [-1,1]){
      const z=side===1?-.66:.28;
      wood.push(limb([[1.45*side,2.47,z,.18],[1.8*side,3.04,z,.155],[2.27*side,3.28,.19,.13],[2.58*side,3.52,.43,.089],[2.35*side,3.94,.52,.028]]),
        limb([[1.55*side,2.96,z,.143],[1.92*side,3.58,z-.19,.116],[1.79*side,4.3,z-.37,.047]]));
      for(let j=0;j<5;j++){
        const x=side<0?-1.39:1.1,a=j*1.28;
        wood.push(limb([[x,.48,z,.21],[x+.4*Math.sin(a),.03,z+.37*Math.cos(a),.18],[x+.78*Math.sin(a),-.27,z+.72*Math.cos(a),.12],[x+Math.sin(a),-.74,z+Math.cos(a),.03]]));
      }
      // A fork on each side cradles the upper layers of the crown.
      wood.push(limb([[1.49*side,2.63,z,.17],[1.35*side,3.21,.39,.142],
        [.92*side,3.74,.75,.115],[1.05*side,4.19,.67,.087],[1.57*side,4.62,.21,.039]]),
        limb([[1.82*side,3.1,z,.124],[2.02*side,3.58,.04,.093],[2.46*side,3.88,-.13,.061],[2.8*side,4.16,-.24,.023]]));
    }
    wood.push(limb([[-1.51,2.08,.51,.19],[-1.25,2.87,.84,.17],[-.77,3.35,.93,.138],
      [-.35,3.89,1.01,.105],[.22,4.2,1.19,.068],[.66,4.46,1.38,.026]]));
    root.add(new T.Mesh(mergeGeometries(wood),bark));
    wood.forEach(g=>g.dispose());
    // Thin light-catching runners climb along the fluted bark.
    const shoots:Knot[][]=[
      [[-1.28,-.02,.9,.052],[-1.43,.54,.77,.039],[-1.76,1.1,.72,.034],[-1.65,1.66,.67,.027],[-1.48,2.13,.69,.024],[-1.31,2.64,.97,.011]],
      [[1.09,.01,-.12,.052],[1.39,.64,-.28,.042],[1.54,1.19,-.31,.036],[1.33,1.8,-.42,.03],[1.55,2.54,-.5,.027],[1.37,3.17,.49,.009]]
    ];
    const vine=woodFinish('#c1a060','timber');
    for(const stem of shoots){
      root.add(new T.Mesh(limb(stem),vine));
      const curve=new T.CatmullRomCurve3(stem.map(([x,y,z])=>new T.Vector3(x,y,z)));
      for(let j=0;j<15;j++){
        const p=curve.getPointAt(.07+.062*j);
        leaf(root,p.x,p.y,p.z,j%2?1.29:-1.2,-.72,.245,.13,j%2?'#b8c963':'#9db954',2);
      }
    }
    // Mounds of velvet moss at the roots, shaded toward the ground.
    const moss=new T.MeshStandardMaterial({roughness:.95,vertexColors:true});
    const pads:T.BufferGeometry[]=[];
    for(let j=0;j<32;j++){
      const side=j<18?-1:1;
      const a=j*2.4,r=.24+.135*Math.cos(j*8.9);
      const x=side*(1.35+.69*Math.sin(a)),z=(side<0?.79:-.17)+.46*Math.cos(a);
      const g=new T.SphereGeometry(1,24,16),pos=g.attributes.position;
      const colors:number[]=[];
      for(let k=0;k<pos.count;k++){
        const y=pos.getY(k),f=.97+.037*Math.sin(k*731+j*23);
        const c=new T.Color(j%3?'#9ebc40':'#7ea142').multiplyScalar((.62+.34*y)*f**6);
        colors.push(c.r,c.g,c.b);
        pos.setXYZ(k,x+pos.getX(k)*r*1.25*f,lift(root.position.x+.882*x-.471*z,root.position.z+.471*x+.882*z)-root.position.y+.045+y*r*f,z+pos.getZ(k)*r*f);
      }
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));pads.push(g);
    }
    root.add(new T.Mesh(mergeGeometries(pads),moss));
    pads.forEach(g=>g.dispose());
    const amber=new T.MeshStandardMaterial({color:0xff932c,emissive:0xff6d12,emissiveIntensity:.59,vertexColors:true});
    amber.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        float core=pow(abs(dot(normal,normalize(vViewPosition))),3.);
        outgoingLight+=vec3(2.9,1.65,.53)*core;
        #include <opaque_fragment>`);
    };
    for(const [x,y,z,top] of [[-2.35,2.82,.27,3.39],[2.35,2.62,.27,3.39],[-.19,3.54,1.1,4.09]]){
      const lamp=new T.Group();
      lamp.name='seed-lantern';lamp.scale.setScalar(3.14);
      lamp.add(new T.Mesh(shell,amber),new T.Mesh(frame,bronze));
      lamp.position.set(x,y,z);root.add(lamp);
      // The upper end of the moving suspension wire sits inside the branch.
      lamp.scale.y=(top-y)/.22;
    }
    const palette=['#b6d773','#91c888','#67b591','#cce18a','#d3b2de','#bda1df','#edd0df'];
    // Keep the eaves high over the windows and sweep the outer leaves down.
    for(const [x,y,z,r] of [[-2.02,4.02,-.14,1.94],[1.99,4.09,-.27,2.03],[-.32,4.52,-.32,2.91],[.39,4.83,-.48,2.45]]){
      for(let j=0;j<10;j++){
        const a=tau*j/10+x*.33;
        const len=r*(1+.085*Math.sin(4.3*j));
        const front=Math.cos(a)>.5;
        const tint=front&&y<4.6&&(j%2||x<0&&j===0)?4+j%3:(j+2)%4;
        leaf(root,x,y,z,a,front?-.21:Math.cos(a)>.05?-.12:.065*Math.cos(j),len,len*.76,palette[tint],0);
      }
      for(let j=0;j<8;j++)leaf(root,x,y+.04,z,tau*j/8+.22,-.17,r*.89,r*.75,palette[j%4],1);
    }
  }
  greatTree();
  tree(-5.21,-5.43,1.04,-.1,false);
}

export function bellPetals(){
  const parts:T.BufferGeometry[]=[];
  for(let k=0;k<5;k++){
    const petal=new T.PlaneGeometry(1,1,18,22);
    const {position,uv}=petal.attributes;
    const colors:number[]=[];
    for(let i=0;i<position.count;i++){
      const u=uv.getX(i)*2-1,t=1-uv.getY(i);
      const angle=tau*k/5+u*(.68+.087*Math.sin(pi*t));
      const radius=.09+.65*t**.63+.23*t**4+.164*(1-u*u)*Math.sin(t*pi)-.045*Math.pow(Math.abs(u),6.);
      const y=.5-t+.23*u*u*t**3-.042*(1-u*u)*t;
      position.setXYZ(i,Math.sin(angle)*radius,y,Math.cos(angle)*radius);
      const edge=.81+.19*(1-u*u);
      colors.push(edge,(.52+.47*t)*edge,.1+.6*t);
    }
    petal.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    petal.computeVertexNormals();parts.push(petal);
  }
  return mergeGeometries(parts);
}
