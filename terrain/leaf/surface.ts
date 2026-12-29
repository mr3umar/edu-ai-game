import {thinSurface} from '../studio/transmission';
import * as T from 'three';
import {sunlight} from '../daylight';

// Draw the branching network in unrolled leaf coordinates. A dark, recessed
// channel surrounds each raised vein, tapering towards the outer margin.
function veins(size:number){
  const page=document.createElement('canvas');
  page.width=page.height=size;
  const ctx=page.getContext('2d')!;
  ctx.scale(size,size);
  ctx.fillStyle='#808080';
  ctx.fillRect(0,0,1,1);
  ctx.lineCap='round';
  function line(path:Path2D,width:number,body:string){
    for(const [scale,color] of [[2.5,'#656565'],[1.52,'#484848'],[1,body]] as const){
      ctx.lineWidth=width*scale;
      ctx.strokeStyle=color;
      ctx.stroke(path);
    }
  }
  for(const side of [-1,1]){
    const x=(r:number)=>.5+side*r;
    for(let i=0;i<6;i++){
      const t=.066+.135*i+(side>0?.027:0);
      const reach=.44-.055*Math.cos(i*1.73)-.11*(i/5)**4;
      const branch=new Path2D();
      branch.moveTo(.5,t);
      branch.bezierCurveTo(x(.13),t+.085,x(reach*.74),t+.049,x(reach),t+.167);
      const fork=new Path2D();
      fork.moveTo(x(.158),t+.064);
      fork.bezierCurveTo(x(.22),t+.145,x(.29),t+.17,x(reach*.91),t+.188);
      line(fork,.0027,'#999999');
      line(branch,.0076-.00055*i,'#bcbcbc');
    }
  }
  const rib=new Path2D();
  rib.moveTo(.5,0);rib.lineTo(.5,1);
  line(rib,.016,'#efefef');
  return ctx.getImageData(0,0,size,size).data;
}

function surfaceMaps(){
  const n=768, network=veins(n);
  const color=new Uint8Array(n*n*4),normal=color.slice(),grain=color.slice();
  const field=new Float32Array(n*n);
  let seed=581;
  const noise=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296-.5;
  const smooth=T.MathUtils.smoothstep;
  for(let i=0;i<n*n;i++){
    const u=2*(i%n)/(n-1)-1,t=Math.floor(i/n)/(n-1);
    const edge=Math.abs(u);
    const fade=smooth(t+.155*edge**3+.045*Math.sin(6*u+t*3),.665,1.045);
    const edgeGlow=smooth(edge,.84,1);
    const rib=(network[4*i]-128)/127;
    const fibers=Math.sin(182*u+5*Math.sin(21*t+u*9))+Math.cos(310*u+17*t);
    const tooth=noise();
    const pattern=tooth*.045+.009*fibers+.018*Math.sin(40*t+8*u);
    const value=.87+.11*smooth(t,0,.3)+.056*edgeGlow+.54*rib+pattern;
    const tint=[179+65*fade,129+102*fade,216-65*fade];
    for(let j=0;j<3;j++)color[4*i+j]=Math.min(255,tint[j]*value);
    color[4*i+3]=255;
    field[i]=rib+.037*tooth+.013*fibers;
    grain.set([0,165-43*rib+22*tooth,0,255],i*4);
  }
  const v=new T.Vector3();
  for(let i=0;i<n*n;i++){
    const x=i%n;
    const dx=field[x?i-1:i]-field[x<n-1?i+1:i];
    const dy=field[i>=n?i-n:i]-field[i<n*(n-1)?i+n:i];
    v.set(dx,dy,1.14).normalize();
    normal.set([127.5*(1+v.x),127.5*(1+v.y),127.5*(1+v.z),255],4*i);
  }
  function map(data:Uint8Array){
    const texture=new T.DataTexture(data,n,n);
    texture.generateMipmaps=true;
    texture.minFilter=T.LinearMipmapLinearFilter;
    texture.magFilter=T.LinearFilter;
    texture.anisotropy=4;
    texture.needsUpdate=true;
    return texture;
  }
  const albedo=map(color);
  albedo.colorSpace=T.SRGBColorSpace;
  return {map:albedo,normalMap:map(normal),roughnessMap:map(grain)};
}

export function leafSurface(){
  const mat=new T.MeshStandardMaterial({...surfaceMaps(),roughness:1,normalScale:new T.Vector2(.63,.63)});
  mat.onBeforeCompile=shader=>{
    shader.uniforms.leafSun={value:sunlight};
    shader.vertexShader='attribute float sectionDepth; varying float thickness;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\n thickness=sectionDepth;');
    shader.fragmentShader='uniform vec3 leafSun; varying float thickness;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      float thin=1.-smoothstep(.05,.95,thickness);
      float incidence=dot(normal,mat3(viewMatrix)*leafSun);
      float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
      vec3 scatter=sqrt(max(diffuseColor.rgb,vec3(0.)))*vec3(1.,.93,.71);
      outgoingLight+=scatter*(.055+.19*edge+.12*thin+max(0.,-incidence)*(.19+.36*thin));
      #include <opaque_fragment>`);
  };
  return thinSurface(mat,'thin');
}
