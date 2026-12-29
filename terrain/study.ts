import {activities,isRoom,type Room} from './visit';
import {addWorkshop,workshopBase} from './workshop';
import {poolLevel,poolWaves,poolLight,reflectView,movingReflection} from './pool-optics';
import {addGoldfish} from './goldfish';
import {islandAudio} from "./audio";
import {createCompanion} from './companion';
import {cloudUniforms,cloudSky,loadClouds} from './sky/clouds';
import {walkingInput} from './walking';
import {plantBend} from './benchmark';
import {FrameBudget,landscapeSamples} from './quality';
import {windTips} from './pollinators';
import {shoreFinish} from './studio/surfaces';
import {studio,studioLighting,gradeExplorer,loadAtlas,printGrade} from './studio/look';
import {grassPile,rootAt,rootShade} from './grass-pile';
import {lightLook,filmGrade} from './cinematic';
import {addLibrary,inLibrary} from './library';
import {addBreeze} from './calm';
import {openSea} from './open-sea';
import {horizon,seaHorizon} from './horizon';
import {bakeCove,illuminate,readBake} from './bounce';
import {coveLight,covePanorama,originalSun,studioSun,relief,sunlight as sun} from './daylight';
import { createExplorer } from './explorer';
import {aboveLanding,stairTrail,trailDistance,trailShader} from './trail';
import {nearBridge,bridgeEnds,addBridge, landing, atLanding} from './bridge';
import { addGarden } from './garden';
import { addVerge,mossNap } from './verge';
import { createLandscapePass } from './lighting';
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { addKerb, addPaving } from './paving';

const noiseGLSL = `
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),u.x),u.y);
}
float poolBend(float z){return smoothstep(-3.95,-1.38,z);}
float riverCenter(float z){return .96*sin(z*.285)+.36*sin(z*.69+1.2)+poolBend(z)*(.31-.18*smoothstep(-.8,1.42,z));}
float riverWidth(float z){return 1.70+.29*sin(z*.35+1.1)+.19*cos(z*.72)+.74*poolBend(z);}
float islandEdge(vec2 p){
  return (1.-length(vec2((p.x+.42)/8.4,(p.y+.48)/8.04)))*8.
    +2.15*smoothstep(-.5,2.,p.x)*smoothstep(4.8,7.,-p.y)+.95*smoothstep(5.,8.,-p.x)+.47*sin(p.x*.67+p.y*.52)+.21*cos(p.x*1.23-p.y*.63);
}
float innerBank(vec2 p){
  float z=min(p.y,1.42);
  return length(vec2((p.x-riverCenter(z))*.94,max(0.,p.y-z)*.91))-riverWidth(z)+max(0.,-p.x)*.085;
}
${trailShader}
float pathCenter(float z){return -3.84+.56*sin(z*.55)+.27*sin(z*1.25)-.47*smoothstep(-.55,1.45,z);}
float distanceToBank(vec2 p){
  float a=innerBank(p), b=islandEdge(p);
  float corner=max(.96-abs(a-b),0.);
  return min(a,b)-corner*corner/(4.*.96);
}
vec3 air(vec3 c, float distanceToEye){return mix(c,vec3(.27,.58,.76),1.-exp(-.004*distanceToEye));}
`;
const vertex = `
varying vec3 positionWorld;
varying vec3 normalWorld;
void main(){
  positionWorld=(modelMatrix*vec4(position,1.)).xyz;
  normalWorld=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(positionWorld,1.);
}`;
const smooth = T.MathUtils.smoothstep;
// Match the shoreline distance field in noiseGLSL. Open the bend on
// the workshop side while keeping both bridge abutments above water.
const poolBend=(z:number)=>smooth(z,-3.95,-1.38);
const riverCenter = (z: number)=>.96*Math.sin(z*.285)+.36*Math.sin(z*.69+1.2)+poolBend(z)*(.31-.18*smooth(z,-.8,1.42));
const riverWidth = (z: number)=>1.70+.29*Math.sin(z*.35+1.1)+.19*Math.cos(z*.72)+.74*poolBend(z);
const islandEdge = (x: number,z: number)=>(1-Math.hypot((x+.42)/8.4,(z+.48)/8.04))*8
  +2.15*smooth(x,-.5,2)*smooth(-z,4.8,7)+.95*smooth(-x,5,8)+.47*Math.sin(x*.67+z*.52)+.21*Math.cos(x*1.23-z*.63);
function innerBank(x: number,z: number){
  const centerZ=Math.min(z,1.42);
  return Math.hypot((x-riverCenter(centerZ))*.94,Math.max(0,z-centerZ)*.91)-riverWidth(centerZ)+Math.max(0,-x)*.085;
}
function bank(x: number,z: number){
  const a=innerBank(x,z), b=islandEdge(x,z);
  const corner=Math.max(.96-Math.abs(a-b),0);
  return Math.min(a,b)-corner*corner/(4*.96);
}
const path = (z: number)=>-3.84+.56*Math.sin(z*.55)+.27*Math.sin(z*1.25)-.47*smooth(z,-.55,1.45);
function lift(x: number,z: number) {
  const d=bank(x,z);
  const bankY=T.MathUtils.lerp(-1.17,.36,smooth(d,-2.0,.86));
  const interior=smooth(d,.36,2.6);
  const hills=(.17*Math.sin(x*.41+z*.2)+.15*Math.cos(z*.68-x*.23)+.23*Math.sin(x*.32+z*.24)) * interior;
  const hollow=(.58*Math.exp(-((x-4.8)**2+(z+3.0)**2)/7)
    +.51*Math.exp(-((x-5.4)**2+(z-1.0)**2)/2.7)
    +.34*Math.exp(-((x+5.8)**2+(z+2.6)**2)/3.4))*interior;
  const bed=bankY<-.12?-.12+(bankY+.12)*.59:bankY;
  const hummocks=.12*Math.sin(z*2.2+x*.4)*Math.cos(x*2.7-z*.65)+.045*Math.sin(z*5.1+x*2.4);
  const wild=bed+hills+hollow+(.063*Math.sin(z*.9+x*1.3)+hummocks)*smooth(d,-.27,1.05);
  const verge=(1-smooth(Math.abs(x-path(z)),1.17,1.88))*smooth(d,.02,.68)*smooth(6.88-Math.abs(z),0,1);
  if(x>.35){
    const apron=.54+.045*smooth(x,2.25,4.65);
    const shore=smooth(z-stairTrail(x),.76,1.42)*(1-smooth(z,-.90,.62))*smooth(x,.62,1.7)*(1-smooth(x,5.3,6.6));
    // Keep the landing and the tree roots on the same shelf above the river.
    const shelf=smooth(x,.62,1.72)*(1-smooth(x,5.32,6.15))*smooth(-z,3.7,4.48)*(1-smooth(-z,7.46,8.58));
    const bankLevel=T.MathUtils.lerp(T.MathUtils.lerp(wild,Math.min(wild,.195+.04*Math.sin(3*x+z)),shore),.524,shelf);
    const blend=1-smooth(trailDistance(x,z),.07,.86);
    const y=landing(x,z,T.MathUtils.lerp(bankLevel,apron,blend));
    return T.MathUtils.lerp(.555,y,smooth(workshopBase(x,z),0,.33));
  }
  return landing(x,z,T.MathUtils.lerp(inLibrary(x,z)?Math.min(.28,wild):wild,.34+.036*Math.cos(z*1.25),verge));
}

