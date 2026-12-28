import {fishMirror,flexTail,poolWaves} from './pool-optics';
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const surface=-.12;
const {sin,cos,PI}=Math;

// Model along +X so the tail and paired fins can flex together in one draw.
function goldfish(gold:string,phase:number,rings:T.Vector3[],waveTime:{value:number}){
  const pieces:T.BufferGeometry[]=[];
  function shape(color:string,x:number,y:number,z:number,w:number,h:number,d:number,tilt=0,flare=0){
    const g=new T.SphereGeometry(1,20,12);
    const p=g.attributes.position, colors=[];
    for(let i=0;i<p.count;i++){
      const u=p.getX(i),v=p.getY(i);
      const c=new T.Color(color);
      if(!pieces.length){
        const taper=1+.34*u;
        p.setY(i,v*taper);
        p.setZ(i,p.getZ(i)*taper);
        c.lerp(new T.Color('#fff2ae'),T.MathUtils.smoothstep(-v,.02,.85)*.93);
        c.lerp(new T.Color('#ed5114'),T.MathUtils.smoothstep(v,.2,1)*.62);
      }
      colors.push(c.r,c.g,c.b);
    }
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    g.scale(w,h,d).rotateZ(tilt).rotateY(flare).translate(x,y,z);
    g.computeVertexNormals();
    pieces.push(g);
  }
  shape(gold,0,0,0,.165,.083,.066);
  shape('#ff9631',-.045,.078,0,.066,.026,.009,-.32);
  for(const side of [-1,1]){
    shape('#ff8526',-.198,side*.03,0,.082,.029,.013,-side*.51);
    shape('#ffd56a',-.216,side*.052,0,.062,.013,.014,-side*.54);
    shape('#ffbc43',.002,-.02,side*.074,.061,.015,.025,.43,side*.55);
    shape('#ffeeb5',.103,.02,side*.053,.023,.024,.011);
    shape('#392031',.106,.021,side*.061,.016,.018,.008);
    shape('#fffbea',.112,.028,side*.068,.005,.005,.003);
  }
  const time={value:phase};
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.34,metalness:.06});
  material.onBeforeCompile=s=>{
    s.uniforms.swim=time;
    s.uniforms.time=waveTime;
    s.uniforms.impacts={value:rings};
    s.vertexShader=`
      uniform float swim,time;
      uniform vec3 impacts[2];
      varying vec3 poolPos;
      ${poolWaves}
    `+s.vertexShader.replace('#include <begin_vertex>',`
      ${flexTail}
      poolPos=(modelMatrix*vec4(transformed,1.)).xyz;
    `).replace('#include <project_vertex>',`
      // Apparent depth from Snell's law, then bend the ray at the wave face.
      vec3 apparent=poolPos;
      float submersion=max(0.,-.12-poolPos.y);
      if(submersion>0.){
        vec3 sight=normalize(cameraPosition-poolPos);
        float cosine=max(.03,sight.y);
        float ratio=cosine/sqrt(1.333*1.333-1.+cosine*cosine);
        apparent.y+=submersion*(1.-ratio);
        vec2 intercept=poolPos.xz+sight.xz*(submersion*ratio/cosine);
        vec2 slope=waveNormal(intercept).xz;
        slope+=rippleSlope(intercept,impacts[0])+rippleSlope(intercept,impacts[1]);
        apparent.xz+=slope*submersion*.45;
      }
      vec4 mvPosition=viewMatrix*vec4(apparent,1.);
      gl_Position=projectionMatrix*mvPosition;
    `);
    s.fragmentShader='varying vec3 poolPos;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      float depth=max(0.,-.12-poolPos.y);
      float wet=smoothstep(0.,.06,depth);
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.86,.94,.96)+vec3(.018,.12,.14),wet);
      diffuseColor.a=1.-.48*smoothstep(.01,.36,depth);
      #include <opaque_fragment>
    `);
  };
  material.transparent=true;
  const mesh=new T.Mesh(mergeGeometries(pieces),material);
  mesh.rotation.order='YXZ';
  return {mesh,time,phase};
}

export function addGoldfish(scene:T.Scene,splash:(point:T.Vector3)=>void){
  const rings=[new T.Vector3(0,0,10),new T.Vector3(0,0,10)];
  const waveTime={value:0};
  const shadows=Array.from({length:3},()=>new T.Vector4());
  const school=['#ff9816','#ff6712','#ffbe18'].map((color,i)=>{
    const fish=goldfish(color,i*2.2,rings,waveTime);
    fish.mesh.scale.setScalar([1.26,1.02,.88][i]);
    scene.add(fish.mesh);
    return fish;
  });
  const mirror=fishMirror(school[0].mesh,school[0].time);
  const drops=new T.InstancedMesh(new T.SphereGeometry(1,8,6),
    new T.MeshBasicMaterial({color:'#dcffff',transparent:true,opacity:.82,depthWrite:false}),14);
  drops.frustumCulled=false;
  drops.renderOrder=1;
  scene.add(drops);
  const dummy=new T.Object3D();
  let previous=0;
  function update(t:number){
    const dt=t-previous;
    previous=t;
    waveTime.value=t*.47;
    for(const ring of rings)ring.z+=dt;
    // The lead fish traverses one oval every 13 seconds. Add a burst
    // of speed centred on the apex, with the same heading at the wrap.
    const elapsed=(t+3)%13-6.5;
    const u=T.MathUtils.clamp(elapsed/.76,0,1);
    const burst=T.MathUtils.clamp((elapsed+.28)/1.32,0,1);
    const baseRate=(2*PI-1.08)/13;
    const leadAngle=(elapsed-.38)*baseRate+1.08*(burst*burst*(3-2*burst)-.5);
    const leadRate=baseRate+1.08*6*burst*(1-burst)/1.32;
    school.forEach(({mesh,time,phase},i)=>{
      const rate=[leadRate,-.51,.58][i];
      const angle=i===0 ? leadAngle : phase+t*rate;
      const x=[-.12,-.25,.05][i]+(.95-.1*i)*sin(angle);
      // Keep the leaping lane in open water in front of the lily pads.
      const z=[-.32,-1.46,-.86][i]+.23*cos(angle)+.16*x;
      const dx=(.95-.1*i)*cos(angle)*rate,dz=-.23*sin(angle)*rate+.16*dx;
      let pitch=.05*sin(t*2+phase);
      let height=-.117-.018*i+.019*sin(phase+t*2);
      if(i===0){
        // Round the submerged launch and dive into the ballistic arc.
        const edge=Math.min(elapsed,.76-elapsed);
        if(edge>=0)height=4*.69*u*(1-u);
        else if(edge>-.09)height*=1-(1+edge/.09)**2;
        const slope=Math.atan2(4*.69*(1-2*u)/.76,Math.hypot(dx,dz));
        pitch=T.MathUtils.lerp(pitch,slope,T.MathUtils.smoothstep(edge,-.31,0));
        if(elapsed>=0&&elapsed<dt)rings[0].set(x,z,0);
        if(elapsed>=.76&&elapsed-.76<dt){
          rings[1].set(x,z,0);
          splash(mesh.position.set(x,surface,z));
        }
      }
      mesh.position.set(x,surface+height,z);
      mesh.rotation.y=Math.atan2(-dz,dx);
      mesh.rotation.z=pitch;
      shadows[i].set(x,mesh.position.y,z,mesh.rotation.y);
      time.value=phase+t*9+u*PI*2*(i===0?1:0);
    });
    const impact=rings[1],age=impact.z;
    drops.visible=age<.55;
    if(!drops.visible)return;
    for(let i=0;i<drops.count;i++){
      const a=i*2.4,r=age*(.46+.34*sin(i*4));
      const h=age*(1.98+.65*cos(i*7)-4.9*age);
      dummy.position.set(impact.x+r*cos(a),surface+h,impact.y+r*sin(a));
      const size=h>0?.014*(1-age/.55):0;
      dummy.scale.set(size,size*1.65,size);
      dummy.updateMatrix();
      drops.setMatrixAt(i,dummy.matrix);
    }
    drops.instanceMatrix.needsUpdate=true;
  }
  update(0);
  return {update,rings,mirror,shadows};
}
