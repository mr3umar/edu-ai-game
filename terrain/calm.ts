import {gust,addPollinators,type SunField} from './pollinators';
import {shadeFronds} from './studio/surfaces';
import * as T from 'three';
import {leafGeometry,texturedLeaf} from './garden';

// Keep the moving details in the depth-tested foreground pass. The large
// forest, its shadows and its reflection can stay cached between camera moves.
export function addBreeze(scene:T.Scene,land:T.Scene,lift:(x:number,z:number)=>number,flowers:T.Vector3[],sun:SunField){
  const pollinate=addPollinators(scene,flowers,sun);
  const leaf=leafGeometry();
  const colors=[];
  for(let i=0;i<leaf.attributes.position.count;i++){
    const t=leaf.attributes.uv.getY(i);
    colors.push(.32+.84*t,.42+.68*t,.3+.35*t);
  }
  leaf.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const leaves=new T.InstancedMesh(leaf,new T.MeshBasicMaterial({
    side:T.DoubleSide,map:texturedLeaf(),vertexColors:true
  }),30);
  shadeFronds(leaves.material);
  const dummy=new T.Object3D();
  const fans=[[-5.42,2.53,.77],[-1.64,2.13,.72],[-2.03,.35,.43],[1.78,-2.92,.48],[2.17,-1.53,.41]];
  const roots=fans.map(([x,z])=>new T.Vector3(x,lift(x,z)-.02,z));
  for(let i=0;i<30;i++)leaves.setColorAt(i,new T.Color(['#98c666','#73ae64','#c2d757'][i%3]));
  scene.add(leaves);

  // Cup each petal around its midrib so it catches the light as it turns.
  const petal=new T.PlaneGeometry(1,1,8,10);
  const pos=petal.attributes.position;
  const shades=[];
  for(let i=0;i<pos.count;i++){
    const t=pos.getY(i)+.5,u=pos.getX(i)*2;
    const w=Math.sin(Math.PI*t)**.56;
    pos.setXYZ(i,.37*u*w,.13*u*u*w+.16*t*t,t-.5);
    shades.push(1,.42+.48*t,.56+.4*t);
  }
  const petals=new T.InstancedMesh(petal,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),8);
  petal.setAttribute('color',new T.Float32BufferAttribute(shades,3));
  petals.frustumCulled=false;
  scene.add(petals);
  const rings=Array.from({length:3},()=>new T.Vector3());
  const landings=[[-.87,-.54],[.46,-1.86],[-.18,.43],[-4.83,-.05],[-3.62,-1.43],[2.81,-3.54],[1.96,-4.92],[-4.48,-2.74]];
  const levels=landings.map(([x,z],i)=>i<3?-.103:lift(x,z)+.045);

  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=96;
  const ctx=canvas.getContext('2d')!;
  const halo=ctx.createRadialGradient(48,48,0,48,48,48);
  halo.addColorStop(0,'#fff5c9');halo.addColorStop(.22,'#ffcd65af');
  halo.addColorStop(.5,'#ff982447');halo.addColorStop(1,'#ff9b3200');
  ctx.fillStyle=halo;ctx.fillRect(0,0,96,96);
  const glow=new T.SpriteMaterial({map:new T.CanvasTexture(canvas),blending:T.AdditiveBlending,depthWrite:false});
  land.updateMatrixWorld(true);
  const lamps:T.Object3D[]=[];
  land.traverse(obj=>{if(obj.name==='seed-lantern')lamps.push(obj);});
  const pendulums=lamps.map(lamp=>{
    const light=new T.Sprite(glow);
    const pivot=new T.Group();
    pivot.position.copy(lamp.localToWorld(new T.Vector3(0,.22,0)));
    scene.add(pivot);
    pivot.attach(lamp);
    light.scale.setScalar(lamp.scale.x*.49);
    light.position.copy(lamp.position);
    pivot.add(light);
    return pivot;
  });

  function update(time:number){
    pollinate(time);
    for(const pivot of pendulums){
      const {x,z}=pivot.position;
      pivot.rotation.z=.101*gust(time-.45,x,z)+.029*Math.sin(3.2*time+x);
      pivot.rotation.x=.047*gust(time-.84,x,z);
    }
    glow.opacity=.53+.055*Math.sin(time*.93);
    for(let i=0;i<leaves.count;i++){
      const j=Math.floor(i/6),k=i%6;
      const size=fans[j][2]*(.74+.22*Math.sin(i*4));
      const wind=.107*gust(time-.055*k,roots[j].x,roots[j].z)+.016*Math.cos(time*1.77+i);
      dummy.position.copy(roots[j]);
      dummy.rotation.set(.28+.13*k+wind,i*2.4,.12+wind,'YXZ');
      dummy.scale.set(size*.51,size,size);
      dummy.updateMatrix();
      leaves.setMatrixAt(i,dummy.matrix);
    }
    leaves.instanceMatrix.needsUpdate=true;
    for(let i=0;i<petals.count;i++){
      const [x,z]=landings[i];
      const period=16+i*.87;
      const age=(time+9+i*5.32)%period;
      const fall=Math.max(0,1-age/10);
      const float=Math.max(0,age-10);
      const wave=Math.sin(age*1.54+i*2.1);
      dummy.position.set(x+fall*(.41*wave-.48+.23*gust(time,x,z))+float*.025,levels[i]+fall*(3.1+.12*wave),z+.38*fall*Math.cos(age*1.12)+float*.039);
      dummy.rotation.set(fall*.86*wave,age*.48+i,fall*.61*Math.sin(age*2+i));
      dummy.scale.setScalar((.087+.015*(i%3))*T.MathUtils.smoothstep(age,0,1.8)*T.MathUtils.smoothstep(period-age,0,2.8));
      dummy.updateMatrix();petals.setMatrixAt(i,dummy.matrix);
      if(i<3)rings[i].set(x,z,age-10);
    }
    petals.instanceMatrix.needsUpdate=true;
  }
  update(0);
  return {update,rings};
}
