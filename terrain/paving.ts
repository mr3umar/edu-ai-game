import {stairTrail} from './trail';
import {sandstone} from './studio/surfaces';
import {relief} from './daylight';
import { nearBridge } from './bridge';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

type Height = (x: number, z: number) => number;
type Sample = (z: number) => number;

function clip(items: T.Vector2[], normal: T.Vector2, boundary: number) {
  const output: T.Vector2[] = [];
  for (let i=0;i<items.length;i++){
    const a=items[i], b=items[(i+1)%items.length];
    const first=a.dot(normal)-boundary, second=b.dot(normal)-boundary;
    if(first<=0) output.push(a);
    if((first<0)!==(second<0)) output.push(a.clone().lerp(b,first/(first-second)));
  }
  return output;
}

export function addPaving(scene:T.Scene,lift:Height,bank:Height,path:Sample,texture:T.Texture,far=false){
  const lane=far?.81:1.14;
  const lo=far?1.32:-6.57,hi=far?6.45:6.6;
  const rows=far?11:27;
  // Rotate the paving coordinates a quarter turn for the far bank.
  const centerAt=far?(x:number)=>-stairTrail(x):path;
  const sites:T.Vector2[]=[];
  let state=349;
  const rnd=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;};
  const tone=['#eac09f','#e7aa91','#ffbd9f','#f0caa3','#dfb194','#e9baa4','#ffd7af'];
  const pieces=tone.map(()=>[] as T.BufferGeometry[]);
  for(let i=0;i<rows;i++){
    const count=(far?2:3)+(i%4===1?0:1);
    for(let j=0;j<count;j++) sites.push(new T.Vector2(
      -lane+(j+.5)*lane*2/count+(rnd()-.5)*.28,
      lo+(i+.5)*(hi-lo)/rows+(rnd()-.5)*.37+(j%2)*.13,
    ));
  }
  let tileNumber=0;
  for(const center of sites){
    const centerX=centerAt(center.y)+center.x;
    if((far?bank(center.y,-centerX):bank(centerX,center.y))<.38) continue;
    let corners=[new T.Vector2(-lane,lo),new T.Vector2(lane,lo),new T.Vector2(lane,hi),new T.Vector2(-lane,hi)];
    for(const other of sites){
      if(other===center) continue;
      const normal=other.clone().sub(center);
      corners=clip(corners,normal,normal.dot(center.clone().lerp(other,.5)));
      if(corners.length<3) break;
    }
    if(corners.length<3) continue;
    const points=corners.map(vertex=>{
      const at=center.clone().lerp(vertex,.818);
      return new T.Vector2(centerAt(at.y)+at.x-centerX,-(at.y-center.y));
    });
    const profile=new T.Shape();
    const inset=.39+rnd()*.09;
    for(let i=0;i<points.length;i++){
      const prev=points[(i+points.length-1)%points.length], vertex=points[i], next=points[(i+1)%points.length];
      const start=vertex.clone().lerp(prev,inset), end=vertex.clone().lerp(next,inset);
      if(i===0)profile.moveTo(start.x,start.y);
      else profile.lineTo(start.x,start.y);
      profile.quadraticCurveTo(vertex.x,vertex.y,end.x,end.y);
    }
    profile.closePath();
    const shape=new T.ExtrudeGeometry(profile,{depth:.016+rnd()*.006,bevelEnabled:true,
      bevelSize:.031,bevelThickness:.019,bevelSegments:5,curveSegments:5});
    shape.rotateX(-Math.PI*.5);
    const positions=shape.getAttribute('position');
    const uv=shape.getAttribute('uv');
    const stamp=new Float32Array(positions.count*2);
    const engraved=tileNumber++%9===4;
    const angle=Math.sin(center.y*8)*.9;
    const width=Math.min(...corners.map((v,i)=>{
      const edge=corners[(i+1)%corners.length].clone().sub(v);
      return Math.abs(edge.cross(center.clone().sub(v)))/Math.max(.0001,edge.length());
    }));
    for(let i=0;i<positions.count;i++){
      const dx=positions.getX(i), dz=positions.getZ(i);
      const u=centerX+dx,v=center.y+dz;
      const x=far?v:u,z=far?-u:v;
      positions.setXYZ(i,x,positions.getY(i)+lift(x,z)-.025,z);
      uv.setXY(i,x*.82,z*.82);
      if(engraved && width>.104){
        stamp[2*i]=(Math.cos(angle)*dx-Math.sin(angle)*dz)/width;
        stamp[2*i+1]=(Math.sin(angle)*dx+Math.cos(angle)*dz)/width;
      }else stamp[2*i]=2;
    }
    shape.setAttribute('stamp',new T.BufferAttribute(stamp,2));
    shape.computeVertexNormals();
    shape.clearGroups();
    pieces[Math.floor(rnd()*tone.length)].push(shape);
  }
  for(const [index, group] of pieces.entries()){
    if(!group.length) continue;
    const geometry=mergeGeometries(group);
    const stone=new T.Mesh(geometry,new T.MeshStandardMaterial({
      color:tone[index],map:texture,normalMap:relief('stone'),normalScale:new T.Vector2(.67,.67),roughness:.71,
    }));
    stone.material.userData.studioHeight='.006*mineralHeight';
    stone.material.onBeforeCompile=shader=>{
      shader.vertexShader='attribute vec2 stamp; varying vec2 leaf;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n leaf=stamp;');
      shader.fragmentShader='varying vec2 leaf;\n'+shader.fragmentShader
        .replace('#include <map_fragment>',`
          #include <map_fragment>
          float mineralHeight=0.;
          if(studio){
            ${sandstone}
            mineralHeight=mineral.g-.84+.32*(flour-.84)+.05*seam;
            diffuseColor.rgb*=vec3(1.04,1.015,.965);
          }`)
        .replace('#include <roughnessmap_fragment>',`
          #include <roughnessmap_fragment>
          if(studio)roughnessFactor=clamp(.565-1.18*mineralHeight,.395,.76);`)
        .replace('#include <opaque_fragment>',`
        if(studio){
          float bevel=1.-smoothstep(.5,.992,worldN.y);
          outgoingLight*=1.-.21*bevel;
          outgoingLight+=vec3(.10,.066,.034)*bevel*max(0.,dot(worldN,vec3(.82,.4,.35)));
        }
        if(abs(leaf.x)<.78){
          vec2 q=leaf;
          q.y+=.085*sin(q.x*5.);
          float stem=abs(q.y)+max(abs(q.x)-.62,0.);
          for(int i=0;i<4;i++){
            float signY=i%2==0?1.:-1.;
            vec2 petal=vec2(q.x+.48-.23*float(i),q.y*signY);
            float h=clamp((petal.x+petal.y)*1.83,0.,1.);
            float rim=abs(abs(petal.x-petal.y)-.119*sin(3.14159*h));
            stem=min(stem,rim+max(0.,abs(petal.x+petal.y-.273)-.273));
          }
          outgoingLight*=1.-.35*(1.-smoothstep(.009,.044,stem));
        }
        #include <opaque_fragment>`);
    };
    scene.add(stone);
    group.forEach(piece=>piece.dispose());
  }
}

