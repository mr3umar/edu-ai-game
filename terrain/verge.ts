import {workshopBase} from './workshop';
import {aboveLanding,trailDistance} from './trail';
import {rootAt} from './grass-pile';
import {inLibrary} from './library';
import { nearBridge } from './bridge';
import * as T from 'three';

type Ground=(x:number,z:number)=>number;

// A folded, tapering ribbon with a sunlit rim and a deeper colour at its roots.
function blade(bend:number) {
  const positions:number[]=[], colors:number[]=[], triangles:number[]=[];
  const cross=[-1,-.89,-.12,0,.12,.89,1];
  for(let row=0;row<=14;row++){
    const t=1-(1-row/14)**1.55;
    const angle=t*bend;
    const width=.137*(.45+.55*Math.sin(Math.PI*t*.72))*Math.sqrt(1-t**7);
    cross.forEach((u,j)=>{
      const fold=width*(.25*u*u+.095*Math.cos(Math.PI*u*1.6));
      positions.push(width*u, Math.sin(angle)/bend+fold*Math.sin(angle),
        (1-Math.cos(angle))/bend-fold*Math.cos(angle));
      const rim=Math.abs(u)===1 || u===0;
      const light=(.26+1.05*Math.sqrt(t))*(rim?1.23:1);
      colors.push(light*(.72+t*.46),light,light*.86);
      if(row && j){
        const k=row*7+j;
        triangles.push(k-8,k-1,k,k-8,k,k-7);
      }
    });
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.setIndex(triangles);
  g.computeVertexNormals();
  return g;
}

export function addVerge(scene:T.Scene,lift:Ground,bank:Ground,path:(z:number)=>number,random:()=>number){
  const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.64});
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      outgoingLight+=diffuseColor.rgb*vec3(.25,.18,.02);
      #include <opaque_fragment>`);
  };
  const groups=[1.33,2.12,3.01].map(angle=>{
    const mesh=new T.InstancedMesh(blade(angle),material,1800);
    mesh.count=0;
    scene.add(mesh);
    return mesh;
  });
  const stem=new T.Object3D(), tint=new T.Color();
  function tuft(x:number,z:number,height:number){
    if(trailDistance(x,z)<.28||inLibrary(x,z)||nearBridge(x,z,.23)||bank(x,z)<.035 || Math.abs(x-path(z))<1.25) return;
    const clear=aboveLanding(x,z)||workshopBase(x,z)<.2+height*.4;
    if(!clear)rootAt(x,z,height*.67);
    const y=lift(x,z)-.028;
    const hue=.233+.069*random();
    const phase=random()*6.28;
    for(let i=0;i<14;i++){
      const group=groups[Math.floor(i/5)];
      if(group.count>=1800)continue;
      const a=i*2.4+phase;
      const size=height*(.68+random()*.45);
      stem.position.set(x+Math.sin(a)*size*.1,y,z+Math.cos(a)*size*.1);
      stem.scale.set(size*(.53+random()*.52),size,size);
      stem.rotation.set(random()*.29,a,random()*.27-.135,'YXZ');
      stem.updateMatrix();
      tint.setHSL(hue+random()*.024,.61+random()*.2,.28+random()*.116);
      if(clear)continue;
      group.setMatrixAt(group.count,stem.matrix);
      group.setColorAt(group.count++,tint);
    }
  }
  for(const [z,side,size] of [[2.32,-1,.9],[1.93,-1,.6],[1.15,1,.53],[-.31,-1,.46],[-1.5,1,.32],[-3.6,-1,.71],[-4.7,1,.38],[2.13,1,.38]]){
    tuft(path(z)+side*1.42,z,size);
  }
  for(let i=0;i<140;i++){
    const z=random()*11-6;
    const x=i%3===0?path(z)+(random()<.5?-1:1)*(1.35+random()*.32):random()*11-5;
    const size=.15+random()**2*.55;
    if(Math.abs(x-path(z))<1.88 && z>-.9)continue;
    tuft(x,z,size);
    tuft(x+.18,z+.12,size*.6);
    tuft(x-.23,z-.08,size*.52);
  }
}

// Add short, outward-facing fibres to the actual displaced moss surface.
export function mossNap(scene:T.Scene,patches:T.InstancedMesh,random:()=>number,density=16500){
  const g=new T.BufferGeometry();
  const vertices:number[]=[],colors:number[]=[],normals:number[]=[];
  const pos=patches.geometry.attributes.position;
  const idx=patches.geometry.index!;
  const m=new T.Matrix4(),c=new T.Color(),a=new T.Vector3(),b=a.clone(),d=a.clone(),v=a.clone(),side=a.clone();
  const normalMatrix=new T.Matrix3(),n=new T.Vector3();
  for(let i=0;i<patches.count;i++){
    patches.getMatrixAt(i,m);
    patches.getColorAt(i,c);
    normalMatrix.getNormalMatrix(m);
    const radius=m.getMaxScaleOnAxis();
    for(let k=0;k<radius*radius*density;k++){
      const tri=3*Math.floor(random()*(idx.count/3));
      a.fromBufferAttribute(pos,idx.getX(tri));
      b.fromBufferAttribute(pos,idx.getX(tri+1));
      d.fromBufferAttribute(pos,idx.getX(tri+2));
      const t=Math.sqrt(random()),u=random();
      v.copy(a).multiplyScalar(1-t).addScaledVector(b,t*(1-u)).addScaledVector(d,t*u);
      if(v.y<.03)continue;
      // Short curved-looking tufts follow the mound even on shallow slopes.
      n.copy(v).applyNormalMatrix(normalMatrix);
      const root=v.clone().applyMatrix4(m);
      const h=Math.min(radius*.09,.019)*(.48+.61*random());
      side.set(random()-.5,random()-.5,random()-.5).cross(n).normalize().multiplyScalar(h*.22);
      a.copy(root).add(side);
      b.copy(root).sub(side);
      d.copy(root).addScaledVector(n,h);
      d.x+=h*.32*Math.sin(root.z*27+root.x*19);
      vertices.push(...a.toArray(),...b.toArray(),...d.toArray());
      for(const light of [.74,.74,1.06+random()*.17]){
        colors.push(c.r*light,c.g*light,c.b*light);
        normals.push(n.x,n.y,n.z);
      }
    }
  }
  g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const pile=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1});
  pile.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      normal*=faceDirection;`);
  };
  const mesh=new T.Mesh(g,pile);
  mesh.userData.fibres=true;
  scene.add(mesh);
}