// Keep the soft pile and the ground under it in the same light range.
const pileLight = `
  uniform sampler2D rootShade;
  vec3 meadow(vec3 lit,vec2 p){
    float shade=texture2D(rootShade,p/18.+.5).r;
    float patchTone=noise(p*1.68+.47*noise(p*3.7));
    float warm=smoothstep(.12,.91,patchTone);
    vec3 leaf=mix(vec3(.175,.31,.047),vec3(.332,.428,.049),warm);
    float exposure=.54+.58*smoothstep(.035,.64,lit.g);
    return mix(leaf*exposure,lit,.16)*(1.-vec3(.49,.39,.28)*shade);
  }
  vec3 softPile(vec3 lit,vec2 p){
    float fold=sin(5.1*p.x+2.7*p.y)*cos(4.2*p.y-1.7*p.x);
    float sun=smoothstep(.08,.74,lit.g);
    vec3 velvet=mix(vec3(.123,.192,.014),vec3(.29,.424,.044),sun);
    return mix(lit,velvet,.62)*(.97+.095*fold);
  }
`;
const terrainMaterial=new T.MeshStandardMaterial({roughness:.89});
const undergrowth=grassPile();
terrainMaterial.onBeforeCompile=shader=>{
  shader.uniforms.rootShade={value:rootShade};
  shader.uniforms.grassFibre={value:undergrowth};
  shader.uniforms.filmTurf=cinematic;
  shader.vertexShader='varying vec3 groundPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n groundPoint=position;');
  shader.fragmentShader='uniform sampler2D grassFibre; uniform bool filmTurf;\n'+noiseGLSL+pileLight+'varying vec3 groundPoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
  vec2 p=groundPoint.xz;
  float d=distanceToBank(p), large=noise(p*.46), detail=noise(p*19.), grain=noise(p*116.);
  float grassMask=smoothstep(-.22,.41,d+(large-.47)*.48+noise(p*4.7)*.19);
  float moisture=1.-smoothstep(-.39,.36,d);
  vec3 sand=mix(vec3(.57,.39,.22),vec3(.49,.31,.15),moisture*.44);
  sand*=.83+.18*detail+.12*grain;
  vec3 grass=mix(vec3(.115,.224,.018),vec3(.32,.46,.048),large*.79+detail*.18);
  grass*=.82+.22*noise(p*3.1)+.09*detail+.06*grain;
  float center=pathCenter(p.y);
  float edge=min(abs(p.x-center)-1.14,trailDistance(p));
  float pathEdge=edge+.91+.075*noise(p*3.8);
  vec3 tile=vec3(.73,.456,.344)*(.88+.17*detail+.12*grain);
  vec3 color=mix(sand,grass,grassMask);
  float pathEnds=smoothstep(-6.8,-5.58,p.y)*(1.-smoothstep(5.10,6.68,p.y));
  color=mix(color,tile,(1.-smoothstep(.94,1.015,pathEdge))*pathEnds*smoothstep(.16,.59,d));
  float border=abs(edge-.021);
  color*=1.-.36*exp(-16.*border)*pathEnds;
  color*=.46+.54*smoothstep(-.22,.47,d);
  diffuseColor.rgb=color;
  `).replace('#include <opaque_fragment>',`
    vec3 bed=softPile(outgoingLight,groundPoint.xz);
    if(filmTurf){
      vec2 tuftUV=groundPoint.xz;
      float fibres=texture2D(grassFibre,tuftUV*1.12).r-.5;
      float nap=texture2D(grassFibre,mat2(.79,.61,-.61,.79)*tuftUV*.59).r-.5;
      bed=meadow(outgoingLight,tuftUV)*(.98+.44*fibres+.25*nap);
    }
    outgoingLight=mix(outgoingLight,bed,grassMask*smoothstep(.97,1.1,pathEdge));
    #include <opaque_fragment>`);
};
const cinematic={value:true};
const waterMaterial = new T.ShaderMaterial({
  uniforms:{studio,cinematic,bridgeEnds:{value:bridgeEnds},floorDepth:{value:null as T.DepthTexture|null},unproject:{value:new T.Matrix4()},time:{value:0},sun:{value:sun},reflected:{value:null as T.Texture|null},substrate:{value:null as T.Texture | null},screenSize:{value:new T.Vector2(1,1)}},
  vertexShader:vertex,
  fragmentShader:`
varying vec3 positionWorld;
uniform float time;
uniform vec3 sun;
uniform bool studio;
uniform bool cinematic;
${printGrade}
${filmGrade}
uniform vec4 bridgeEnds;
uniform vec3 rings[5];
uniform vec4 fishPose[3];
uniform mat4 mirrorVP;
uniform sampler2D reflectedDepth, movingImage, movingDepth;
uniform sampler2D substrate, reflected, floorDepth;
uniform mat4 unproject;
uniform vec2 screenSize;
${noiseGLSL}
${poolWaves}
${poolLight}
${seaHorizon}
${openSea}
float lightNet(vec2 p){
  vec2 q=p+vec2(sin(p.y*2.7+time*.65),cos(p.x*2.5-time*.72))*.33;
  float s=sin(q.x*7.+sin(q.y*2.2))+sin(q.y*7.1+sin(q.x*2.5));
  return pow(1.-min(1.,abs(s)*.66),7.);
}
void main(){
  vec2 p=positionWorld.xz;
  float d=distanceToBank(p);
  if(d>.78)discard;
  float depth=1.-smoothstep(-2.16,.38,d);
  float ocean=1.-smoothstep(-6.7,-.5,islandEdge(p));
  vec3 eye=normalize(cameraPosition-positionWorld);
  float viewDistance=length(cameraPosition-positionWorld);
  float offshore=ocean*smoothstep(12.,25.,length(p));
  vec3 sea=vec3(0.);
  if(offshore>0.)sea=openWater(p,eye,viewDistance);
  if(offshore>=1.){
    gl_FragColor=vec4(sea,1.);
    #include <colorspace_fragment>
    return;
  }
  vec3 n=waveNormal(p);
  float calm=studio?1.-ocean:0.;
  n.xz*=mix(.55,1.,ocean)*(1.-.39*calm);
  n.xz+=vec2(noise(p*vec2(12.,19.)+time*.5)-.5,noise(p*vec2(10.,24.)-time*.45)-.5)*mix(.045,.027,calm);
  if(calm>.01)n.xz+=(contactSlope(p)+windSlope(p))*calm;
  for(int i=0;i<5;i++)n.xz+=rippleSlope(p,rings[i]);
  n=normalize(n);

  vec2 screen=gl_FragCoord.xy/screenSize;
  // Project the normal onto camera right/up, including when orbiting.
  vec2 bend=mix(n.xz,(mat3(viewMatrix)*vec3(n.x,0.,n.z)).xy,calm);
  vec2 uv=clamp(screen+bend*(.003+depth*.014),vec2(.002),vec2(.998));
  float z=texture2D(floorDepth,uv).r;
  if(z<gl_FragCoord.z){
    uv=gl_FragCoord.xy/screenSize;
    z=texture2D(floorDepth,uv).r;
  }
  vec4 hit=unproject*vec4(vec3(uv,z)*2.-1.,1.);
  vec3 floorPos=hit.xyz/hit.w;
  float column=clamp(positionWorld.y-floorPos.y,0.,1.4);
  vec2 bed=floorPos.xz+column*sun.xz*.48;
  vec3 refracted=texture2D(substrate,uv).rgb;
  float direct=calm>.01?poolSun(positionWorld):1.;
  vec2 lightField=mix(p+n.xz*.11,bed,.31);
  float caustics=lightNet(lightField*1.29)*.55+lightNet(lightField*2.53+.84)*.24;
  vec3 absorption=exp(-vec3(4.4,1.82,1.49)*(column+.08));
  vec3 shallows=refracted*absorption+vec3(.002,.39,.36)*(1.-absorption);
  shallows+=vec3(1.,1.06,.64)*caustics*exp(-1.78*column);
  if(studio){
    // Red attenuates first. Keep the warm stone visible through the first
    // few centimetres, then transition through jade to deeper turquoise.
    float travel=column*mix(1.28,1.,eye.y);
    vec3 clear=exp(-vec3(3.48,1.27,1.05)*travel);
    vec3 scatter=mix(vec3(.012,.45,.38),vec3(.003,.31,.365),smoothstep(.12,.74,column));
    vec3 bottom=refracted*clear+scatter*(1.-clear);
    float net=bedLight(bed+.06*n.xz);
    float focus=smoothstep(.008,.11,column)*exp(-1.36*column);
    bottom+=vec3(.46,.61,.38)*net*focus*direct*(.19+.64*noise(bed*3.1+time*.21));
    shallows=mix(shallows,bottom,calm);
  }
  // Trace the light from the refracted riverbed up to each fish. Broaden
  // the penumbra as the body moves farther from the bottom.
  if(length(p-vec2(0.,-.7))<3.5){
    vec3 wetSun=refract(-sun,vec3(0.,1.,0.),.75);
    for(int i=0;i<3;i++){
      vec4 pose=fishPose[i];
      float gap=max(0.,pose.y-floorPos.y);
      float airGap=max(0.,pose.y-positionWorld.y);
      vec2 offset=wetSun.xz/max(.1,-wetSun.y)*min(column,gap)-sun.xz/sun.y*airGap;
      vec2 d=floorPos.xz-offset-pose.xz;
      vec2 axis=vec2(cos(pose.w),-sin(pose.w));
      vec2 ellipse=vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
      ellipse/=vec2(.21,.077)*(1.26-.19*float(i))+.11*gap;
      float shade=exp(-1.35*dot(ellipse,ellipse))*exp(-1.22*gap);
      shallows*=1.-.68*shade*smoothstep(.0,.06,gap);
    }
  }
  vec3 blue=mix(vec3(.002,.322,.314),vec3(.008,.325,.68),ocean);
  vec3 color=mix(shallows,blue,mix(smoothstep(.40,1.,depth)*.31,1.,ocean));
  vec3 mirror=reflect(-eye,n);
  vec3 reflection=mix(vec3(.48,.68,.72),vec3(.17,.43,.66),smoothstep(.05,.68,mirror.y));
  reflection+=.14*noise(mirror.xz*7.+mirror.y*2.);
  // Project the actual water point into the reflected camera. Perturb the
  // reflected ray in world space so waves stay aligned through every turn.
  vec4 flatClip=mirrorVP*vec4(positionWorld,1.);
  vec2 flatUv=.5+.5*flatClip.xy/flatClip.w;
  float travelToShore=mirrorTravel(texture2D(reflectedDepth,flatUv).r,flatClip.w);
  float travelToActor=mirrorTravel(texture2D(movingDepth,flatUv).r,flatClip.w);
  float rayLength=mix(1.65,clamp(travelToShore,.035,2.8),calm);
  vec4 waveClip=mirrorVP*vec4(positionWorld+mirror*rayLength,1.);
  vec2 offset=.5+.5*waveClip.xy/max(.001,waveClip.w)-flatUv;
  vec2 edge=min(flatUv,1.-flatUv);
  offset*=smoothstep(.0,.055,min(edge.x,edge.y));
  vec2 reflectedUv=clamp(flatUv+offset,.001,.999);
  vec3 shore=texture2D(reflected,reflectedUv).rgb;
  // Near subjects have less distance for their reflected rays to diverge.
  vec4 actorClip=mirrorVP*vec4(positionWorld+mirror*min(travelToActor,.93),1.);
  vec2 actorOffset=.5+.5*actorClip.xy/max(.001,actorClip.w)-flatUv;
  vec2 actorUv=clamp(flatUv+mix(offset*.42,actorOffset,calm),.001,.999);
  vec4 subject=texture2D(movingImage,actorUv);
  float visible=float(texture2D(movingDepth,actorUv).r<texture2D(reflectedDepth,actorUv).r);
  shore=mix(shore,subject.rgb,visible*subject.a);
  reflection=mix(shore,reflection,ocean);
  vec2 ripple=p+vec2(sin(4.7*p.y+time)+sin(p.x*3.-time),sin(p.x*5.3+p.y*2.+time))*.076;
  float stripes=noise(ripple*vec2(8.,15.)+vec2(time*.27,time*.92)+1.5*n.xz);
  stripes=.64*stripes+.36*noise(ripple.yx*vec2(20.,12.)+vec2(-time*.47,time*.64));
  float facing=clamp(dot(eye,n),0.,1.);
  float fresnel=.035+.965*pow(1.-facing,3.7);
  float poolReflection=.14+.82*pow(1.-facing,2.15);
  // A shallow stone close to the surface is a stronger cue than remote sky.
  float clarity=smoothstep(.015,.45,column);
  float glass=.037+.87*pow(1.-facing,3.15);
  poolReflection=mix(poolReflection,glass*(.51+.49*clarity),calm);
  fresnel=mix(poolReflection,fresnel,ocean);
  color*=.43+.57*smoothstep(.0,.63,depth);
  // Broad occlusion beneath the deck and along the shaded edge of the stream.
  vec2 span=normalize(bridgeEnds.zw-bridgeEnds.xy);
  vec2 delta=p-bridgeEnds.xy;
  float side=abs(dot(delta,vec2(-span.y,span.x)));
  float deckShade=(1.-smoothstep(.48,1.68,side))*step(0.,dot(delta,span))*step(dot(delta,span),length(bridgeEnds.zw-bridgeEnds.xy));
  float arch=(1.-smoothstep(.54,1.25,side))*smoothstep(-.12,.26,dot(delta,span))*
    smoothstep(-.12,.26,length(bridgeEnds.zw-bridgeEnds.xy)-dot(delta,span));
  deckShade=mix(deckShade,arch,calm);
  color*=mix(vec3(1.),vec3(.34,.51,.55),deckShade);
  color*=mix(vec3(1.),vec3(.55,.68,.73),calm*(1.-direct));
  reflection*=mix(vec3(1.),vec3(.53,.76,.79),calm*deckShade);
  color*=1.+.29*calm*(1.-smoothstep(.03,.53,depth));
  fresnel=max(fresnel,.52*visible*subject.a);
  color=mix(color,reflection,clamp(fresnel,0.,1.));
  color=mix(color,vec3(.009,.40,.68),.44*ocean);
  float gloss=smoothstep(.68,.88,stripes+(.32+.63*calm)*n.z);
  color+=vec3(.59,.86,.93)*gloss*(1.-ocean)*(.072+.28*pow(1.-eye.y,2.));
  float spark=pow(max(0.,dot(n,normalize(eye+sun))),185.);
  spark+=smoothstep(.125,.235,dot(n.xz,vec2(.28,-1.)))*smoothstep(.47,.72,noise(p*9.+time*.22));
  color+=vec3(.93,.78,.50)*spark*mix(.46,.22,ocean)*(.25+.75*noise(p*5.6+time*.12));
  float shoreline=d+.22+sin(p.y*.9+p.x*1.3)*.11;
  float foam=smoothstep(.32,.88,noise(p*8.+vec2(0,time*.42)))*exp(-24.*abs(shoreline+wave(p)*1.5));
  float wash=exp(-7.*abs(shoreline+.33+sin(time*.73+p.y*.47)*.10))*smoothstep(.44,.82,noise(p*6.3));
  color=mix(color,vec3(.66,.87,.76),foam*.45*(1.-.87*calm)+wash*ocean*.28);
  float shelfFade=ocean*smoothstep(8.,24.,length(p));
  color*=mix(vec3(1.),vec3(.32,.55,.83),shelfFade);
  color=air(color,mix(viewDistance,min(viewDistance,23.),shelfFade));
  if(studio){
    vec3 pool=color*vec3(.94,1.015,1.045)+vec3(.0,.006,.009)*(1.-ocean);
    pool=mix(pool,pool*vec3(.73,.91,.96),deckShade*.64);
    pool+=vec3(.98,.87,.68)*spark*(1.-ocean)*.18;
    color=studioPrint(pool,screen);
  }else if(cinematic)color=gradeCove(color*vec3(.965,1.04,1.035),gl_FragCoord.xy/screenSize);
  gl_FragColor=vec4(mix(color,sea,offshore),1.);
  #include <colorspace_fragment>
}`});
const sky = new T.ShaderMaterial({
  side:T.BackSide, depthWrite:false, uniforms:{...cloudUniforms,studio,sun:{value:sun}},
  vertexShader:`varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`
varying vec3 ray;
${cloudSky}
uniform bool studio;
uniform vec3 sun;
${noiseGLSL}
void main(){
  vec3 r=normalize(ray);
  vec3 color=mix(vec3(.55,.79,.85),vec3(.056,.40,.91),smoothstep(-.015,.31,r.y));
  if(studio){ color=islandSky(r); }else{
  vec2 p=r.xz / max(.035,r.y+.08);
  float cloud=noise(p*.53+vec2(7.,4.))* .61 + noise(p*1.14+32.)*.28+noise(p*2.1)*.11;
  vec2 billow=vec2(atan(r.x,-r.z),r.y)*vec2(6.,9.);
  float lumps=noise(billow)*.52+noise(billow*2.15)*.27+noise(billow*4.7)*.14+noise(billow*10.)*.07;
  cloud=mix(cloud,lumps,.77);
  float fade=smoothstep(.0,.075,r.y);
  color=mix(color,vec3(.94,.95,.88),smoothstep(.502,.65,cloud)*fade*.9);
  color+=vec3(.62,.44,.22)*pow(max(0.,dot(r,sun)),55.)*.72;
  }
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}`
});

const views = {
  sunlight: {eye:[-2.75,2.22,-2.65],aim:[-.15,3.11,-4.05]},
  companion: {eye:[0,0,0],aim:[0,0,0]},
  leaf: { eye: [2.28,7.62,-3.24], aim: [2.71,5.65,-5.11] },
  bend: { eye: [-2.84,1.213,1.005], aim: [-2.265,.636,-.028] },
  garden: { eye: [-5.83,.972,1.65], aim: [-5.19,.669,1.16] },
  path: { eye: [-4.18,2.09,4.64], aim: [-1.35,1.02,-3.20] },
  east: {eye:[.77,2.15,-.67],aim:[5.17,1.91,-.84]},
  treehouse: { eye: [.10,3.83,.39], aim: [3.10,2.29,-6.35] },
  shore: { eye: [-1.95,1.31,2.69], aim: [1.19,-.64,-3.94] },
  map: { eye: [7.75,20.0,11.3], aim: [0,0,0] },
} satisfies Record<string,{eye:[number,number,number];aim:[number,number,number]}>;
type View = keyof typeof views | Room;
const host=document.querySelector<HTMLElement>('#viewport')!;
const motion=matchMedia('(prefers-reduced-motion: reduce)');

function rng(seed: number){
  return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
}
// A low, continuous cushion beneath the fine tips. Keep paving and landings clear.
function turfHeight(x:number,z:number){
  const ground=lift(x,z);
  if(workshopBase(x,z)<.08||aboveLanding(x,z)||trailDistance(x,z)<.09||atLanding(x,z,.13))return ground;
  const verge=smooth(Math.abs(x-path(z)),1.21,1.51)*smooth(bank(x,z),-.12,.39);
  const folds=Math.sin(5.1*x+2.7*z)*Math.cos(4.2*z-1.7*x);
  const tufts=Math.sin(9.8*x-3.3*z)*Math.sin(7.8*z+2.6*x);
  return ground+verge*(.047+.041*folds+.019*tufts);
}
function terrain() {
  const geometry=new T.PlaneGeometry(26,26,280,280);
  geometry.rotateX(-Math.PI*.5);
  const positions=geometry.attributes.position;
  for(let i=0;i<positions.count;i++){
    const x=positions.getX(i),z=positions.getZ(i);
    positions.setY(i,turfHeight(x,z));
  }
  geometry.computeVertexNormals();
  return new T.Mesh(geometry,terrainMaterial);
}
function addGrass(scene:T.Scene){
  const random=rng(524), blades=new Float32Array(7*3);
  blades.set([-.020,0,0,.020,0,0,-.016,.29,.018,.014,.29,.018,-.010,.53,.10,.009,.53,.10,-.005,.71,.208]);
  const strand=new T.BufferGeometry();
  strand.setAttribute('position',new T.BufferAttribute(blades,3));
  strand.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6]);
  strand.computeVertexNormals();
  const count=134000;
  const instanced=new T.InstancedMesh(strand,new T.MeshStandardMaterial({color:0xffffff,roughness:1,side:T.DoubleSide}),count);
  instanced.material.onBeforeCompile=program=>{
    program.uniforms.rootShade={value:rootShade};
    program.uniforms.filmTurf=cinematic;
    program.vertexShader='varying float tip;\n'+program.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n tip=position.y;');
    program.fragmentShader=noiseGLSL+pileLight+'uniform bool filmTurf; varying float tip;\n'+program.fragmentShader.replace('#include <opaque_fragment>', `
      float fibre=smoothstep(.0,.72,tip);
      if(filmTurf){
        // Let fine blades merge with the bed beyond the flower border.
        float nearBlade=1.-smoothstep(1.8,6.2,length(vViewPosition));
        float sheen=mix(.99, .71+.53*fibre,nearBlade);
        outgoingLight=meadow(outgoingLight,probePosition.xz)*sheen
          +vec3(.027,.024,.008)*nearBlade*fibre*fibre;
      }else{
      float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
      outgoingLight=softPile(outgoingLight,probePosition.xz)*(.82+.32*fibre)
        +vec3(.065,.061,.018)*edge*fibre;
      }
      #include <opaque_fragment>`);
    // Neighbouring fibres share a soft upward normal on both faces.
    program.fragmentShader=program.fragmentShader.replace('#include <normal_fragment_begin>', `
      #include <normal_fragment_begin>
      normal=normalize(mix(normal,mat3(viewMatrix)*vec3(0.,1.,0.),.86));`);
  };
  const dummy=new T.Object3D(), tint=new T.Color();
  let written=0;
  for(let i=0;i<37000 && written<105000-7;i++){
    const z=-8.5+random()*17, x=-8.4+random()*16.8;
    const d=bank(x,z);
    if(workshopBase(x,z)<.08||aboveLanding(x,z)||trailDistance(x,z)<.09||inLibrary(x,z)||atLanding(x,z,.07)||d<-.26+random()*.32 || (Math.abs(z)<6.55&&Math.abs(x-path(z))<1.17+random()*.08)) continue;
    const patch=.5+.5*Math.sin(x*4+z*2.1)*Math.cos(z*3.7-x);
    const clusterScale=.040+patch*.044+Math.pow(random(),3)*.034;
    const color=random();
    for(let blade=0;blade<7;blade++){
      const px=x+(random()-.5)*.22,pz=z+(random()-.5)*.22;
      dummy.position.set(px,turfHeight(px,pz)-.012,pz);
      dummy.rotation.set(0,random()*6.28,(random()-.5)*.54);
      dummy.scale.set(.33+random()*.23,clusterScale*(.66+random()*.49),clusterScale*.95);
      dummy.updateMatrix();
      tint.setHSL(.195+color*.012+patch*.022,.62+random()*.12,.183+random()*.026+patch*.033);
      instanced.setMatrixAt(written,dummy.matrix);
      instanced.setColorAt(written++,tint);
    }
  }
  // Short, closely spaced fibres in the two foreground flower beds.
  const nap=rng(383);
  for(const [cx,cz] of [[-5.31,1.19],[-1.91,1.24]]){
    for(let i=0;i<12800 && written<count;i++){
      const x=cx+1.48*(nap()-.5),z=cz+1.56*(nap()-.5);
      const density=1-smooth(Math.hypot(x-cx,z-cz),.4,.74);
      if(nap()>density||Math.abs(x-path(z))<1.245||bank(x,z)<.12||inLibrary(x,z))continue;
      dummy.position.set(x,turfHeight(x,z)-.009,z);
      dummy.rotation.set(0,nap()*6.28,(nap()-.5)*.65);
      const ripple=Math.sin(x*22+z*7)*Math.sin(z*16-x*6);
      dummy.scale.set(.13+.08*nap(),.052+.034*nap()+.013*ripple,.058);
      dummy.updateMatrix();
      tint.setHSL(.194+.023*nap(),.61,.20+.058*nap());
      instanced.setMatrixAt(written,dummy.matrix);
      instanced.setColorAt(written++,tint);
    }
  }
  instanced.count=written;
  scene.add(instanced); return instanced;
}
function stoneGrain(){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=384;
  const ctx=canvas.getContext('2d')!;
  const random=rng(24013);
  const pixels=ctx.createImageData(384,384);
  for(let i=0;i<pixels.data.length;i+=4){
    const shade=224+Math.round(random()*31);
    pixels.data.set([shade,shade,shade,255],i);
  }
  ctx.putImageData(pixels,0,0);
  ctx.fillStyle='rgba(88,69,49,.13)';
  for(let i=0;i<1150;i++){
    const radius=.20+random()*1.16;
    ctx.beginPath();
    ctx.ellipse(random()*384,random()*384,radius,radius*.50,random()*Math.PI,0,Math.PI*2);
    ctx.fill();
  }
  // Mineral flecks and softly mottled patches of several different sizes.
  for(let i=0;i<750;i++){
    const x=random()*384,y=random()*384,r=1+random()**3*24;
    const gradient=ctx.createRadialGradient(x,y,0,x,y,r);
    gradient.addColorStop(0,random()<.58?'rgba(255,244,221,.39)':'rgba(175,107,75,.15)');
    gradient.addColorStop(1,'rgba(245,209,166,0)');
    ctx.fillStyle=gradient;
    ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  const map=new T.CanvasTexture(canvas);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=4;
  return map;
}
let groundGrain: T.CanvasTexture | undefined;
function addShoreStones(scene:T.Scene){
  const random=rng(783);
  const shape=new T.SphereGeometry(1,20,14);
  const coords=shape.getAttribute('position');
  for(let i=0;i<coords.count;i++){
    const x=coords.getX(i),y=coords.getY(i),z=coords.getZ(i);
    const scale=1.+Math.sin(x*7.4+z*2.1)*Math.sin(y*5.2+z*4.8)*.061;
    coords.setXYZ(i,x*scale,y*scale,z*scale);
  }
  shape.computeVertexNormals();
  const stones=new T.InstancedMesh(shape,new T.MeshStandardMaterial({color:0xffffff,roughness:.68,map:groundGrain ??= stoneGrain(),normalMap:relief("stone"),normalScale:new T.Vector2(.57,.57)}),760);
  shoreFinish(stones.material);
  const dummy=new T.Object3D(), tint=new T.Color();
  const edges:T.Vector3[]=[];
  let placed=0;
  for(let i=0;i<1500 && placed<440;i++){
    const around=i%3===0;
    const angle=random()*Math.PI*2;
    const z=around ? -.45+Math.sin(angle)*(7.26+random()*.7) : -7.3+random()*10.75;
    const side=i%2===0?-1:1;
    const x=around ? -.42+Math.cos(angle)*(7.72+random()*.53)
      : riverCenter(Math.min(z,1.42))+side*(riverWidth(Math.min(z,1.42))-.56+random()*.72);
    const d=bank(x,z);
    if(workshopBase(x,z)<.08||trailDistance(x,z)<.21||atLanding(x,z,.08)||d<-.55 || d>.51 || (Math.abs(z)<6.4 && Math.abs(x-path(z))<1.19)) continue;
    const radius=.044+Math.pow(random(),2.4)*.254;
    rootAt(x,z,radius*1.85);
    dummy.position.set(x,lift(x,z)-radius*.06,z);
    dummy.scale.set(radius*(1+random()*.52),radius*(.42+random()*.35),radius*(.73+random()*.45));
    dummy.rotation.set(random()*.2,random()*6.28,random()*.25);
    dummy.updateMatrix();
    const h=(poolLevel-dummy.position.y)/dummy.scale.y;
    if(Math.abs(h)<.94 && radius>.09 && z>-3.5 && z<2.3 && Math.abs(x)<3.6){
      edges.push(new T.Vector3(x,z,Math.sqrt(1-h*h)*Math.sqrt(dummy.scale.x*dummy.scale.z)));
    }
    tint.setHSL(.065+random()*.068,.15+random()*.15,.52+random()*.22);
    stones.setMatrixAt(placed,dummy.matrix);
    stones.setColorAt(placed++,tint);
  }
  for (let i=0;i<420 && placed<630;i++){
    const z=-7.8+random()*12.5;
    const x=riverCenter(Math.min(z,1.42))+(random()-.5)*2*riverWidth(Math.min(z,1.42));
    const d=bank(x,z);
    if(d>-.44 || d< -1.49) continue;
    const size=.044+Math.pow(random(),1.6)*.205;
    const y=Math.min(lift(x,z)+size*.34,-.14-size*.62);
    dummy.position.set(x,y,z);
    dummy.rotation.set(random()*.25,random()*6.28,random()*.28);
    dummy.scale.set(size*(1+random()*.36),size*.62,size*(.72+random()*.31));
    dummy.updateMatrix();
    tint.setHSL(.10+random()*.09,.13+random()*.24,.38+random()*.26);
    stones.setMatrixAt(placed,dummy.matrix);
    stones.setColorAt(placed++,tint);
  }
  stones.count=placed;
  scene.add(stones);
  return edges.sort((a,b)=>b.z-a.z);
}

function addMossBank(scene:T.Scene){
  const sphere=new T.SphereGeometry(1,20,14);
  const geometry=sphere.getAttribute('position');
  for(let i=0;i<geometry.count;i++){
    const x=geometry.getX(i),y=geometry.getY(i),z=geometry.getZ(i);
    const lump=1+.061*Math.sin(x*6+z*4)*Math.sin(z*7+y*3);
    geometry.setXYZ(i,x*lump,y*lump,z*lump);
  }
  sphere.computeVertexNormals();
  const patches=new T.InstancedMesh(sphere,new T.MeshStandardMaterial({
    color:0xffffff,roughness:.96,map:groundGrain,bumpMap:groundGrain,bumpScale:.006,
  }),78);
  patches.material.onBeforeCompile=shader=>{
    shader.fragmentShader=noiseGLSL+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 moss=vMapUv*vec2(218.,104.);
      float tufts=noise(moss)*.52+noise(moss*.24)*.33+noise(moss*2.)*.15;
      float fuzz=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
      outgoingLight*=.81+.34*tufts;
      outgoingLight+=vec3(.12,.135,.023)*fuzz;
      if(studio){
        float tuftLight=smoothstep(-.34,.84,dot(worldN,vec3(.63,.75,.18)));
        outgoingLight*=mix(vec3(.62,.78,.67),vec3(1.21,1.16,.88),tuftLight);
        outgoingLight+=vec3(.23,.24,.042)*tuftLight*fuzz*(.55+tufts);
      }
      #include <opaque_fragment>`);
  };
  const random=rng(882), dummy=new T.Object3D(), tint=new T.Color();
  let count=0;
  for(let i=0;i<490 && count<78;i++){
    const z=-7.07+random()*12.23;
    const sign=random()<.5?-1:1;
    const x=riverCenter(Math.min(z,1.42))+sign*(riverWidth(Math.min(z,1.42))+-.22+random()*.55);
    if(workshopBase(x,z)<.08||trailDistance(x,z)<.23||atLanding(x,z,.18)||bank(x,z)<-.10 || bank(x,z)>1.0 || Math.abs(x-path(z))<1.39) continue;
    const radius=.085+Math.pow(random(),1.8)*.30;
    rootAt(x,z,radius*1.85);
    dummy.position.set(x,lift(x,z)-radius*.08,z);
    dummy.rotation.set(0,random()*6.28,0);
    dummy.scale.set(radius*(.87+random()*.36),radius*(.44+random()*.34),radius*(.76+random()*.41));
    dummy.updateMatrix();
    tint.setHSL(.191+random()*.042,.62+random()*.19,.31+random()*.095);
    patches.setMatrixAt(count,dummy.matrix);
    patches.setColorAt(count++,tint);
  }
  patches.count=count;
  scene.add(patches);
  mossNap(scene,patches,rng(104));
}

async function start(){
  const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
  await loadClouds();
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.needsUpdate=true;
  const budget=new FrameBudget();
  renderer.domElement.setAttribute('aria-hidden','true');
  host.append(renderer.domElement);
  const scene=new T.Scene();
  const islandFog=new T.FogExp2('#bbe0ff',.018);
  scene.fog=islandFog;
  const fill=coveLight(scene,originalSun);
  const originalSky=scene.environment;
  let morningSky:T.DataTexture|undefined;
  const light=new T.DirectionalLight('#fff1db',3.89);
  light.position.copy(sun).multiplyScalar(30);
  light.castShadow=true;
  light.shadow.mapSize.set(2048,2048);
  Object.assign(light.shadow.camera,{left:-9,right:9,bottom:-9,top:9,near:12,far:48});
  light.shadow.camera.updateProjectionMatrix();
  light.shadow.normalBias=.008;
  light.shadow.bias=-.0001;
  light.shadow.radius=4.6;
  light.shadow.intensity=.92;
  scene.add(light);
  const skyMesh=new T.Mesh(new T.SphereGeometry(120,32,18),sky);
  skyMesh.renderOrder=-1;
  scene.add(skyMesh);
  const ground=terrain();
  scene.add(ground);
  groundGrain=stoneGrain();
  addPaving(scene,lift,bank,path,groundGrain);
  addKerb(scene,lift,bank,path);
  addPaving(scene,lift,bank,path,groundGrain,true);
  addKerb(scene,lift,bank,path,true);
  const water=new T.Mesh(new T.PlaneGeometry(350,350).rotateX(-Math.PI*.5),waterMaterial);
  water.position.y=poolLevel;
  const camera=new T.PerspectiveCamera(52,1,.08,180);
  const clock={value:0};
  const {scene:composite,target:refractedView,soles,focus,sunDepth,closeLens}=createLandscapePass(camera,clock,cinematic,light.shadow.matrix);
  waterMaterial.uniforms.substrate.value=refractedView.texture;
  waterMaterial.uniforms.floorDepth.value=refractedView.depthTexture;
  // Keep the cached terrain depth for the translucent fish below the surface.
  water.renderOrder=-1;
  waterMaterial.depthWrite=false;
  composite.add(water);
  const rockEdges=addShoreStones(scene);
  const turf=addGrass(scene);
  addMossBank(scene);
  addVerge(scene,lift,bank,path,rng(535));
  const {flowers,padEdges}=addGarden(scene,lift,bank,path);
  const contacts=[...padEdges,...rockEdges].slice(0,10);
  while(contacts.length<10)contacts.push(new T.Vector3());
  Object.assign(waterMaterial.uniforms,{
    contacts:{value:contacts},mirrorRange:{value:new T.Vector2(camera.near,camera.far)},
    waterSunDepth:sunDepth,waterSunMatrix:{value:light.shadow.matrix}
  });
  plantBend(scene,turfHeight,path,groundGrain,rng(4711));
  addBridge(scene,groundGrain);
  addLibrary(scene);
  const workshop=addWorkshop(scene);
  workshop.show(true);
  if(new URLSearchParams(location.search).has('bake')){
    Object.assign(window,{coveBake:bakeCove(scene,sun,turf,ground).image.data});
    return;
  }
  const samples=landscapeSamples(renderer.getContext(),matchMedia('(pointer: coarse)').matches);
  refractedView.samples=samples;
  host.dataset.samples=String(samples);
  const volume=await readBake() ?? bakeCove(scene,sun,turf,ground);
  const explorer=createExplorer(scene,path,lift);
  const audio=islandAudio();
  const atlas=await loadAtlas().catch(error=>{
    console.warn('Studio lighting unavailable',error);
    return null;
  });
  gradeExplorer(explorer.root);
  illuminate(scene,volume,atlas);
  scene.traverse(obj=>{
    if(obj instanceof T.Mesh && obj.material.isMeshStandardMaterial){
      obj.receiveShadow=true;
      obj.castShadow=obj!==turf && !obj.userData.fibres;
    }
  });

  await horizon(scene);
  const stir=windTips(composite,turfHeight,path);
  stir(0);
  const breeze=addBreeze(composite,scene,lift,flowers,{sunDepth,sunMatrix:{value:light.shadow.matrix}});
  // The moving layer reuses the static sun's shadow texture. A silhouette in
  // the cached pass keeps the explorer grounded when the camera is still.
  const shadow=explorer.root.clone();
  const invisible=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});
  shadow.traverse(obj=>{if(obj instanceof T.Mesh)obj.material=invisible;});
  const source:T.Object3D[]=[],copies:T.Object3D[]=[];
  explorer.root.traverse(o=>source.push(o));
  shadow.traverse(o=>copies.push(o));
  scene.add(shadow);
  composite.add(explorer.root);
  const companion=createCompanion(composite);
  composite.environment=scene.environment;
  const movingSun=light.clone(),movingFill=fill.clone();
  movingSun.shadow=light.shadow;
  composite.add(movingSun,movingFill);
  const fish=addGoldfish(composite,audio.splash);
  waterMaterial.uniforms.rings={value:[...breeze.rings,...fish.rings]};
  waterMaterial.uniforms.fishPose={value:fish.shadows};
  const movingMirror=movingReflection(composite,[explorer.root,companion.root],[movingSun,movingFill],fish.lead);
  const mirrorCamera=new T.PerspectiveCamera();
  const mirrorTarget=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1)});
  const cut=new T.Plane(new T.Vector3(0,1,0),-poolLevel);
  const mirrorVP=new T.Matrix4();
  Object.assign(waterMaterial.uniforms,{
    reflected:{value:mirrorTarget.texture},reflectedDepth:{value:mirrorTarget.depthTexture},
    movingImage:{value:movingMirror.target.texture},movingDepth:{value:movingMirror.target.depthTexture},
    mirrorVP:{value:mirrorVP}
  });
  const controls=new OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true;
  controls.enablePan=false;
  controls.minDistance=2.62;
  controls.maxDistance=40;
  controls.minPolarAngle=.73;
  // Permit an upward angle only on the canopy shortcut. Limit its
  // zoom so an orbit cannot put the camera below the path.
  function orbitLimits(sunlight:boolean){
    controls.maxPolarAngle=sunlight?2.19:Math.PI*.471;
    controls.maxDistance=sunlight?3.95:40;
  }
  orbitLimits(false);
  const eye=new T.Vector3(),aim=new T.Vector3();
  let dirty=true;
  let transition=false;
  const startEye=new T.Vector3(),startAim=new T.Vector3();
  let elapsed=0,duration=1;
  const options=document.querySelector<HTMLElement>('#options')!;
  options.addEventListener('click',event=>{
    if(event.target instanceof Element && event.target.closest('button'))options.hidePopover();
  });
  const looks=document.querySelectorAll<HTMLButtonElement>('[data-look]');
  function setLook(mode:string){
    studio.value=mode==='studio' && !!atlas;
    cinematic.value=mode!=='original';
    lightLook(light,fill,scene,cinematic.value);
    // Studio already applies distance haze in the landscape pass.
    islandFog.density=studio.value?0:.018;
    sun.copy(studio.value?studioSun:originalSun);
    light.position.copy(sun).multiplyScalar(30);
    movingSun.position.copy(light.position);
    if(studio.value){
      studioLighting(light,fill,scene);
      morningSky??=covePanorama(studioSun);
      scene.environment=morningSky;
    }else scene.environment=originalSky;
    composite.environment=scene.environment;
    movingSun.color.copy(light.color);
    movingSun.intensity=light.intensity;
    movingFill.color.copy(fill.color);
    movingFill.intensity=fill.intensity;
    composite.environmentIntensity=scene.environmentIntensity;
    const active=studio.value?'studio':cinematic.value?'cinematic':'original';
    for(const button of looks){
      button.disabled=button.dataset.look==='studio' && !atlas;
      button.setAttribute('aria-pressed',String(button.dataset.look===active));
    }
    renderer.shadowMap.needsUpdate=true;
    dirty=true;
  }
  for(const button of looks)button.onclick=()=>setLook(button.dataset.look!);
  const params=new URLSearchParams(location.search);
  setLook(params.has('original')?'original':params.has('cinematic')?'cinematic':'studio');
  function selectLens(close:boolean){
    if(closeLens.value===close)return;
    closeLens.value=close;
    if(host.clientWidth && host.clientHeight)resizeBuffers(host.clientWidth,host.clientHeight);
  }
  const visit=explorer.visit;
  const stand=document.querySelector<HTMLButtonElement>('#stand')!;
  const buildButton=document.querySelector<HTMLButtonElement>('#build')!;
  function activityControls(){
    stand.hidden=!visit.isActive();
    stand.textContent=visit.activity.seat?'Stand up':'Leave';
    buildButton.hidden=stand.hidden||visit.room!=='workshop';
    if(visit.room==='workshop')buildButton.textContent=workshop.show(buildButton.hidden);
  }
  buildButton.onclick=()=>{
    buildButton.textContent=workshop.advance();
    renderer.shadowMap.needsUpdate=dirty=true;
  };
  let afterVisit:View='path';
  function leaveActivity(next:View=visit.activity.returnView){
    movement.reset();
    afterVisit=next;
    visit.leave();
    activityControls();
  }
  stand.onclick=()=>leaveActivity();
  const movement=walkingInput(document.querySelector<HTMLElement>('#stick')!);
  let following=false,steering=false;
  function stopManual(){
    movement.reset();
    if(steering){explorer.stop();dirty=true;}
    steering=following=false;
  }
  let leafView=false,sunView=false;
  function setView(view: View, animate: boolean,atDoor=false){
    if(visit.phase!=='outside'&&view!==visit.room){
      if(visit.phase==='active')leaveActivity(view);
      return;
    }
    stopManual();
    sunView=view==='sunlight';
    orbitLimits(sunView);
    leafView=view==='leaf';
    selectLens(view==='bend'||view==='leaf');
    controls.minDistance=.83;
    if(isRoom(view)){
      if(visit.phase==='outside'){
        if(!atDoor&&view==='study')explorer.goToBalcony();
        if(!atDoor&&view==='workshop')explorer.goToWorkshop();
        visit.start(view,atDoor,!animate||motion.matches);
        controls.enabled=false;
        activityControls();
        renderer.shadowMap.needsUpdate=true;
      }
      eye.copy(activities[view].eye);
      aim.copy(activities[view].aim);
    }else{
      eye.set(...views[view].eye);
      aim.set(...views[view].aim);
    }
    if(view==='companion'){
      const portrait=host.clientWidth/host.clientHeight<.82;
      aim.copy(explorer.root.position).add(new T.Vector3(portrait?.29:.39,.84,-.05));
      eye.copy(aim).add(new T.Vector3(0,.16,portrait?1.93:.88));
    }
    if(view==='path' && host.clientWidth/host.clientHeight<.82){
      eye.set(-3.86,1.89,4.62);
      aim.set(-3.15,.54,-3.08);
    }
    if(view==='bend'||view==='leaf'){
      eye.sub(aim).multiplyScalar(Math.max(1,.76*host.clientHeight/host.clientWidth)).add(aim);
    }
    if(isRoom(view)||view==='treehouse'){
      const distance=Math.max(1, .88*host.clientHeight/host.clientWidth);
      eye.sub(aim).multiplyScalar(distance).add(aim);
    }
    if(view==='map' && host.clientWidth/host.clientHeight<.72) eye.multiplyScalar(1.31);
    transition=animate && !motion.matches;
    startEye.copy(camera.position);
    startAim.copy(controls.target);
    elapsed=0;
    duration=T.MathUtils.clamp(.68+.074*startEye.distanceTo(eye),.74,1.9);
    // Do not snap a distant starting camera into the close orbit during a flight.
    if(transition){
      controls.maxDistance=40;
      controls.maxPolarAngle=2.19;
    }else{
      controls.minDistance=(isRoom(view)||view==='companion'||view==='garden'||view==='bend')?.83:2.62;
      camera.position.copy(eye);controls.target.copy(aim);controls.update();
    }
    dirty=true;
    for(const button of document.querySelectorAll<HTMLButtonElement>('[data-view]')){
      button.setAttribute('aria-pressed',String(button.dataset.view===view));
    }
  }
  controls.addEventListener('start',()=>{leafView=false;if(transition)orbitLimits(sunView);transition=false;});
  controls.addEventListener('change',()=>{dirty=true;});
  const initial=(Object.keys({...views,...activities}) as View[]).find(key=>params.has(key))??'path';
  setView(initial,false);
  const toggle=document.querySelector<HTMLButtonElement>('#water')!;
  let paused=motion.matches;
  function renderToggle(){
    toggle.textContent=paused?'Play motion':'Pause motion';
    toggle.setAttribute('aria-pressed',String(paused));
  }
  renderToggle();
  motion.addEventListener('change',()=>{
    paused=motion.matches;
    dirty=true;
    renderToggle();
  });
  toggle.addEventListener('click',()=>{paused=!paused;dirty=true;renderToggle();});
  for(const button of document.querySelectorAll<HTMLButtonElement>('[data-view]')){
    button.addEventListener('click',()=>setView(button.dataset.view as View,true));
  }
  function resize(){
    const {width,height}=host.getBoundingClientRect();
    if(!width || !height) return;
    camera.aspect=width/height;
    camera.fov=camera.aspect<.82?64:60;
    const selected=document.querySelector<HTMLElement>('[data-view][aria-pressed=true]')?.dataset.view;
    if(selected&&(isRoom(selected)||selected==='path'||selected==='treehouse'||selected==='bend'))setView(selected,false);
    if(leafView)setView('leaf',false);
    camera.updateProjectionMatrix();
    resizeBuffers(width,height);
  }
  function resizeBuffers(width:number,height:number){
    const touch=matchMedia('(pointer: coarse)').matches;
    // Sample thin leaf edges above CSS resolution when the frame budget allows.
    const supersample=closeLens.value && !touch && budget.level===0;
    const ratio=budget.ratio(width,height,supersample?Math.max(1.4,devicePixelRatio):devicePixelRatio,touch);
    renderer.setDrawingBufferSize(width,height,ratio);
    host.dataset.quality=['full','balanced','light'][budget.level];
    const pixels=renderer.getDrawingBufferSize(waterMaterial.uniforms.screenSize.value);
    const mirrorScale=touch?.6:.8;
    mirrorTarget.setSize(Math.ceil(pixels.x*mirrorScale),Math.ceil(pixels.y*mirrorScale));
    movingMirror.target.setSize(Math.ceil(pixels.x*.5),Math.ceil(pixels.y*.5));
    refractedView.setSize(pixels.x,pixels.y);
    dirty=true;
  }
  new ResizeObserver(resize).observe(host);
  resize();
  let previous=performance.now();
  renderer.setAnimationLoop(now=>{
    const frameMs=now-previous;
    if(budget.sample(frameMs,!document.hidden && (!paused || steering || transition) && host.clientWidth>0 && host.clientHeight>0)){
      resizeBuffers(host.clientWidth,host.clientHeight);
    }
    const dt=Math.max(0,Math.min(.05,frameMs/1000));
    previous=now;
    const input=movement.input;
    if(visit.phase!=='outside'){
      if(visit.phase==='active'){
        if(input.lengthSq()>0)leaveActivity();
      }else{
        const approaching=visit.phase==='approach';
        const previousPoint=explorer.root.position.clone();
        visit.advance(dt);
        const phase=explorer.visit.phase;
        if(approaching){
          // Follow up to the doorway, then settle on the reading table.
          transition=false;
          const shift=explorer.root.position.clone().sub(previousPoint);
          camera.position.add(shift);
          controls.target.add(shift);
          if(phase==='enter')setView(visit.room,true);
        }
        if(phase==='active'){
          movement.reset();
          activityControls();
        }else if(phase==='outside'){
          controls.enabled=true;
          setView(afterVisit,true);
        }
        renderer.shadowMap.needsUpdate=dirty=true;
      }
    }else if(input.lengthSq()>0&&dt>0){
      if(!steering){
        steering=true;
        orbitLimits(false);
        transition=leafView=false;
        selectLens(false);
        document.querySelectorAll('[data-view]').forEach(btn=>btn.setAttribute('aria-pressed','false'));
      }
      const azimuth=controls.getAzimuthalAngle();
      const step=new T.Vector3(input.x,0,input.y).applyAxisAngle(new T.Vector3(0,1,0),azimuth).multiplyScalar(dt*1.55);
      const before=explorer.root.position.clone();
      explorer.steer(step,dt);
      const here=explorer.root.position;
      const destination=visit.nearby(step,explorer.nearStudy());
      if(destination){setView(destination,true,true);return;}
      if(!following){
        const offset=camera.position.clone().sub(controls.target);
        offset.setLength(T.MathUtils.clamp(offset.length(),2.8,4.1));
        offset.y=Math.max(1.03,offset.y);
        controls.minDistance=1.4;
        controls.target.copy(explorer.root.position);
        controls.target.y+=.82;
        camera.position.copy(controls.target).add(offset);
        following=true;
      }else{
        const shift=explorer.root.position.clone().sub(before);
        camera.position.add(shift);
        controls.target.add(shift);
      }
      renderer.shadowMap.needsUpdate=dirty=true;
    }else if(steering){
      explorer.stop();
      steering=false;
      renderer.shadowMap.needsUpdate=dirty=true;
    }
    if(transition){
      elapsed+=dt;
      if(cinematic.value){
        const t=T.MathUtils.smootherstep(elapsed,0,duration);
        camera.position.lerpVectors(startEye,eye,t);
        controls.target.lerpVectors(startAim,aim,t);
        // A shallow rise clears the near foliage during a move across the cove.
        camera.position.y+=Math.sin(Math.PI*t)*Math.min(.89,.097*startEye.distanceTo(eye));
        transition=t<1;
      }else{
        const ease=1-Math.exp(-dt*7.4);
        camera.position.lerp(eye,ease);
        controls.target.lerp(aim,ease);
        transition=camera.position.distanceToSquared(eye)>.00005;
      }
      if(!transition){
        orbitLimits(sunView);
        controls.minDistance=eye.distanceTo(aim)<2.62?.83:2.62;
      }
      dirty=true;
    }
    if(visit.phase==='settle'||visit.phase==='active'){
      transition=false;
      camera.position.copy(eye);
      controls.target.copy(aim);
      camera.lookAt(aim);
    }else controls.update();
    const feet=explorer.root.position;
    audio.update(feet,nearBridge(feet.x,feet.z),inLibrary(feet.x,feet.z)||workshopBase(feet.x,feet.z)<0,
      visit.phase==='settle'||visit.phase==='active'||visit.phase==='release');
    if (paused && !dirty) return;
    const focalDistance=camera.position.distanceTo(controls.target);
    focus.value=dirty && !motion.matches && transition
      ? T.MathUtils.lerp(focus.value,focalDistance,1-Math.exp(-dt*7)) : focalDistance;
    if(!paused)cloudUniforms.skyTime.value+=dt;
    skyMesh.position.copy(camera.position);
    if(dirty){
      copies.forEach((o,i)=>{
        o.position.copy(source[i].position);o.quaternion.copy(source[i].quaternion);o.scale.copy(source[i].scale);
      });
      renderer.setRenderTarget(refractedView);
      renderer.render(scene,camera);
      sunDepth.value=light.shadow.map!.depthTexture;
      waterMaterial.uniforms.unproject.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);
      reflectView(camera,mirrorCamera);
      mirrorVP.multiplyMatrices(mirrorCamera.projectionMatrix,mirrorCamera.matrixWorldInverse);
      skyMesh.position.copy(mirrorCamera.position);
      renderer.clippingPlanes=[cut];
      renderer.setRenderTarget(mirrorTarget);
      renderer.render(scene,mirrorCamera);
      renderer.clippingPlanes=[];
      skyMesh.position.copy(camera.position);
      renderer.setRenderTarget(null);

    }
    if(!paused){
      clock.value+=dt;
      stir(clock.value);
      breeze.update(clock.value);
      fish.update(clock.value);
      if(!steering&&(visit.phase==='outside'||visit.phase==='active'))explorer.idle(clock.value);
      waterMaterial.uniforms.time.value=clock.value*.47;
    }
    companion.update(explorer.root.position,controls.getAzimuthalAngle(),clock.value,dt,paused,camera.aspect<.82,camera.position,
      visit.phase!=='outside'&&visit.phase!=='approach'?visit.activity.companion:undefined);
    if(studio.value)explorer.updateSoles(soles);
    movingMirror.render(renderer,mirrorCamera,cut);
    renderer.render(composite,camera);
    dirty=false;
  });
  host.dataset.ready='true';
}
if(new URLSearchParams(location.search).has('compare')) void import('./comparison/index');
else start().catch(error=>{console.warn('Could not start the terrain study.',error);document.querySelector<HTMLElement>('#fallback')!.hidden=false;});
