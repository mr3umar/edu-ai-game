/// <reference types="vite/client" />
import {studio,bouncedLight} from './studio/look';
import {surfaceRelief} from './studio/relief';
import {transmitSun} from './studio/transmission';
import {softenShadows} from './shadows';
import * as T from 'three';


// One-bounce light volume. Static surfaces occupy a grid with 16 cm cells.
// Trace once during construction so camera motion and the walker can reuse it.
const width=112,height=28,cell=.16;
const index=(x:number,y:number,z:number)=>x+width*(y+height*z);
const inside=(x:number,y:number,z:number)=>x>=0&&y>=0&&z>=0&&x<width&&y<height&&z<width;

export function bakeCove(scene:T.Scene,sun:T.Vector3,grass:T.Mesh,ground:T.Mesh){
  const count=width*width*height;
  const surface=new Uint32Array(count), result=new Uint8Array(count*4);
  scene.updateMatrixWorld(true);
  const v=new T.Vector3(),m=new T.Matrix4(),color=new T.Color();
  scene.traverse(mesh=>{
    if(!(mesh instanceof T.Mesh)||mesh===grass||!mesh.material.isMeshStandardMaterial)return;
    const pos=mesh.geometry.attributes.position;
    const instances=mesh instanceof T.InstancedMesh?mesh.count:1;
    for(let j=0;j<instances;j++){
      color.copy(mesh.material.color);
      if(mesh instanceof T.InstancedMesh){
        mesh.getMatrixAt(j,m); m.premultiply(mesh.matrixWorld);
        if(mesh.instanceColor)mesh.getColorAt(j,color);
      }else m.copy(mesh.matrixWorld);
      const rgb=color.getHex(T.LinearSRGBColorSpace);
      for(let k=0;k<pos.count;k+=instances>300?5:1){
        v.fromBufferAttribute(pos,k).applyMatrix4(m);
        const x=Math.floor(v.x/cell+width/2),z=Math.floor(v.z/cell+width/2),y=Math.floor(v.y/cell+5);
        if(inside(x,y,z))surface[index(x,y,z)]=mesh===ground?(v.y<0?0x0c5553:0x355409):rgb;
      }
    }
  });
  function trace(x:number,y:number,z:number,d:T.Vector3,steps:number){
    for(let s=1;s<=steps;s++){
      const i=Math.round(x+s*d.x),j=Math.round(y+s*d.y),k=Math.round(z+s*d.z);
      if(!inside(i,j,k))break;
      const id=index(i,j,k);
      if(surface[id])return id;
    }
    return -1;
  }
  const energy=new Float32Array(count);
  for(let i=0;i<count;i++){
    if(surface[i])energy[i]=trace(i%width,Math.floor(i/width)%height,Math.floor(i/(width*height)),sun,24)<0?1:.19;
  }
  const rays=Array.from({length:40},(_,i)=>{
    const y=(i+.5)/20-1,r=Math.sqrt(1-y*y);
    return new T.Vector3(r*Math.cos(2.4*i),y,r*Math.sin(2.4*i));
  });
  for(let z=0;z<width;z++)for(let x=0;x<width;x++)for(let y=0;y<height;y++){
    let r=0,g=0,b=0,sky=0;
    const id=index(x,y,z);
    for(const ray of rays){
      const hit=trace(x,y,z,ray,14);
      if(hit<0){if(ray.y>0)sky++;continue;}
      const light=energy[hit],c=surface[hit];
      r+=light*(c>>16);g+=light*((c>>8)&255);b+=light*(c&255);
    }
    result[4*id]=Math.min(255,r/14);
    result[4*id+1]=Math.min(255,g/14);
    result[4*id+2]=Math.min(255,b/14);
    result[4*id+3]=Math.round(255*sky/20);
  }
  return texture(result);
}
function texture(result:Uint8Array){
  const volume=new T.Data3DTexture(result,width,height,width);
  volume.minFilter=volume.magFilter=T.LinearFilter;
  volume.needsUpdate=true;
  return volume;
}

