import * as T from 'three';

// The same sun direction keeps the baked bounce and reflected scene aligned.
export function lightLook(key:T.DirectionalLight,fill:T.DirectionalLight,scene:T.Scene,film:boolean){
  key.color.set(film?'#ffe7cb':'#fff1db');
  key.intensity=film?4.65:3.89;
  key.shadow.radius=film?7.6:4.6;
  key.shadow.intensity=film?.96:.92;
  fill.color.set(film?'#d8e6ff':'#ffeddf');
  fill.intensity=film?.88:.94;
  scene.environmentIntensity=film?.71:.61;
}

// Work in linear light. Keep detail in bright wood, with a gentle toe for shadows.
export const filmGrade=`
float canopyNoise(vec2 p){
  vec2 cell=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  vec4 n=fract(sin(dot(cell,vec2(37.,93.))+vec4(0.,37.,93.,130.))*4321.71);
  return mix(mix(n.x,n.y,f.x),mix(n.z,n.w,f.x),f.y);
}
vec3 gradeCove(vec3 c,vec2 uv){
  c=max(c,vec3(0.));
  float l=dot(c,vec3(.2126,.7152,.0722));
  float shade=1.-smoothstep(.035,.43,l);
  c=mix(vec3(l),c,1.025);
  c*=mix(vec3(1.06,1.016,1.012),vec3(.99,1.025,1.12),shade);
  c+=vec3(.006,.009,.016)*shade;
  vec2 q=uv-.5;
  c*=1.04-.115*smoothstep(.11,.53,dot(q,q));
  vec3 peak=max(c-.54,vec3(0.));
  return min(c,vec3(.54))+.46*(1.-exp(-peak/.46));
}`;
