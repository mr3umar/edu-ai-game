import * as T from 'three';
import {poolLevel} from './pool-optics';

type Range = {
  name:string;
  // Pixel rows measured from the top of the source painting.
  top:number;
  beach:number;
  bearing:number;
  span:number;
  distance:number;
  height:number;
};

const north:Range={name:'North',top:85,beach:595,bearing:.093,span:.432,distance:100,height:11.2};
const ranges:Range[]=[
  {name:'Twin falls',top:12,beach:372,bearing:1.29,span:.48,distance:118,height:15.8},
  {name:'Palm cay',top:415,beach:602,bearing:3.08,span:.54,distance:105,height:8.4},
  {name:'West arch',top:632,beach:946,bearing:-1.52,span:.52,distance:122,height:16.3},
  {name:'Northwest ridge',top:976,beach:1207,bearing:-.294,span:.635,distance:148,height:15.5}
];

// Anchor the curved strips in world space. The far ridge overlaps the north
// shore, giving the pair parallax without rotating either one with the camera.
function rangeMesh(range:Range,material:T.MeshBasicMaterial,rows:number){
  const strip=new T.PlaneGeometry(1,1,48,1);
  const {position,uv}=strip.attributes;
  const {distance,span,bearing,height,beach,top}=range;
  for(let i=0;i<position.count;i++){
    const angle=bearing+(uv.getX(i)-.5)*span;
    const t=uv.getY(i);
    uv.setY(i,1-(beach-t*(beach-top))/rows);
    position.setXYZ(i,distance*Math.sin(angle),poolLevel+t*height,-distance*Math.cos(angle));
  }
  const mesh=new T.Mesh(strip,material);
  mesh.name=range.name;
  return mesh;
}

async function paint(scene:T.Scene,url:string,layout:Range[]){
  const map=await new T.TextureLoader().loadAsync(url);
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=4;
  const material=new T.MeshBasicMaterial({map,alphaTest:.46,fog:false});
  material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 airPath;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      airPath=vec2(position.y-(${poolLevel.toFixed(3)}),distance(position,cameraPosition));`);
    shader.fragmentShader=seaHorizon+'\nvarying vec2 airPath;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      float coast=1.-smoothstep(0.,1.45,airPath.x);
      float haze=smoothstep(95.,155.,airPath.y);
      outgoingLight=mix(outgoingLight,vec3(.39,.68,.89),.052+.135*haze+.058*coast);
      // Fade the cropped bottom into the same water seen beyond the ocean mesh.
      float y=airPath.x+(${poolLevel.toFixed(3)})-cameraPosition.y;
      vec3 ray=vec3(sqrt(max(.001,airPath.y*airPath.y-y*y)),y,0.);
      vec3 water=distantSea(ray,vec3(.58,.84,.98));
      float u=vMapUv.x;
      float shore=.17+.075*sin(31.*u)+.052*sin(79.*u)+.024*sin(193.*u);
      float aa=max(.09,fwidth(airPath.x));
      float beach=smoothstep(shore-aa,shore+.32+aa,airPath.x);
      outgoingLight=mix(water,outgoingLight,beach);
      #include <opaque_fragment>`);
  };
  for(const range of layout)scene.add(rangeMesh(range,material,map.image.height));
}

export async function horizon(scene:T.Scene){
  const results=await Promise.allSettled([
    import('./sky/north-island.png?inline').then(asset=>paint(scene,asset.default,[north])),
    import('./sky/archipelago.png?inline').then(asset=>paint(scene,asset.default,ranges))
  ]);
  for(const result of results){
    if(result.status==='rejected')console.warn('Island artwork unavailable',result.reason);
  }
}

// The finite water mesh fades into this same angular band on the sky.
// A horizontal ray defines sea level regardless of camera height or yaw.
export const seaHorizon=`
vec3 distantSea(vec3 ray,vec3 skyColor){
  float slope=ray.y/max(.001,length(ray.xz));
  float mist=exp(-abs(slope)*49.);
  vec3 sea=mix(vec3(.044,.263,.53),vec3(.17,.445,.705),mist);
  vec3 sky=mix(skyColor,vec3(.55,.78,.94),mist*.54);
  return mix(sea,sky,smoothstep(-.004,.005,slope));
}`;
