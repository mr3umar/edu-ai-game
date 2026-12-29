import * as T from 'three';
import {sunlight} from '../daylight';
import {studio} from './look';

// Use the same sun as the cached scene. Only the 30 moving leaves need
// this pass, so the landscape and the reflection can stay cached.
export function shadeFronds(material:T.MeshBasicMaterial){
  material.onBeforeCompile=shader=>{
    shader.uniforms.studio=studio;
    shader.uniforms.frondSun={value:sunlight};
    shader.vertexShader='varying vec3 frondNormal,frondEye;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      mat3 basis=mat3(modelMatrix)*mat3(instanceMatrix);
      vec3 scale2=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
      frondNormal=normalize(basis*(normal/max(scale2,vec3(.00001))));
      frondEye=cameraPosition-(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
    `);
    shader.fragmentShader='uniform bool studio;uniform vec3 frondSun;varying vec3 frondNormal,frondEye;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      if(studio){
        vec3 n=normalize(frondNormal),eye=normalize(frondEye);
        float facing=dot(n,frondSun);
        float back=max(0.,-facing);
        float rim=pow(1.-clamp(abs(dot(n,eye)),0.,1.),2.4);
        float wrap=smoothstep(-.36,.96,facing);
        vec2 q=vMapUv;
        float u=abs(q.x-.5),v=q.y;
        float phase=(v-.46*u-.27*u*u)*6.5;
        float rib=abs(fract(phase+.5)-.5);
        float blur=max(.022,fwidth(phase));
        float vein=(1.-smoothstep(.0,blur+.035,rib))*(1.-smoothstep(.18,.46,u));
        float mid=1.-smoothstep(.003,.012+fwidth(q.x),u);
        vec3 tint=vec3(.55,.70,.68)+wrap*vec3(.64,.49,.34)+back*vec3(.42,.30,.03);
        outgoingLight*=tint;
        outgoingLight+=vec3(.64,.71,.24)*(.33*rim+.17*mid+.095*vein)*(.32+.68*v);
        outgoingLight+=vec3(.98,.94,.68)*.19*pow(max(dot(n,normalize(eye+frondSun)),0.),14.);
      }
      #include <opaque_fragment>`);
  };
}

// Mip-filtered mineral texture. Sample different scales in world space so
// neighboring pebbles don't share identical markings.
export const sandstone=`
  vec2 stoneUV=probePosition.xz+probePosition.y*vec2(.36,.77);
  vec3 mineral=texture2D(map,stoneUV*1.97).rgb;
  float flour=texture2D(map,stoneUV*.57).g;
  float vein=sin(stoneUV.x*15.+stoneUV.y*24.+flour*12.+mineral.r*5.);
  float seam=smoothstep(.78,1.,vein)*(1.-smoothstep(.025,.22,fwidth(vein)));
  diffuseColor.rgb*=clamp(vec3(1.)+.65*(mineral-vec3(.86,.84,.81))+
    .48*(flour-.84)+vec3(.05,.045,.035)*seam,vec3(.76),vec3(1.18));
`;

export function shoreFinish(material:T.MeshStandardMaterial){
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        float damp=0.,polish=0.;
        if(studio){
          ${sandstone}
          polish=smoothstep(.69,.98,mineral.g*.62+flour*.38);
          float shore=probePosition.y+.12+.018*(flour-.75)+.012*sin(stoneUV.x*16.);
          damp=1.-smoothstep(.01,.145,shore);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.59,.47),.27);
          diffuseColor.rgb*=mix(vec3(1.08,1.026,1.02),vec3(.49,.61,.63),damp);
        }`)
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        if(studio)roughnessFactor=mix(.68-.23*polish,.215,damp);`);
  };
}
