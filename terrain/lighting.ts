import {studio,printGrade} from './studio/look';
import {filmGrade} from './cinematic';
import * as T from 'three';

// Composite the stationary landscape once per camera change. Preserve depth
// so the animated water can pass behind individual blades and rocks.
export function createLandscapePass(camera:T.PerspectiveCamera,clock:{value:number},cinematic:{value:boolean},sunMatrix:T.Matrix4) {
  const depthTexture=new T.DepthTexture(1,1);
  const target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture});
  const scene=new T.Scene();
  const focus={value:4};
  const sunDepth={value:null as T.DepthTexture|null};
  const material=new T.ShaderMaterial({
    uniforms:{
      sunDepth,sunMatrix:{value:sunMatrix},focus,studio,cinematic,clock,eyeMatrix:{value:camera.matrixWorld},inverseLens:{value:camera.projectionMatrixInverse},base:{value:target.texture}, depthMap:{value:depthTexture},
      near:{value:camera.near}, far:{value:camera.far},
    },
    vertexShader:`
      varying vec2 screen;
      void main(){ screen=uv; gl_Position=vec4(position.xy,0.,1.); }`,
    fragmentShader:`
      varying vec2 screen;
      uniform sampler2D base,depthMap;
      uniform bool cinematic,studio;
      ${printGrade}
      ${filmGrade}
      uniform float near,far,clock,focus;
      uniform mat4 eyeMatrix,inverseLens,sunMatrix;
      uniform highp sampler2DShadow sunDepth;
      // Integrate lit air along the visible ray up to the first opaque surface.
      float shafts(vec3 world){
        vec3 ray=world-cameraPosition;
        float reach=min(length(ray),13.);
        vec3 stepRay=normalize(ray)*(reach/12.);
        vec3 samplePoint=cameraPosition+.5*stepRay;
        float sum=0.;
        for(int i=0;i<12;i++){
          vec3 uv=(sunMatrix*vec4(samplePoint,1.)).xyz;
          float height=1.-smoothstep(1.1,4.7,samplePoint.y);
          float light=texture(sunDepth,clamp(uv,vec3(.001),vec3(.999)));
          sum+=light*height*smoothstep(.18,.62,samplePoint.y);
          samplePoint+=stepRay;
        }
        return sum*reach/144.;
      }
      float distanceAt(float z){return near*far/(far-z*(far-near));}
      void main(){
        float z=texture2D(depthMap,screen).r;
        gl_FragDepth=z;
        vec3 c=texture2D(base,screen).rgb;
        if(z<1.){
          float d=distanceAt(z);
          vec2 size=vec2(textureSize(base,0));
          vec2 tap=vec2(.42,.42)/size;
          vec3 soft=(texture2D(base,screen+tap).rgb+texture2D(base,screen-tap).rgb+texture2D(base,screen+vec2(tap.x,-tap.y)).rgb+texture2D(base,screen-vec2(tap.x,-tap.y)).rgb)*.25;
          // Smooth high-contrast silhouettes while retaining fine mineral grain.
          float edgeContrast=length(c-soft)/(.18+length(c));
          c=mix(c,soft,studio?mix(.13,.56,smoothstep(.075,.43,edgeContrast)):.29);
          // Defocus in reciprocal depth. Keep a broad focal band on the path,
          // isolate blossoms at close range and leave the overhead map sharp.
          if(cinematic && focus<15.){
            float close=1.-smoothstep(1.,3.4,focus);
            float error=abs(1./max(.25,d)-1./max(.25,focus));
            float coc=smoothstep(.16-.12*close,.56+.38*close,error);
            float radiusPx=coc*min(5.,size.y*.0055);
            if(radiusPx>.35){
              vec3 sum=c*.65;
              float weights=.65;
              vec2 dir=vec2(1.,0.);
              for(int j=0;j<12;j++){
                vec2 st=screen+dir*radiusPx*sqrt((float(j)+.5)/12.)/size;
                float neighbour=distanceAt(texture2D(depthMap,st).r);
                // Exclude nearer silhouettes from the blurred background.
                float w=smoothstep(.65,.94,neighbour/d);
                sum+=texture2D(base,st).rgb*w;
                weights+=w;
                dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
              }
              c=mix(c,sum/weights,smoothstep(.35,1.4,radiusPx));
            }
          }
          vec2 radius=clamp(.115*size.y/d,4.,42.)/size;
          float blocked=0.;
          // Sample each direction in pairs to avoid darkening flat slopes.
          vec2 v=vec2(.14,.04);
          for(int i=0;i<8;i++){
            vec2 delta=v*radius;
            float a=d-distanceAt(texture2D(depthMap,screen+delta).r);
            float b=d-distanceAt(texture2D(depthMap,screen-delta).r);
            float w=1.-smoothstep(.11,.5,max(abs(a),abs(b)));
            blocked+=smoothstep(.003,.065,a+b)*w;
            v=mat2(.362,.932,-.932,.362)*v*(1.+1./float(i+1));
          }
          // Wider neighbourhood for grounding the feet, posts and shoreline.
          float contact=0.;
          vec2 ring=vec2(1.,0.);
          for(int i=0;i<6;i++){
            vec2 offset=ring*radius*1.7;
            float a=d-distanceAt(texture2D(depthMap,screen+offset).r);
            float b=d-distanceAt(texture2D(depthMap,screen-offset).r);
            contact+=smoothstep(.016,.18,a+b)*(1.-smoothstep(.26,.79,max(abs(a),abs(b))));
            ring=mat2(.866,.5,-.5,.866)*ring;
          }
          if(cinematic){
            // Retain crisp contacts while softening broader ambient shade.
            c*=exp(-blocked*vec3(.092,.095,.093)-contact*vec3(.027,.03,.034));
          }else c*=exp(-blocked*vec3(.071,.079,.084)-contact*vec3(.037,.045,.052));
          // Slow moving pools of warm sunlight, anchored in world space.
          vec4 view=inverseLens*vec4(screen*2.-1.,z*2.-1.,1.);
          vec3 world=(eyeMatrix*vec4(view.xyz/view.w,1.)).xyz;
          vec2 p=world.xz+vec2(.82,.13)*world.y;
          float drift=clock*.19;
          float veil=sin(p.x*1.7+sin(p.y*1.55+drift)+drift)+cos(p.y*2.1-p.x*.47-drift*.71);
          float warmth=smoothstep(-.5,1.8,veil)*(1.-smoothstep(8.,22.,d));
          if(cinematic){
            vec2 leaf=world.xz-vec2(.82,.13)*world.y;
            float patches=canopyNoise(leaf*1.18+vec2(.13*sin(drift),.08*cos(drift)));
            float flecks=canopyNoise(leaf*4.1+vec2(.13*sin(drift*2.),.16*cos(drift)));
            float sunlit=smoothstep(.38,.78,patches*.71+flecks*.29);
            float nearField=1.-smoothstep(10.,24.,d);
            c*=mix(vec3(1.),mix(vec3(.94,.958,.997),vec3(1.17,1.115,1.06),sunlit),nearField);
            c+=vec3(.018,.011,.005)*sunlit*nearField;
          }else{
          c*=mix(vec3(.98,.99,1.),vec3(1.105,1.063,1.012),warmth);
          c+=vec3(.018,.011,.005)*warmth;
          }
          float grey=dot(c,vec3(.2126,.7152,.0722));
          if(!cinematic)c=mix(vec3(grey),c,1.085)*vec3(1.055,1.012,1.);
          // A small halo around the brightest sunlit edges.
          vec2 spread=vec2(3.5)/size;
          vec3 radiance=vec3(0.);
          for(int j=0;j<6;j++){
            vec3 sampleLight=texture2D(base,screen+ring*spread).rgb;
            radiance+=min(max(sampleLight-.84,vec3(0.)),vec3(1.5));
            ring=mat2(.5,.866,-.866,.5)*ring;
          }
          if(studio){
            float air=1.-exp(-.011*max(0.,d-10.));
            c=mix(c,vec3(.48,.72,.9),min(.22,air));
            float mist=shafts(world)*(1.-smoothstep(12.,18.,focus));
            c+=vec3(.047,.035,.017)*mist;
            c+=radiance*vec3(.035,.027,.018);
            c=studioPrint(c,screen);
          }else if(cinematic){
            c+=radiance*vec3(.022,.018,.013);
            c=gradeCove(c,screen);
          }else{
          c+=radiance*vec3(.015,.012,.008);
          // Ease back bright paving and pale wood without darkening the shade.
          float exposure=mix(1.045,.93,smoothstep(.12,.86,grey));
          c=pow(max(c,vec3(0.)),vec3(1.035))*exposure;
          vec3 peak=max(c-.55,vec3(0.));
          c=min(c,vec3(.55))+.45*(1.-exp(-peak/.45));
          }
        }
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  });
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),material);
  quad.frustumCulled=false;
  quad.renderOrder=-2;
  scene.add(quad);
  return {scene,target,focus,sunDepth};
}
