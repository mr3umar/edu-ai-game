import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {velvet} from './velvet';
import {blossom,pinna,satin} from './botanical';
import {rootAt} from './grass-pile';
import {mossNap} from './verge';

const V=T.Vector3;
type Ground=(x:number,z:number)=>number;

// A small permanent study on the inside of the bend. Work in metres so the
// camera can travel through the planting from any of the other viewpoints.
export function plantBend(scene:T.Scene,ground:Ground,path:(z:number)=>number,stone:T.Texture,random:()=>number){
  const stems:T.BufferGeometry[]=[];
  const green=velvet({color:'#88a63b'});
  function stem(points:T.Vector3[],radius:number){
    const line=new T.CatmullRomCurve3(points);
    stems.push(new T.TubeGeometry(line,42,radius,10,false));
    return line;
  }
  function batch(shape:T.BufferGeometry,mat:T.Material,capacity:number){
    const mesh=new T.InstancedMesh(shape,mat,capacity);
    mesh.count=0;
    scene.add(mesh);
    const m=new T.Matrix4();
    return {mesh,put(p:T.Vector3,size:T.Vector3,tint:string,q=new T.Quaternion()){
      mesh.setMatrixAt(mesh.count,m.compose(p,q,size));
      mesh.setColorAt(mesh.count++,new T.Color(tint));
    }};
  }
  // Rolled margins and a raised, pale midrib along the plump leaflets.
  const leaflets=batch(pinna(),satin(false),128);
  const base=new V(-2.37,ground(-2.37,.02)-.026,.02);
  rootAt(base.x,base.z,.37);
  const up=new V(0,1,0);
  function fern(dx:number,dz:number,height:number,tint:string){
    const at=(r:number,h:number)=>base.clone().add(new V(dx*r,height*h,dz*r));
    const curve=stem([base,at(.14,.5),at(.48,.91),at(.79,1),at(.97,.88),at(1,.72),at(.94,.67),at(.91,.74)],.009);
    const width=new V(-dz,0,dx).normalize();
    for(let i=0;i<13;i++){
      const f=i/12, t=.13+.695*f;
      const along=curve.getTangentAt(t);
      const normal=width.clone().cross(along).normalize();
      for(const sign of [-1,1]){
        const axis=width.clone().multiplyScalar(sign).addScaledVector(along,.39+.7*f)
          .addScaledVector(up,-.54+.15*f).normalize();
        const across=axis.clone().cross(normal).normalize();
        const q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(across,axis,across.clone().cross(axis)));
        q.multiply(new T.Quaternion().setFromAxisAngle(up,.16*Math.sin(2*i+dx*7)*sign));
        const scale=(.82+.24*Math.sin(f*3.6))*(1-.59*f**3);
        leaflets.put(curve.getPointAt(t+.007*sign),new V(.068,.182,.171).multiplyScalar(scale),tint,q);
      }
    }
  }
  fern(.52,-.24,.44,'#78aa69');
  fern(-.14,-.42,.39,'#568947');
  fern(.51,.32,.285,'#b0c94e');
  fern(-.19,.25,.235,'#82aa42');

  // Flared bells on individual arches. Each has a rolled calyx and pollen.
  const bells=batch(blossom(),satin(true),3);
  const beads=batch(new T.SphereGeometry(1,22,14),velvet(),16);
  const foot=new V(-2.55,ground(-2.55,-.16)-.03,-.16);
  rootAt(foot.x,foot.z,.23);
  for(const [dx,dz,h,s] of [[-.15,.12,.59,.87],[.267,-.06,.75,.91],[.035,.155,.68,1.05]]){
    const at=(r:number,y:number)=>foot.clone().add(new V(dx*r,h*y,dz*r));
    const tip=at(1,1);
    stem([foot,at(.05,.45),at(.26,.91),at(.55,1.075),at(.84,1.08),tip],.011*s);
    const q=new T.Quaternion().setFromEuler(new T.Euler(-.13,dx*6,dx*1.42));
    const local=(x:number,y:number,z:number)=>new V(x,y,z).multiplyScalar(s).applyQuaternion(q).add(tip);
    beads.put(tip,new V(.034,.026,.034).multiplyScalar(s),'#799727',q);
    bells.put(local(0,-.091,0),new V(.094,.172,.094).multiplyScalar(s),'#ffcd28',q);
    for(let i=0;i<3;i++)beads.put(local(.02*Math.cos(i*2.1),-.155,.02*Math.sin(i*2.1)),new V(.011,.024,.011),'#f39b12',q);
  }
  scene.add(new T.Mesh(mergeGeometries(stems),green));
  stems.forEach(g=>g.dispose());

  // Overlapping sandstone and moss caps. The lower stones sit in the water.
  const rock=new T.SphereGeometry(1,32,20);
  const p=rock.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const r=1+.064*Math.sin(4*x+z)*Math.cos(3*y-2*z)+.026*Math.cos(7*z+3*x);
    p.setXYZ(i,r*x,r*y,r*z);
  }
  rock.computeVertexNormals();
  const rocks=batch(rock,new T.MeshStandardMaterial({roughness:.86,map:stone,bumpMap:stone,bumpScale:.009}),48);
  const moss=batch(rock,new T.MeshStandardMaterial({roughness:1,map:stone,bumpMap:stone,bumpScale:.003}),28);
  for(let i=0;i<13;i++){
    const z=-1.14+i*.164,x=-1.89+.29*z+.065*Math.sin(i*2.4);
    const r=.108+.115*random(), y=ground(x,z);
    rootAt(x,z,r*1.9);
    rocks.put(new V(x,y-.024,z),new V(r*1.15,r*.83,r),['#d7b59c','#eee0bf','#c6a995'][i%3]);
    if(i%3!==1)moss.put(new V(x-.066,y+r*.48,z-.015),new V(r*.99,r*.61,r*.92),i%2?'#88a331':'#9baa36');
    for(let k=0;k<2;k++){
      const px=x+.14+random()*.22,pz=z+.11*random(),radius=.046+random()*.109;
      rocks.put(new V(px,ground(px,pz),pz),new V(radius,radius*.75,radius),'#e1c8b3');
    }
  }
  for(let i=0;i<16;i++){
    if(i%4===2 || i%4===3)continue;
    const z=-.93+.105*i,x=path(z)+1.35+.18*random(),r=.059+random()*.064;
    moss.put(new V(x,ground(x,z)-.024,z),new V(r,r*.56,r*.99),i%2?'#839e32':'#9caf3c');
    rootAt(x,z,r*1.5);
  }
  // One instanced draw for tiny rounded pads between the longer fibres.
  const buds=batch(new T.SphereGeometry(1,7,5),velvet({roughness:.97}),3600);
  const pose=new T.Matrix4(), point=new V();
  for(let i=0;i<moss.mesh.count;i++){
    moss.mesh.getMatrixAt(i,pose);
    const radius=pose.getMaxScaleOnAxis();
    for(let j=0;j<200;j++){
      const angle=2.39996*j+i, y=(j+.5)/200, span=Math.sqrt(1-y*y);
      const x=span*Math.cos(angle),z=span*Math.sin(angle);
      const r=1+.064*Math.sin(4*x+z)*Math.cos(3*y-2*z)+.026*Math.cos(7*z+3*x);
      point.set(x,y,z).multiplyScalar(r-.012).applyMatrix4(pose);
      const size=radius*(.042+.035*random());
      buds.put(point,new V(size,size*.86,size),['#899f35','#8da436','#839432'][j%3]);
    }
  }
  buds.mesh.userData.fibres=true;
  mossNap(scene,moss.mesh,random,105000);

  // A fine pile over the existing turf. Shade neighbouring strands together
  // and keep the tips short enough to make soft clumps at this distance.
  const xyz:number[]=[],rgb:number[]=[],normals:number[]=[];
  for(let i=0;i<38000;i++){
    const z=-.95+random()*1.86,x=path(z)+1.215+random()*.72;
    const y=ground(x,z);
    if(y<.16)continue;
    const wave=Math.sin(x*26-z*12)*Math.cos(z*22+x*12);
    const height=.025+.009*wave+.018*random(),angle=random()*Math.PI;
    const u=.0028*Math.cos(angle),v=.0028*Math.sin(angle);
    const bend=.01*Math.sin(x*14+z*18)+.005*random();
    xyz.push(x-u,y-.011,z-v,x+u,y-.011,z+v,x+bend,y+height,z-.006);
    const shade=.83+.11*wave+.1*random();
    for(const gain of [.58,.58,1.15]){
      const c=shade*gain;
      rgb.push(.226*c,.344*c,.034*c);
      normals.push(-bend*12,.98,.075);
    }
  }
  const fleece=new T.BufferGeometry();
  for(const [key,values] of Object.entries({position:xyz,color:rgb,normal:normals}))
    fleece.setAttribute(key,new T.Float32BufferAttribute(values,3));
  const pile=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1});
  pile.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      normal*=faceDirection;`).replace('#include <opaque_fragment>',`
      float fringe=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      outgoingLight+=sqrt(diffuseColor.rgb)*vec3(.22,.20,.11)*fringe*fringe;
      #include <opaque_fragment>`);
  };
  const fibres=new T.Mesh(fleece,pile);
  fibres.userData.fibres=true;
  scene.add(fibres);
}
