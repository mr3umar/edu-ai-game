import {ShaderChunk} from 'three';

// Adapt only the directional PCF branch of the installed Three.js shader.
// Screen-space random rotation makes a shadow look speckled and crawl as
// the camera moves. Anchor a smooth weighted footprint to the light instead.
const chunk=ShaderChunk.shadowmap_pars_fragment;
const start=chunk.indexOf('vec2 texelSize = vec2( 1.0 ) / shadowMapSize;',chunk.indexOf('float getShadow( sampler2DShadow'));
const end=chunk.indexOf(') * 0.2;',start);

function filter(){
  if(start<0 || end<0) throw new Error('Unsupported Three.js directional shadow shader');
  // Hardware bilinear comparisons smooth each tap. A compact cross checks
  // for nearby blockers by testing a second plane 12 cm towards the sun.
  // The orthographic shadow camera covers 36 m along its depth axis.
  return chunk.slice(0,start)+`
    vec2 texel=1.0/shadowMapSize;
    vec3 probe=shadowCoord.xyz;
    probe.z-=.12/36.;
    vec2 h=texel*2.4;
    float farShade=1.-.25*(
      texture(shadowMap,probe+vec3(h.x,0.,0.))+
      texture(shadowMap,probe-vec3(h.x,0.,0.))+
      texture(shadowMap,probe+vec3(0.,h.y,0.))+
      texture(shadowMap,probe-vec3(0.,h.y,0.)));
    vec2 stepUV=texel*mix(.76,shadowRadius*.5,smoothstep(.0,.68,farShade));
    if(studio){
      // Estimate separation by testing a second, deeper shadow plane.
      // Keep a small kernel at the feet and spread it under tall canopies.
      vec3 distant=shadowCoord.xyz-vec3(0.,0.,.62/36.);
      vec2 h2=4.*texel;
      float high=1.-.25*(
        texture(shadowMap,distant+vec3(h2,0.))+
        texture(shadowMap,distant-vec3(h2,0.))+
        texture(shadowMap,distant+vec3(h2.x,-h2.y,0.))+
        texture(shadowMap,distant+vec3(-h2.x,h2.y,0.)));
      stepUV=texel*(1.06+shadowRadius*(.226*smoothstep(.02,.95,farShade)+.407*smoothstep(.02,.95,high)));
    }
    const float weights[5]=float[5](.075,.245,.36,.245,.075);
    shadow=0.;
    for(int row=0;row<5;row++){
      for(int col=0;col<5;col++){
        vec2 offset=vec2(float(col-2),float(row-2))*stepUV;
        shadow+=weights[row]*weights[col]*texture(shadowMap,
          vec3(shadowCoord.xy+offset,shadowCoord.z));
      }
    }
  `+chunk.slice(end+') * 0.2;'.length);
}
const stable=filter();
export function softenShadows(source:string){
  return source.replace('#include <shadowmap_pars_fragment>',stable);
}
