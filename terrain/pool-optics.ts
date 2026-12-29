import * as T from 'three';

// Both the visible fish and its mirror use exactly the same tail pose.
export const flexTail = `
  vec3 transformed=position;
  transformed.z+=.069*smoothstep(.0,.31,-position.x)*sin(swim+position.x*5.);
`;

export const poolWaves = `
float wave(vec2 p){
  p+=vec2(sin(p.y*1.12+p.x*.34),sin(p.x*.89-p.y*.44))*.23;
  return sin(dot(p,vec2(2.6,1.4))+time*1.50)*.030
       + sin(dot(p,vec2(-1.7,3.6))+time*2.0)*.020
       + sin(dot(p,vec2(6.9,.72))+time*2.4)*.009
       + sin(dot(p,vec2(1.4,-9.1))+time*2.7)*.005;
}
vec3 waveNormal(vec2 p){
  return normalize(vec3(wave(p-vec2(.04,0))-wave(p+vec2(.04,0)),.08,
                        wave(p-vec2(0,.04))-wave(p+vec2(0,.04))));
}
vec2 rippleSlope(vec2 p,vec3 ring){
  if(ring.z<=0. || ring.z>=4.8)return vec2(0.);
  vec2 delta=p-ring.xy;
  float r=length(delta);
  float front=r-.24*ring.z;
  float fade=smoothstep(0.,.28,ring.z)*(1.-smoothstep(.4,4.8,ring.z));
  return .079*delta/max(.001,r)*cos(46.*front)*exp(-56.*front*front)*fade;
}
`;


// Derive the mirror from the actual view, including camera animation.
// Keeping camera-right unchanged flips the image vertically at the plane.
export const poolLevel=-.12;
const direction=new T.Vector3();
export function reflectView(source:T.PerspectiveCamera,mirror:T.PerspectiveCamera){
  mirror.copy(source);
  mirror.position.y=2*poolLevel-source.position.y;
  source.getWorldDirection(direction);
  direction.y*=-1;
  mirror.up.setFromMatrixColumn(source.matrixWorld,1);
  mirror.up.set(-mirror.up.x,mirror.up.y,-mirror.up.z);
  mirror.lookAt(direction.add(mirror.position));
  mirror.updateMatrixWorld();
}

// Draw only the moving subjects into a separate depth-tested image. The
// shoreline and buildings reuse their cached reflection between camera moves.
export function movingReflection(scene:T.Scene,actors:T.Object3D[],lights:T.Light[],fish:T.Mesh){
  const layer=1;
  for(const root of [...actors,...lights,fish])root.traverse(o=>o.layers.enable(layer));
  const target=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),type:T.HalfFloatType});
  const clear=new T.Color();
  function render(renderer:T.WebGLRenderer,camera:T.PerspectiveCamera,cut:T.Plane){
    const alpha=renderer.getClearAlpha(),planes=renderer.clippingPlanes,mask=camera.layers.mask;
    renderer.getClearColor(clear);
    renderer.setClearColor(0,0);
    camera.layers.set(layer);
    renderer.clippingPlanes=[cut];
    renderer.setRenderTarget(target);
    renderer.render(scene,camera);
    renderer.setRenderTarget(null);
    camera.layers.mask=mask;
    renderer.clippingPlanes=planes;
    renderer.setClearColor(clear,alpha);
  }
  return {target,render};
}

// Calm pool optics. The mirror shares the main lens, so depth can be
// converted back to distance along its optical axis without another matrix.
export const poolLight=`
uniform vec2 mirrorRange;
uniform highp sampler2DShadow waterSunDepth;
uniform mat4 waterSunMatrix;
uniform vec3 contacts[10];

float mirrorTravel(float z,float surfaceW){
  float nearZ=mirrorRange.x,farZ=mirrorRange.y;
  float hitW=nearZ*farZ/(farZ-z*(farZ-nearZ));
  return clamp((hitW-surfaceW)/max(.25,surfaceW),0.,1.25)*surfaceW;
}

vec2 contactSlope(vec2 p){
  vec2 slope=vec2(0.);
  for(int i=0;i<10;i++){
    vec3 contact=contacts[i];
    vec2 v=p-contact.xy;
    float r2=dot(v,v);
    if(contact.z<=0. || r2>.64)continue;
    float r=sqrt(r2),d=r-contact.z;
    float pulse=.5+.5*sin(1.7*time+float(i)*2.4);
    float fade=smoothstep(-.036,.022,d)*(1.-smoothstep(.03,.38,d));
    slope+=v/max(.001,r)*sin(54.*d-5.*time+float(i))*(.006+.014*pulse)*fade;
  }
  return slope;
}

// Short wind waves cross the broader swell. Vary phase along the
// crests so the reflected silhouettes break up in short moving strokes.
vec2 windSlope(vec2 p){
  vec2 q=p+.052*sin(4.2*p.yx+vec2(.81,-.63)*time);
  float gust=.64+.26*sin(2.7*p.x+1.3*p.y-1.55*time)+.1*cos(p.y*4.+time);
  vec2 a=vec2(.45,-.89),b=vec2(.82,.57),c=vec2(-.19,.98);
  return gust*(.037*a*cos(29.*dot(q,a)-6.3*time)
              +.024*b*cos(37.*dot(q,b)+7.8*time)
              +.016*c*cos(56.*dot(q,c)-9.7*time));
}

// Broken ribbons of focused light from crossing wave fronts. No cell
// boundaries or tiled edges. Fade subpixel highlights in the distance.
float bedLight(vec2 bed){
  vec2 q=bed*6.3;
  float footprint=length(fwidth(q));
  q+=.62*sin(q.yx*1.14+vec2(.76,-1.04)*time)
    +.31*sin(vec2(q.x-q.y,q.x+q.y)*1.68+time*.82);
  float a=sin(dot(q,vec2(1.37,.54))+time)+.56*cos(q.y*2.16-time*.95);
  float b=cos(dot(q,vec2(-.86,1.72))-time*.87)+.52*sin(q.x*2.37+time);
  float width=.22+.17*min(footprint,1.);
  vec2 strands=1.-smoothstep(vec2(.0),vec2(width),abs(vec2(a,b)));
  float light=dot(strands,smoothstep(vec2(-.42),vec2(.92),vec2(b,-a)));
  return light*(1.-smoothstep(.13,.84,footprint));
}

float poolSun(vec3 point){
  vec3 uv=(waterSunMatrix*vec4(point,1.)).xyz;
  if(any(lessThan(uv,vec3(0.)))||any(greaterThan(uv,vec3(1.))))return 1.;
  vec2 tap=3.5/vec2(textureSize(waterSunDepth,0));
  return .25*(texture(waterSunDepth,uv+vec3(tap,0.))+
              texture(waterSunDepth,uv-vec3(tap,0.))+
              texture(waterSunDepth,uv+vec3(tap.x,-tap.y,0.))+
              texture(waterSunDepth,uv+vec3(-tap.x,tap.y,0.)));
}
`;
