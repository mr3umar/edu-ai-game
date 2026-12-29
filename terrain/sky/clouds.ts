import * as T from 'three';
import {sunlight} from '../daylight';

export const cloudUniforms={
  cloudMap:{value:null as T.Texture|null},
  skySun:{value:sunlight},
  skyTime:{value:0},
};

export async function loadClouds(){
  const {default:url}=await import('./cumulus.png?inline');
  const map=await new T.TextureLoader().loadAsync(url);
  map.flipY=false;
  map.generateMipmaps=false;
  map.minFilter=T.LinearFilter;
  map.wrapS=T.RepeatWrapping;
  cloudUniforms.cloudMap.value=map;
}

// RG hold premultiplied lighting from opposite sides. B is cloud opacity.
// Sample in world space so the sky stays fixed during camera rotation.
export const cloudSky=`
uniform sampler2D cloudMap;
uniform vec3 skySun;
uniform float skyTime;
vec3 cloudLayer(vec3 sky,vec2 uv,float side,float strength){
  vec3 field=textureLod(cloudMap,uv,0.).rgb;
  float light=mix(field.r,field.g,side);
  vec3 shadow=vec3(.48,.65,.86);
  vec3 lit=mix(shadow,vec3(1.14,1.10,1.045),min(1.,1.21*light/max(.001,field.b)));
  return mix(sky,lit,field.b*strength);
}
vec3 islandSky(vec3 r){
  float elevation=asin(clamp(r.y,-1.,1.));
  float u=.5+atan(r.x,-r.z)*.159154943;
  float v=max(elevation,0.)*1.273239545;
  vec3 sky=mix(vec3(.65,.886,.998),vec3(.092,.456,.961),smoothstep(-.06,.32,elevation));
  sky=mix(sky,vec3(.047,.293,.806),smoothstep(.32,1.32,elevation));
  float side=.5+.5*dot(vec2(-r.z,r.x),skySun.xz);
  if(v<.24) sky=cloudLayer(sky,vec2(u-.000042*skyTime,.75+v),side,.69*smoothstep(.0,.035,elevation));
  if(v<.74) sky=cloudLayer(sky,vec2(u-.00013*skyTime,v),side,.97*smoothstep(.025,.11,elevation));
  // Chord distance gives a stable angular radius at any field of view.
  float angle=length(r-skySun);
  float disc=1.-smoothstep(.021,.025,angle);
  float halo=exp(-angle*angle*142.);
  sky+=vec3(.46,.36,.24)*pow(max(0.,dot(r,skySun)),42.);
  sky=mix(sky,vec3(1.,.855,.51),.54*halo);
  return mix(sky,vec3(1.,.973,.79),disc);
}`;