export function addKerb(scene:T.Scene,lift:Height,bank:Height,path:Sample,far=false){
  const material=new T.MeshStandardMaterial({color:'#e7b395',roughness:.94});
  material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 curb;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n curb=position;');
    shader.fragmentShader='varying vec3 curb;\n'+shader.fragmentShader.replace('#include <opaque_fragment>', `
      float joint=abs(fract(curb.z*2.35+.12*sin(curb.x*5.))-.5);
      float speckle=fract(sin(dot(floor(curb.xz*400.),vec2(12.9,78.2)))*43758.54);
      outgoingLight*=(.90+.16*speckle)*(.62+.38*smoothstep(.0,.026,joint));
      #include <opaque_fragment>`);
  };
  for(const side of [-1,1]){
    let points:T.Vector3[]=[];
    const flush=()=>{
      if(points.length>2){
        const curve=new T.CatmullRomCurve3(points);
        scene.add(new T.Mesh(new T.TubeGeometry(curve,Math.max(12,points.length*3),.048,16,false),material));
      }
      points=[];
    };
    for(let i=0;i<64;i++){
      const s=far?1.32+i*5.13/63:-6.42+i*.201;
      const offset=side*((far?.828:1.158)+.012*Math.sin(s*4.3));
      const x=far?s:path(s)+offset,z=far?stairTrail(s)+offset:s;
      if((far&&side<0&&x<2.88)||(!far&&side<0&&z> -2.85&&z<-.57)){flush();continue;}
      if(nearBridge(x,z,.09)||bank(x,z)<.25){flush();continue;}
      points.push(new T.Vector3(x,lift(x,z)+.012,z));
    }
    flush();
  }
}
