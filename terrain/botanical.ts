import {thinSurface} from './studio/transmission';
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {sunlight} from './daylight';

// Deform closed spheres into individual lobes. The original depth across the
// section gives a thickness estimate on both sides, including the curled lip.
function lobe(petal:number|null){
  const g=new T.SphereGeometry(1,36,28);
  const p=g.attributes.position, colors:number[]=[], tissue:number[]=[];
  for(let i=0;i<p.count;i++){
    const u=p.getX(i),v=p.getZ(i),t=(1+p.getY(i))*.5;
    const rim=1-Math.abs(v);
    const mid=Math.sin(t*Math.PI);
    if(petal!==null){
      const turn=petal*2*Math.PI/5;
      const a=turn+u*(.78+.17*t)+.095*t*t;
      const r=.105+.78*t**.69+.15*t**6+.11*mid+.096*v-.1*u*u*mid
        +.032*Math.cos(3*turn)*mid;
      const y=.5-t+.065*u*u*t-.044*Math.sin(2*turn)*t;
      p.setXYZ(i,Math.sin(a)*r,y,Math.cos(a)*r);
      const fold=.72+.28*Math.max(0,v)+.06*t;
      colors.push(fold,fold*(.48+.52*t),.12+.44*t);
    }else{
      const rib=mid*Math.exp(-u*u*82);
      // Cup the blade, then roll the margins back. Raised side veins
      // branch from the rib and fade before they reach the lip.
      const edge=Math.abs(u);
      const branch=(t-.19*edge-.11*edge*edge)*5.2;
      const veins=Math.pow(.5+.5*Math.cos(2*Math.PI*branch),5)*mid*(1-edge);
      const curl=.125*u*u-.072*u**6-.165*mid+.14*t*t+.038*rib+.012*veins;
      p.setXYZ(i,u*(.42+.17*t)+.04*mid,t,curl+.185*v+.068*u*t);
      const shade=.43+.71*t+.14*rib+.09*veins+.1*edge**4;
      colors.push(shade,shade+.06,.83*shade);
    }
    tissue.push(u,t,rim);
  }
  g.setAttribute('tissue',new T.Float32BufferAttribute(tissue,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  // The bell grows downwards, reversing the sphere's winding.
  if(petal!==null){
    const index=g.index!;
    for(let i=0;i<index.count;i+=3){
      const j=index.getX(i);
      index.setX(i,index.getX(i+1));
      index.setX(i+1,j);
    }
  }
  g.computeVertexNormals();
  return g;
}
export const pinna=()=>lobe(null);
export const blossom=()=>mergeGeometries(Array.from({length:5},(_,i)=>lobe(i)));

// Approximate thin-surface scattering in linear light. No alpha blending or
// screen-space refraction, so the overlapping lobes retain their silhouettes.
export function satin(petal:boolean){
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:petal?.54:.66});
  mat.customProgramCacheKey=()=>petal?'silk-petal':'silk-leaf';
  mat.onBeforeCompile=shader=>{
    shader.uniforms.botanicalSun={value:sunlight};
    shader.vertexShader='attribute vec3 tissue; varying vec3 tissueUV;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n tissueUV=tissue;');
    shader.fragmentShader='varying vec3 tissueUV; uniform vec3 botanicalSun;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        float across=abs(tissueUV.x), lengthwise=tissueUV.y;
        float thin=smoothstep(.05,.95,tissueUV.z);
        float phase=${petal?'across*6.+.28*sin(lengthwise*5.)':'(lengthwise-.19*across-.11*across*across)*5.2'};
        float detail=1.-smoothstep(.08,.48,fwidth(phase));
        float vein=1.-smoothstep(.01,.078+fwidth(phase),abs(fract(phase+.5)-.5));
        float rib=1.-smoothstep(.012,.065+fwidth(across),across);
        diffuseColor.rgb*=1.+detail*(.105*vein+.125*rib)*sin(3.14159*lengthwise);
      `).replace('#include <opaque_fragment>',`
        vec3 sunRay=normalize(mat3(viewMatrix)*botanicalSun);
        vec3 eyeRay=normalize(vViewPosition);
        float nl=dot(normal,sunRay);
        float edge=pow(1.-clamp(dot(normal,eyeRay),0.,1.),2.);
        float through=smoothstep(.02,1.,-nl)*(.27+.73*thin);
        float fuzz=edge*smoothstep(-.75,.75,nl);
        vec3 pigment=sqrt(max(diffuseColor.rgb,vec3(0.)));
        vec3 warmth=${petal?'vec3(1.,.70,.20)':'vec3(.86,1.,.46)'};
        outgoingLight+=pigment*warmth*(.07+.12*thin+.46*through+.28*fuzz);
        outgoingLight+=vec3(1.,.91,.66)*(.093*edge+.09*thin*max(0.,nl));
        #include <opaque_fragment>`);
  };
  return thinSurface(mat,'thin*(1.-.38*rib)',petal);
}