export function illuminate(scene:T.Scene,volume:T.Data3DTexture,atlas:T.Texture|null){
  const seen=new Set<T.Material>();
  scene.traverse(mesh=>{
    if(!(mesh instanceof T.Mesh)||!mesh.material.isMeshStandardMaterial||seen.has(mesh.material))return;
    const material:T.MeshStandardMaterial=mesh.material;
    seen.add(material);
    const compile=material.onBeforeCompile, key=material.customProgramCacheKey();
    const thinness:string|undefined=material.userData.thinness;
    const reliefHeight:string|undefined=material.userData.studioHeight;
    const petal=!!material.userData.petal;
    const satin=!!material.userData.satin;
    material.customProgramCacheKey=()=>[key,'cove',thinness,reliefHeight,petal,satin].join('|');
    material.onBeforeCompile=(shader,renderer)=>{
      compile.call(material,shader,renderer);
      shader.fragmentShader=softenShadows(shader.fragmentShader);
      if(reliefHeight)shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',surfaceRelief(reliefHeight));
      if(thinness)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',transmitSun(thinness,petal));
      if(satin)shader.fragmentShader=shader.fragmentShader.replace('#include <lights_physical_fragment>',`
        if(studio){
          // Broad satin reflection across the grain, duller in open pores.
          roughnessFactor=clamp(.42+1.28*(roughnessFactor-.485),.34,.68);
        }
        #include <lights_physical_fragment>
        if(studio)material.specularColor*=vec3(1.34,1.22,1.08);`);
      shader.uniforms.coveVolume={value:volume};
      shader.uniforms.studio=studio;
      shader.uniforms.studioAtlas={value:atlas};
      shader.vertexShader='varying vec3 probePosition;\n'+shader.vertexShader.replace('#include <project_vertex>',`
        #include <project_vertex>
        probePosition=cameraPosition+mvPosition.xyz*mat3(viewMatrix);`);
      shader.fragmentShader=bouncedLight+'varying vec3 probePosition; uniform highp sampler3D coveVolume;\n'+shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        vec3 worldN=inverseTransformDirection(normal,viewMatrix);
        vec3 coord=((probePosition+worldN*.19)/${cell}+vec3(${width/2}.,5.,${width/2}.))/vec3(${width}.,${height}.,${width}.);
        vec4 lightField=texture(coveVolume,coord);
        reflectedLight.indirectDiffuse*=.41+.59*lightField.a;
        if(studio){
          vec4 bounced=studioBounce(probePosition,worldN,${material.userData.explorer ? "true" : "false"});
          // Warm reflected light beneath eaves, cooler sky on upward faces.
          float under=1.-smoothstep(-.65,.7,worldN.y);
          vec3 bounceTint=mix(vec3(.9,.94,1.),vec3(1.035,1.015,.995),under);
          vec3 spill=bounced.rgb*bounceTint+lightField.rgb*(.055+.055*under);
          reflectedLight.indirectDiffuse+=diffuseColor.rgb*spill*.85;
          reflectedLight.indirectDiffuse*=mix(vec3(.39,.42,.49),vec3(1.),bounced.a);
          reflectedLight.indirectSpecular*=.54+.46*bounced.a;
        }else reflectedLight.indirectDiffuse+=diffuseColor.rgb*lightField.rgb*.26;
        reflectedLight.indirectSpecular*=.55+.45*lightField.a;`);
    };
  });
}

export async function readBake(){
  if(typeof DecompressionStream==='undefined')return;
  try{
    const {default:baked}=await import('./indirect.gz?url&inline');
    const response=await fetch(baked);
    const stream=response.body!.pipeThrough(new DecompressionStream('gzip'));
    const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
    if(bytes.length===width*width*height*4)return texture(bytes);
  }catch{
    // The unbaked development build computes the volume on first load.
  }
}
