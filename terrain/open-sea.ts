// World-space wave bands. Filter out wavelengths smaller than a pixel as
// the view grazes the sea, keeping the broad swells visible in the distance.
export const openSea = `
float seaBand(vec2 uv){
  vec2 footprint=fwidth(uv);
  return (noise(uv)-.5)*(1.-smoothstep(.55,2.3,max(footprint.x,footprint.y)));
}
vec3 openWater(vec2 p,vec3 eye,float travel){
  float t=time;
  vec2 drift=vec2(.19,.34)*t;
  float shelf=noise(p*.081)+.38*noise(p*.174);
  float deep=smoothstep(14.,43.,length(p)+8.*(shelf-.65));
  vec2 warp=vec2(noise(p*.18+drift*.32),noise(p*.24-drift*.26))-.5;
  vec2 q=p+warp*.76;
  float swell=seaBand(q*vec2(.26,.52)+drift);
  float crossSea=seaBand(mat2(.8,.6,-.6,.8)*q*vec2(.53,.94)-drift);
  vec2 crest=q+vec2(crossSea,swell)*.34;
  float ripple=seaBand(crest*vec2(1.36,3.8)+vec2(-.35,.81)*t);
  float chop=seaBand(mat2(.92,-.39,.39,.92)*crest*vec2(2.8,6.1)-drift*2.);
  float wave=.57*swell+.44*crossSea+.55*ripple+.31*chop;
  vec3 blue=mix(vec3(.008,.49,.62),vec3(.012,.192,.47),deep);
  blue+=vec3(.008,.082,.061)*(shelf-.65);
  float grazing=pow(1.-clamp(eye.y+.22*wave,0.,1.),5.);
  vec3 water=mix(blue,vec3(.23,.61,.91),.24*grazing);
  water+=vec3(.053,.19,.22)*wave;

  // Reuse the landscape mirror. Reject sky and nearby objects, and break
  // the distant silhouettes into short strokes with the moving surface.
  vec4 clip=mirrorVP*vec4(positionWorld,1.);
  vec2 uv=.5+.5*clip.xy/clip.w+vec2(.021*crossSea,.086*wave);
  vec2 edge=min(uv,1.-uv);
  float z=texture2D(reflectedDepth,uv).r;
  float reflectedZ=mirrorRange.x*mirrorRange.y/(mirrorRange.y-z*(mirrorRange.y-mirrorRange.x));
  float land=step(38.,reflectedZ)*(1.-step(1.,z))*smoothstep(0.,.032,min(edge.x,edge.y));
  vec3 tint=texture2D(reflected,uv).rgb*vec3(.51,.68,.75)+vec3(.004,.046,.115);
  water=mix(water,tint,land*.43*smoothstep(16.,62.,travel));
  float sunward=max(0.,dot(-eye.xz,normalize(sun.xz)));
  float glint=smoothstep(.31,.52,ripple+.58*chop+.29*swell);
  float reflection=pow(sunward,6.);
  vec3 highlight=mix(vec3(.69,.85,.84),vec3(1.,.76,.39),studio?reflection:0.);
  water+=highlight*glint*(.11+.49*reflection);
  return mix(water,distantSea(-eye,vec3(.58,.84,.98)),smoothstep(85.,153.,travel));
}
`;
