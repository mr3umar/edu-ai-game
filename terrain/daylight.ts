import {cedarSheet} from './wood-grain';
import * as T from 'three';

export const originalSun=new T.Vector3(.87,1.06,.14).normalize();
// Art-directed 8:30 AM. Keep the azimuth and lower the sun to 34 degrees.
// Studio's Cycles lamp in studio/bake.py uses the same world direction.
export const studioSun=new T.Vector3(.996,.6745,-.09).normalize();
// Keep this reference stable for foliage, water and sky uniforms.
export const sunlight=originalSun.clone();

// A radiance panorama for the material lighting. The visible sky stays procedural.
export function covePanorama(sun:T.Vector3){
  const width=256,height=128, pixels=new Float32Array(width*height*4);
  const v=new T.Vector3();
  const horizon=new T.Color(.51,.64,.81),zenith=new T.Color(.24,.42,.8);
  const floor=new T.Color(.29,.155,.084),leaf=new T.Color(.15,.21,.067);
  const color=new T.Color(),warm=new T.Color(1,.87,.63);
  for(let y=0;y<height;y++){
    const elevation=((y+.5)/height-.5)*Math.PI;
    for(let x=0;x<width;x++){
      const a=((x+.5)/width-.5)*2*Math.PI;
      v.set(Math.cos(a)*Math.cos(elevation),Math.sin(elevation),Math.sin(a)*Math.cos(elevation));
      if(v.y>0)color.copy(horizon).lerp(zenith,v.y);
      else color.copy(floor).lerp(leaf,.5+.5*Math.cos(3*a));
      const alignment=Math.max(0,v.dot(sun));
      color.add(warm.setRGB(1,.87,.63).multiplyScalar(4.2*alignment**19+32*alignment**310));
      // Bright sandstone reflecting into the front of the figure.
      color.add(warm.setRGB(1,.87,.63).multiplyScalar(.51*Math.max(0,v.z*.84-v.y*.54)**5));
      pixels.set([color.r,color.g,color.b,1],4*(y*width+x));
    }
  }
  const panorama=new T.DataTexture(pixels,width,height,T.RGBAFormat,T.FloatType);
  panorama.mapping=T.EquirectangularReflectionMapping;
  panorama.needsUpdate=true;
  return panorama;
}

export function coveLight(scene:T.Scene,sun:T.Vector3){
  scene.environment=covePanorama(sun);
  scene.environmentIntensity=.61;
  const fill=new T.DirectionalLight('#ffeddf',.94);
  fill.position.set(-3,2,4);
  scene.add(fill);
  return fill;
}

// Low-amplitude, seamless relief, sampled in material space, independent of camera angle.
type Finish='stone'|'cloth'|'hair'|'wood';
const cache=new Map<Finish,T.DataTexture>();
export function relief(finish:Finish){
  const existing=cache.get(finish);
  if(existing)return existing;
  const n=256;
  let seed=731;
  const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
  const heights=new Float32Array(n*n);
  for(let size=4;size<=n;size*=2){
    const field=Float32Array.from({length:size*size},()=>random()-.5);
    const sample=(x:number,y:number)=>field[(y%size)*size+x%size];
    for(let i=0;i<heights.length;i++){
      const u=(i%n)*size/n,v=Math.floor(i/n)*size/n;
      const x=Math.floor(u),y=Math.floor(v);
      const a=sample(x,y)*(1-u+x)+sample(x+1,y)*(u-x);
      const b=sample(x,y+1)*(1-u+x)+sample(x+1,y+1)*(u-x);
      heights[i]+=(a*(1-v+y)+b*(v-y))*Math.pow(16/size,.72);
    }
  }
  const pixels=new Uint8Array(n*n*4);
  const at=(x:number,y:number)=>heights[((y+n)%n)*n+(x+n)%n];
  const normal=new T.Vector3();
  for(let i=0;i<n*n;i++){
    const x=i%n,y=Math.floor(i/n),a=x*Math.PI/128,b=y*Math.PI/128;
    const jitter=at(x,y)*.24;
    let dx=at(x+1,y)-at(x-1,y),dy=at(x,y+1)-at(x,y-1);
    if(finish==='cloth'){dx+=.36*Math.sin(39*a+Math.cos(39*b));dy+=.36*Math.sin(39*b+Math.cos(39*a));}
    if(finish==='wood'){dx+=.23*Math.sin(37*a+jitter*6+Math.sin(3*b));dy*=.22;}
    if(finish==='hair'){dx+=.55*Math.sin(22*a+3*Math.sin(2*b)+jitter);dy*=.48;}
    normal.set(-dx,-dy,1).normalize();
    pixels.set([127.5*(normal.x+1),127.5*(normal.y+1),127.5*(normal.z+1),255],4*i);
  }
  const map=new T.DataTexture(pixels,n,n);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.generateMipmaps=true;
  map.minFilter=T.LinearMipMapLinearFilter;
  map.magFilter=T.LinearFilter;
  map.anisotropy=4;map.needsUpdate=true;
  cache.set(finish,map);
  return map;
}

// The top coat has a smoother reflection than the grain beneath it.
// Limb UVs wrap around each branch and follow its length through bends.
export function woodFinish(color:string,kind:'timber'|'bark'){
  const bark=kind==='bark';
  const grain=relief('wood');
  const material=new T.MeshPhysicalMaterial({
    color,side:T.DoubleSide,metalness:0,ior:1.5,
    roughness:bark?.58:.43,envMapIntensity:bark?1.18:1.35,
    clearcoat:bark?.14:.33,clearcoatRoughness:bark?.48:.34,
    normalMap:grain,normalScale:new T.Vector2(bark?.39:.22,.18),
    clearcoatNormalMap:grain,clearcoatNormalScale:new T.Vector2(.095,.05)
  });
  material.userData.satin=!bark;
  material.userData.studioHeight=bark?'.014*fibres.g+.012*ring':'.006*fibres.g+.004*ring';
  material.customProgramCacheKey=()=> 'cove-wood-'+kind;
  material.onBeforeCompile=shader=>{
    const coord=bark?'vec3(uv,0.)':'position';
    shader.vertexShader='varying vec3 fibrePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      fibrePoint=${coord};`);
    shader.uniforms.timberMap={value:cedarSheet()};
    const fibre=bark?`
      vec2 cut=vec2(q.x*2.,q.y*.93+.04*sin(q.x*6.283185));`:`
      float radius=length(q.xy-vec2(0.,.96));
      float growth=mix(q.y+.19*q.z,radius+.26*q.z,smoothstep(1.21,1.38,radius));
      vec2 cut=vec2(growth*.86,q.x*.38+.19*q.z);`;
    shader.fragmentShader='uniform sampler2D timberMap; varying vec3 fibrePoint;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        vec3 q=fibrePoint;
        ${fibre}
        vec3 fibres=texture2D(timberMap,cut).rgb;
        float ring=texture2D(timberMap,cut*vec2(.38,.63)+.32).g;
        diffuseColor.rgb*=fibres*1.095*(.29+.78*ring);
      `)
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor+=.51*(.91-fibres.g);
        if(studio){
          float pore=clamp(.915-fibres.g,-.08,.19);
          roughnessFactor+=.045+.73*pore;
          diffuseColor.rgb*=1.-vec3(.42,.64,.8)*pore;
        }
      `);
  };
  return material;
}
