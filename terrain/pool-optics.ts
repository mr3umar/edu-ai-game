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

// Render only the airborne part against transparent black. The main water
// shader samples this in mirror space alongside the cached shoreline.
export function fishMirror(lead:T.Mesh,swim:{value:number}){
  const scene=new T.Scene();
  const target=new T.WebGLRenderTarget(1,1);
  const material=new T.MeshBasicMaterial({vertexColors:true});
  material.onBeforeCompile=s=>{
    s.uniforms.swim=swim;
    s.vertexShader='uniform float swim;\n'+s.vertexShader.replace('#include <begin_vertex>',flexTail);
  };
  const image=new T.Mesh(lead.geometry,material);
  scene.add(image);
  const active={value:false};
  const clear=new T.Color();
  function render(renderer:T.WebGLRenderer,camera:T.PerspectiveCamera,cut:T.Plane){
    active.value=lead.position.y>-.12 || Math.abs(lead.rotation.z)>.55;
    if(!active.value)return;
    image.position.copy(lead.position);
    image.quaternion.copy(lead.quaternion);
    image.scale.copy(lead.scale);
    const alpha=renderer.getClearAlpha(), planes=renderer.clippingPlanes;
    renderer.getClearColor(clear);
    renderer.setClearColor(0,0);
    renderer.clippingPlanes=[cut];
    renderer.setRenderTarget(target);
    renderer.render(scene,camera);
    renderer.setRenderTarget(null);
    renderer.clippingPlanes=planes;
    renderer.setClearColor(clear,alpha);
  }
  return {target,active,render};
}
