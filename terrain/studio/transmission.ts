import type {MeshStandardMaterial} from 'three';

// The material supplies its own thickness estimate in the fragment shader.
// Leave opaque vegetation (moss, stems and bark) on its ordinary lighting path.
export function thinSurface<T extends MeshStandardMaterial>(material:T,thinness:string,petal=false){
  material.userData.petal=petal;
  material.userData.thinness=thinness;
  return material;
}

export function transmitSun(thinness:string,petal:boolean){
  return `
  #if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF) && NUM_DIR_LIGHT_SHADOWS > 0
    if(studio){
      // Test just beyond the leaf's own shell, in the same 36 m light frustum
      // as the contact filter. Overlapping leaves still block the sun.
      vec3 samplePos=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;
      float membrane=clamp(${thinness},0.,1.);
      samplePos.z-=mix(.145,.046,membrane)/36.;
      vec2 texel=1.65/vec2(textureSize(directionalShadowMap[0],0));
      float sunlight=.25*(
        texture(directionalShadowMap[0],samplePos+vec3(texel,0.))+
        texture(directionalShadowMap[0],samplePos-vec3(texel,0.))+
        texture(directionalShadowMap[0],samplePos+vec3(texel.x,-texel.y,0.))+
        texture(directionalShadowMap[0],samplePos+vec3(-texel.x,texel.y,0.)));
      vec3 L=directionalLights[0].direction;
      vec3 V=normalize(vViewPosition);
      float grazing=1.-clamp(dot(normal,V),0.,1.);
      float nl=dot(normal,L);
      float forward=pow(max(0.,dot(-L,V)),3.);
      float back=smoothstep(-.24,.84,-nl);
      vec3 pigment=sqrt(max(vec3(0.),diffuseColor.rgb));
      // Retain a little of each plant's painted rim. In shade the baked
      // diffuse light carries most of the color, even on paper-thin petals.
      vec3 litSurface=totalDiffuse+totalSpecular+totalEmissiveRadiance;
      outgoingLight=mix(litSurface,outgoingLight,.19+.26*sunlight);
      float edge=grazing*grazing;
      float wrap=smoothstep(-.68,.5,nl);
      float scatter=back*(.18+.59*membrane)*(.78+.68*forward);
      vec3 tint=${petal?'vec3(1.,.83,.57)':'mix(vec3(1.,.91,.81),vec3(1.,1.,.37),smoothstep(.0,.27,pigment.g-pigment.r))'};
      // Fine nap on leaves, a narrower silky reflection on flower petals.
      float nap=${petal?'edge*edge*.19':'edge*.24'};
      vec3 sheen=mix(pigment,vec3(1.,.96,.72),.38)*nap*wrap;
      vec3 transmitted=pigment*tint*(scatter+membrane*(.095+.27*edge));
      outgoingLight+=sunlight*(transmitted+sheen);
    }
  #endif
  #include <opaque_fragment>`;
}
