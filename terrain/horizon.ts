import * as T from 'three';

// Distant scenery only. The shore and navigation stay inside the cove.
export function horizon(scene:T.Scene){
  let seed=320;
  function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
  const stone=new T.SphereGeometry(1,28,20);
  const p=stone.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const a=Math.atan2(x,z);
    const ridge=1+.09*Math.cos(6*a+y*.7)+.055*Math.sin(11*a-y*1.1)-.37*y;
    p.setXYZ(i,x*ridge+.15*y,Math.sign(y)*Math.pow(Math.abs(y),.91),z*ridge);
  }
  stone.computeVertexNormals();
  const basalt=new T.InstancedMesh(stone,new T.MeshStandardMaterial({roughness:.91}),160);
  const crown=new T.InstancedMesh(new T.SphereGeometry(1,10,8),new T.MeshStandardMaterial({roughness:.96}),1900);
  basalt.count=crown.count=0;
  const node=new T.Object3D();
  function place(set:T.InstancedMesh,x:number,y:number,z:number,w:number,h:number,d:number,c:T.Color){
    node.position.set(x,y,z);node.scale.set(w,h,d);
    node.rotation.set(0,rnd()*6.28,.24*rnd()-.12);node.updateMatrix();
    set.setMatrixAt(set.count,node.matrix);
    set.setColorAt(set.count++,c);
  }
  for(const [cx,cz,scale] of [[-8,-31,.92],[-.65,-37,.48],[13,-35,1.12],[20,-27,.71],[-22,-27,.84],[32,-7,1.06],[28,14,.75],[-27,10,1.15],[2,34,.98]]){
    for(let i=0;i<15;i++){
      const t=i/14,a=t*6.28*2.4;
      const x=cx+Math.cos(a)*t*scale*5.2,z=cz+Math.sin(a)*t*scale*3.3;
      const w=scale*(.83+rnd()*.72)*(1.35-.6*t);
      const h=scale*(.6+3.65*(1-t)**1.25)*(.66+rnd()*.36);
      place(basalt,x,-.22,z,w,h+.2,w*.87,new T.Color().setHSL(.068+rnd()*.04,.28,.53+rnd()*.13));
      for(let j=0;j<12;j++){
        const angle=j*2.4,spread=Math.sqrt(rnd())*.77;
        const size=(.23+rnd()*.21)*w;
        place(crown,x+w*spread*Math.cos(angle),h*(1-.64*spread*spread),z+w*.86*spread*Math.sin(angle),
          size,size*(.42+rnd()*.40),size*.92,new T.Color().setHSL(.227+rnd()*.139,.39+rnd()*.25,.22+rnd()*.18));
      }
    }
  }
  // Low, foliage-covered shelves break up the bases of the taller cliffs.
  const shelves=new T.InstancedMesh(stone,crown.material,180);
  shelves.count=0;
  for(let i=0;i<basalt.count;i++){
    const m=new T.Matrix4();
    basalt.getMatrixAt(i,m);
    const origin=new T.Vector3().setFromMatrixPosition(m);
    const size=new T.Vector3().setFromMatrixScale(m);
    place(shelves,origin.x,-.18,origin.z,size.x*1.65,.24+size.y*.33,size.z*1.44,
      new T.Color().setHSL(.265+rnd()*.07,.47,.27+rnd()*.09));
  }
  scene.add(basalt,crown,shelves);
}
