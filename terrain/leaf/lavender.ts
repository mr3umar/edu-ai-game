import * as T from 'three';
import packed from './mesh';
import {leafSurface} from './surface';

export function lavenderLeaf(){
  const bytes=Uint8Array.from(atob(packed),ch=>ch.charCodeAt(0));
  const [count,triangles]=new Uint16Array(bytes.buffer,0,2);
  const values=new Int16Array(bytes.buffer,4,count*6);
  const positions=[],uv=[],thickness=[];
  for(let i=0;i<count;i++){
    const j=i*6;
    positions.push(values[j]/30000,values[j+1]/30000,values[j+2]/30000);
    uv.push(.5+values[j+3]/60000,values[j+4]/30000);
    thickness.push(Math.abs(values[j+5])/30000);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setAttribute('sectionDepth',new T.Float32BufferAttribute(thickness,1));
  g.setIndex(new T.BufferAttribute(new Uint16Array(bytes.buffer,4+count*12,triangles*3),1));
  g.computeVertexNormals();
  const leaf=new T.Mesh(g,leafSurface());
  leaf.name='Lavender leaf';
  leaf.position.set(-.27,5.39,.48);
  leaf.rotation.set(.146,.35,.123,'YXZ');
  leaf.scale.set(2.58,2.95,3.07);
  return leaf;
}
