import * as T from 'three';

export const studio={value:false};

export async function loadAtlas(){
  const {default:src}=await import('./bounce.png?inline');
  const map=await new T.TextureLoader().loadAsync(src);
  map.flipY=false;
  map.generateMipmaps=false;
  map.minFilter=T.LinearFilter;
  return map;
}

// Cycles uses Z up. Its lower atlas row is the first byte row of the PNG.
// Interpolate two height slices without filtering into neighbouring tiles.
export const bouncedLight=`
uniform sampler2D studioAtlas;
uniform bool studio;
vec3 studioLayer(vec2 p,float i){
  vec2 tile=vec2(mod(i,8.),8.+floor(i/8.));
  vec2 uv=(tile+clamp(p,vec2(.00625),vec2(.99375)))/vec2(8.,12.);
  vec3 rgb=texture2D(studioAtlas,uv).rgb;
  return 1.5*rgb*rgb;
}
vec3 studioBounce(vec3 point,vec3 n){
  vec3 q=point+n*.115;
  vec2 p=vec2(q.x,-q.z)/16.+.5;
  float h=clamp((q.y+.4)*5.-.5,0.,31.);
  vec3 low=studioLayer(p,floor(h)),high=studioLayer(p,ceil(h));
  vec3 bounce=mix(low,high,fract(h));
  vec2 uv=vec2(point.x,-point.z)/26.+.5;
  vec3 ground=texture2D(studioAtlas,uv*vec2(1.,2./3.)).rgb;
  float turf=(1.-smoothstep(.48,.95,point.y))*smoothstep(.32,.9,n.y);
  return mix(bounce*(.85-.32*n.y),1.5*ground*ground,turf);
}`;

export function studioLighting(key:T.DirectionalLight,fill:T.DirectionalLight,scene:T.Scene){
  key.color.set('#ffe6c5');
  key.intensity=4.48;
  key.shadow.radius=8.1;
  key.shadow.intensity=.97;
  fill.color.set('#dce8ff');
  fill.intensity=.68;
  scene.environmentIntensity=.56;
}

// Luminance shoulder preserves peach and coral hues in bright sun.
export const printGrade=`
vec3 studioPrint(vec3 rgb,vec2 uv){
  vec3 c=max(rgb,vec3(0.));
  float y=dot(c,vec3(.213,.715,.072));
  float low=1.-smoothstep(.035,.38,y);
  c=mix(vec3(y),c,1.018);
  // Separate nearby shade from pastel highlights.
  c*=mix(.82,1.025,smoothstep(.04,.46,y));
  c*=mix(vec3(1.065,1.035,1.02),vec3(1.02,1.035,1.15),low);
  c+=vec3(.0045,.005,.009)*low;
  c*=1.075-.09*smoothstep(.08,.48,dot(uv-.5,uv-.5));
  float hi=max(max(c.r,c.g),c.b);
  float roll=.56+.44*(1.-exp(-max(hi-.56,0.)/.48));
  vec3 film=c*min(1.,roll/max(hi,.001));
  vec3 soft=min(c,vec3(.56))+.44*(1.-exp(-max(c-.56,vec3(0.))/.48));
  return mix(film,soft,.69);
}`;
