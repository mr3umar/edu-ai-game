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
vec4 studioBounce(vec3 point,vec3 n,bool explorer){
  vec3 q=point+n*.115;
  vec2 p=vec2(q.x,-q.z)/16.+.5;
  float h=clamp((q.y+.4)*5.-.5,0.,31.);
  vec3 low=studioLayer(p,floor(h)),high=studioLayer(p,ceil(h));
  vec3 bounce=mix(low,high,fract(h));
  vec2 uv=vec2(point.x,-point.z)/26.+.5;
  vec4 ground=texture2D(studioAtlas,clamp(uv,.001,.999)*vec2(1.,2./3.));
  // The ground atlas stores irradiance on the terrain itself. Moving
  // clothing samples only the 3D light volume, even close to the floor.
  float turf=explorer?0.:(1.-smoothstep(.48,.95,point.y))*smoothstep(.32,.9,n.y);
  float facingFloor=smoothstep(-.6,.94,-n.y);
  // Preserve the local hue measured by Cycles. Neutral light stays neutral,
  // while grass, paving and timber spill more color onto adjacent surfaces.
  float energy=dot(bounce,vec3(.2126,.7152,.0722));
  vec3 spill=max(vec3(0.),mix(vec3(energy),bounce,1.08));
  vec3 reflected=spill*mix(.64,1.29,facingFloor);
  float visibility=clamp((ground.a-.35)/.65,0.,1.);
  return vec4(mix(reflected,1.5*ground.rgb*ground.rgb,turf),mix(1.,visibility,turf));
}`;

export function studioLighting(key:T.DirectionalLight,fill:T.DirectionalLight,scene:T.Scene){
  key.color.set('#ffe4c7');
  key.intensity=5.35;
  key.shadow.radius=10;
  key.shadow.intensity=.965;
  fill.color.set('#d6e8ff');
  fill.intensity=.56;
  scene.environmentIntensity=.43;
}

// Keep a linear response through the midtones and a continuous slope at
// the knee. A rational shoulder retains detail in very bright reflections.
export const printGrade=`
vec3 studioShoulder(vec3 c){
  vec3 excess=max(c-.46,vec3(0.));
  return min(c,vec3(.46))+.54*excess/(.54+excess);
}
vec3 studioPrint(vec3 rgb,vec2 uv){
  vec3 c=max(rgb,vec3(0.));
  float y=dot(c,vec3(.213,.715,.072));
  float low=1.-smoothstep(.025,.34,y);
  // Add midtone contrast below the shoulder without crushing dark detail.
  float contrast=mix(.81,1.035,smoothstep(.018,.43,y));
  float chroma=(max(max(c.r,c.g),c.b)-min(min(c.r,c.g),c.b))/max(y,.01);
  float vibrance=.078*(1.-smoothstep(.48,1.42,chroma));
  c=max(vec3(0.),mix(vec3(y),c,1.+vibrance))*contrast;
  c*=mix(vec3(1.025,1.012,1.),vec3(.945,.968,1.04),low);
  c+=vec3(.002,.0025,.004)*low;
  c*=1.035-.066*smoothstep(.08,.48,dot(uv-.5,uv-.5));
  float hi=max(max(c.r,c.g),c.b);
  vec3 preserve=c*(studioShoulder(vec3(hi)).r/max(hi,.0001));
  return mix(preserve,studioShoulder(c),.62);
}`;

// The explorer bypasses the landscape pass. Apply the curve before sRGB
// conversion, once per shared material, without grading the shadow proxy.
export function gradeExplorer(root:T.Object3D){
  const seen=new Set<T.Material>();
  root.traverse(obj=>{
    if(!(obj instanceof T.Mesh) || !obj.material.isMeshStandardMaterial || seen.has(obj.material))return;
    const mat:T.MeshStandardMaterial=obj.material;
    seen.add(mat);
    mat.userData.explorer=true;
    const compile=mat.onBeforeCompile,key=mat.customProgramCacheKey();
    mat.customProgramCacheKey=()=>key+'-explorer';
    mat.onBeforeCompile=(shader,renderer)=>{
      compile.call(mat,shader,renderer);
      shader.uniforms.coatDye={value:mat.userData.coat ? .87 : 1};
      // illuminate() binds the shared studio switch.
      shader.fragmentShader=printGrade+'\nuniform float coatDye;\n'+shader.fragmentShader
        .replace('#include <color_fragment>',`
          #include <color_fragment>
          if(studio)diffuseColor.rgb*=coatDye;`)
        .replace('#include <opaque_fragment>',`
        if(studio){
          #if NUM_DIR_LIGHTS > 0
            // Restrict the warm edge to the side facing the morning sun.
            float edgeLight=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
            float facingSun=smoothstep(.02,.75,dot(normal,directionalLights[0].direction));
            outgoingLight+=vec3(.16,.125,.078)*edgeLight*edgeLight*facingSun;
          #endif
          outgoingLight=studioPrint(outgoingLight,vec2(.5));
        }
        #include <opaque_fragment>`);
    };
  });
}
