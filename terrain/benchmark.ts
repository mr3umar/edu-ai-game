import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {velvet} from './velvet';
import {blossom,pinna,satin} from './botanical';
import {nearBridge} from './bridge';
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
    stems.push(new T.TubeGeometry(line,72,radius,18,false));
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
      const f=i/12, t=.125+.69*f+.006*Math.sin(i*1.85);
      const along=curve.getTangentAt(t);
      const normal=width.clone().cross(along).normalize();
      for(const sign of [-1,1]){
        const axis=width.clone().multiplyScalar(sign).addScaledVector(along,.39+.7*f)
          .addScaledVector(up,-.54+.15*f).normalize();
        const across=axis.clone().cross(normal).normalize();
        const q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(across,axis,across.clone().cross(axis)));
        q.multiply(new T.Quaternion().setFromAxisAngle(up,.16*Math.sin(2*i+dx*7)*sign));
        const scale=(.8+.28*Math.sin(f*3.6))*(1-.59*f**3)*(1+.078*Math.sin(2.3*i+sign+dx));
        leaflets.put(curve.getPointAt(t+.007*sign),new V(.077,.188,.177).multiplyScalar(scale),tint,q);
      }
    }
  }
  fern(.53,-.24,.46,'#6f9f62');
  fern(-.14,-.42,.39,'#568947');
  fern(.56,.31,.31,'#a4c647');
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
  // Little cups grow in uneven groups between the bells and the edging.
  const petals=batch(new T.SphereGeometry(1,14,10),velvet({roughness:.63}),96);
  const gold=batch(new T.SphereGeometry(1,16,10),velvet(),16);
  for(const [z0,offset,count] of [[-.415,1.42,4],[-.205,1.31,3],[.27,1.32,3],[.7,1.38,5]]){
    for(let j=0;j<count;j++){
      const z=z0+.063*(j-count*.5),x=path(z)+offset+.048*Math.sin(4*j+z0);
      const root=new V(x,ground(x,z)-.016,z);
      const scale=.74+.22*Math.cos(9*z+j*2.4);
      const top=root.clone().add(new V(-.025,.12+.084*scale,.028*Math.sin(j)));
      stem([root,root.clone().lerp(top,.53).add(new V(.013,0,0)),top],.0032);
      const tilt=new T.Quaternion().setFromEuler(new T.Euler(.35+.3*Math.cos(j*4),0,.24+.3*Math.sin(j)));
      gold.put(top,new V(.016,.013,.016).multiplyScalar(scale),'#ffae35',tilt);
      for(let k=0;k<6;k++){
        const a=k*Math.PI/3+j;
        const q=tilt.clone().multiply(new T.Quaternion().setFromAxisAngle(up,a));
        const center=new V(0,.006,.024).multiplyScalar(scale).applyQuaternion(q).add(top);
        q.multiply(new T.Quaternion().setFromAxisAngle(new V(1,0,0),-.31-.13*Math.sin(5*a)));
        petals.put(center,new V(.014,.009,.023).multiplyScalar(scale),k%2?'#fff7d8':'#ffeac7',q);
      }
    }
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
    if(nearBridge(x,z,r*.65))continue;
    moss.put(new V(x,ground(x,z)-.024,z),new V(r,r*.56,r*.99),i%2?'#839e32':'#9caf3c');
    rootAt(x,z,r*1.5);
  }
  for(const [z,offset,r] of [[-.42,1.58,.138],[-.32,1.43,.105],[.17,1.39,.126],[.55,1.47,.164],[.73,1.52,.11]]){
    const x=path(z)+offset;
    moss.put(new V(x,ground(x,z)+.007,z),new V(r,r*.78,r*.91),r>.13?'#88a139':'#a8b949');
    rootAt(x,z,r*1.36);
  }
  // One instanced draw for tiny rounded pads between the longer fibres.
  const buds=batch(new T.SphereGeometry(1,7,5),velvet({roughness:.97}),28*160);
  const pose=new T.Matrix4(), point=new V();
  for(let i=0;i<moss.mesh.count;i++){
    moss.mesh.getMatrixAt(i,pose);
    const radius=pose.getMaxScaleOnAxis();
    for(let j=0;j<160;j++){
      const angle=2.39996*j+i, y=(j+.5)/160, span=Math.sqrt(1-y*y);
      const x=span*Math.cos(angle),z=span*Math.sin(angle);
      const r=1+.064*Math.sin(4*x+z)*Math.cos(3*y-2*z)+.026*Math.cos(7*z+3*x);
      point.set(x,y,z).multiplyScalar(r-.012).applyMatrix4(pose);
      const size=radius*(.042+.035*random());
      buds.put(point,new V(size,size*.86,size),['#899f35','#8da436','#839432'][j%3]);
    }
  }
  buds.mesh.userData.fibres=true;
  mossNap(scene,moss.mesh,random,138000);

  // A fine pile over the existing turf. Shade neighbouring strands together
  // and keep the tips short enough to make soft clumps at this distance.
  // Bend a single tapered ribbon, then instance it in soft swirls.
  const fleece=new T.PlaneGeometry(1,1,1,4);
  const blade=fleece.attributes.position;
  const colors=new T.BufferAttribute(new Float32Array(blade.count*3),3);
  for(let i=0;i<blade.count;i++){
    const t=blade.getY(i)+.5;
    blade.setXYZ(i,blade.getX(i)*(1-.97*t*t),t-.17*t**3,.44*t*t);
    fleece.attributes.normal.setXYZ(i,0,.97,.24);
    colors.setXYZ(i,.33+.92*t,.47+.69*t,.38+.46*t);
  }
  fleece.setAttribute('color',colors);
  const pile=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1});
  pile.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      normal*=faceDirection;`).replace('#include <opaque_fragment>',`
      float fringe=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      outgoingLight+=sqrt(diffuseColor.rgb)*vec3(.22,.20,.11)*fringe*fringe;
      #include <opaque_fragment>`);
  };
  const fibres=new T.InstancedMesh(fleece,pile,32000);
  fibres.count=0;
  const tuft=new T.Object3D(),tint=new T.Color();
  for(let i=0;i<fibres.instanceMatrix.count;i++){
    const z=-.92+random()*1.83,x=path(z)+1.225+random()*.675;
    const y=ground(x,z);
    // Feather the patch around the angled plank and the first post.
    if(y<.16||nearBridge(x,z,.025+.065*random()))continue;
    const wave=Math.sin(x*26-z*12)*Math.cos(z*22+x*12);
    const height=.061+.021*wave+.029*random();
    tuft.position.set(x,y-.014,z);
    tuft.rotation.y=1.4*Math.sin(x*12+z*15)+3.1*random();
    tuft.scale.set(.004+.004*random(),height,height*(.64+.55*random()));
    tuft.updateMatrix();
    fibres.setMatrixAt(fibres.count,tuft.matrix);
    tint.setHSL(.214+.016*wave+.015*random(),.61,.193+.061*random()+.032*wave);
    fibres.setColorAt(fibres.count++,tint);
  }
  fibres.userData.fibres=true;
  scene.add(fibres);
}
