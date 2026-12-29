import {studio} from './studio/look';
import * as T from 'three';

export function gust(t:number,x:number,z:number){
  const phase=.86*t-.74*x-.33*z;
  return .64*Math.sin(phase)+.26*Math.sin(1.74*phase+.38*z)+.1*Math.sin(2.4*t+.65*x);
}

// A single stamped wing per side, hinged along the thorax. The painted
// scales, border and eyespots are clipped by the actual lobed outline.
function wing(color:string,tip:string){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const c=canvas.getContext('2d')!;
  c.beginPath();c.moveTo(9,136);
  c.bezierCurveTo(24,88,188,-24,233,18);
  c.bezierCurveTo(260,53,206,119,150,142);
  c.bezierCurveTo(230,209,140,267,85,241);
  c.bezierCurveTo(47,225,18,180,9,136);c.closePath();
  const g=c.createRadialGradient(0,139,10,0,139,233);
  g.addColorStop(0,'#56354a');g.addColorStop(.46,color);g.addColorStop(.85,tip);g.addColorStop(1,'#633458');
  c.fillStyle=g;c.fill();c.clip();c.strokeStyle='#492f52';c.lineWidth=23;c.stroke();
  c.lineWidth=3;c.strokeStyle='#452e5366';
  for(const [x,y] of [[220,14],[237,56],[201,107],[158,143],[181,199],[110,248],[70,242]]){
    c.beginPath();c.moveTo(12,137);c.quadraticCurveTo(x*.62,136+(y-136)*.23,x,y);c.stroke();
  }
  for(const [x,y,r] of [[180,48,16],[201,72,8],[173,99,5],[127,205,12],[91,220,5]]){
    c.fillStyle='#fff3c1';c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  const geo=new T.PlaneGeometry(.105,.129,10,8);
  const p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
    const u=geo.attributes.uv.getX(i);
    p.setXYZ(i,.105*u,.014*u*u,-p.getY(i));
  }
  geo.computeVertexNormals();
  return new T.Mesh(geo,new T.MeshStandardMaterial({map,alphaTest:.42,side:T.DoubleSide,roughness:.77,emissive:color,emissiveIntensity:.12}));
}

export type SunField={sunMatrix:{value:T.Matrix4},sunDepth:{value:T.DepthTexture|null}};
export function addPollinators(scene:T.Scene,flowers:T.Vector3[],sun:SunField){
  const palette=[['#76dbf2','#2483ca'],['#ffbe53','#fb6549'],['#d6a6ff','#9267e7']];
  const ink=new T.MeshStandardMaterial({color:'#40293d'});
  const insects=palette.map(([color,edge],i)=>{
    const root=new T.Group(),right=wing(color,edge),left=right.clone();
    left.scale.x=-1;
    const body=new T.Mesh(new T.SphereGeometry(1,12,8),ink);
    body.scale.set(.008,.008,.044);
    root.add(body,right,left);scene.add(root);
    const [x,z]=[[-5.13,1.35],[-1.94,.5],[2.6,-2.15]][i];
    const nearby=flowers.slice().sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z));
    const perch=nearby[0].clone();perch.y+=.028;
    const sign=i===0?1:-1;
    const pt=(dx:number,dy:number,dz:number)=>perch.clone().add(new T.Vector3(sign*dx,dy,dz));
    const route=new T.CatmullRomCurve3([perch,pt(.12,.34,.02),pt(.37,.62,-.42),pt(.61,.48,-.96),
      pt(.24,.64,-1.34),pt(.05,.48,-.95),pt(-.08,.38,-.27),pt(.03,.18,.09),perch]);
    return {root,right,left,route,perch};
  });
  const dust=new T.BufferGeometry(),count=78;
  const points=new T.Float32BufferAttribute(new Float32Array(count*3),3);
  dust.setAttribute('position',points);
  const motes=new T.Points(dust,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{...sun,studio},
    vertexShader:`varying float shine;
      uniform highp sampler2DShadow sunDepth;
      uniform mat4 sunMatrix;
      uniform bool studio;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(12./max(.6,-p.z),1.,5.);
        vec3 uvz=(sunMatrix*vec4(position,1.)).xyz;
        float lit=texture(sunDepth,clamp(uvz,vec3(.001),vec3(.999)));
        if(studio)gl_PointSize*=.73+.18*lit;
        shine=(studio?.027+.369*lit:1.)*(.26+.23*sin(position.y*9.+position.x*7.))*smoothstep(.65,2.,-p.z)*(1.-smoothstep(5.,11.,-p.z));
      }`,
    fragmentShader:`varying float shine;
      uniform bool studio;
      void main(){
        float r=length(gl_PointCoord-.5);
        float falloff=studio?exp(-18.*r*r)*(1.-smoothstep(.36,.5,r)):1.-smoothstep(.06,.5,r);
        gl_FragColor=vec4(1.,.88,.51,shine*falloff);
      }`
  }));
  motes.frustumCulled=false;scene.add(motes);
  return (t:number)=>{
    insects.forEach(({root,right,left,route,perch},i)=>{
      const period=13.8+2.1*i;
      const age=(t+[2.5,8.2,11.6][i])%period;
      const flight=T.MathUtils.clamp(T.MathUtils.smootherstep(age,.8,period-3),0,1);
      const lift=T.MathUtils.smoothstep(age,.5,1.8)*(1-T.MathUtils.smoothstep(age,period-4,period-2.65));
      const dir=route.getTangentAt(flight);
      root.position.copy(route.getPointAt(flight));
      root.position.x+=lift*.09*gust(t,perch.x,perch.z);
      root.position.y+=lift*.034*Math.sin(t*4.3+i);
      root.rotation.set(lift*dir.y*.38,Math.atan2(-dir.x,-dir.z),lift*.17*Math.sin(3*t+i),'YXZ');
      right.rotation.z=T.MathUtils.lerp(.94+.17*Math.sin(t*2+i),.43+.82*Math.sin(34*t+2*Math.sin(4*t)+i),lift);
      left.rotation.z=-right.rotation.z;
    });
    for(let i=0;i<count;i++){
      const a=i*2.39996,phase=t*(.18+.04*Math.sin(i))+a;
      const x=-1.5+4.3*Math.sin(a),z=-1.65+4.1*Math.cos(a*1.39);
      points.setXYZ(i,x+.36*Math.sin(phase)+.16*gust(t,x,z),.61+2.55*((i*.618)%1)+.18*Math.cos(phase*2),z+.27*Math.cos(phase));
    }
    points.needsUpdate=true;
  };
}

// Wind tips grow from anchored roots. Sharing one instance buffer keeps this
// separate layer inexpensive while the detailed static turf stays cached.
export function windTips(scene:T.Scene,ground:(x:number,z:number)=>number,path:(z:number)=>number){
  const geo=new T.PlaneGeometry(1,1,1,4);
  const p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
    const t=p.getY(i)+.5;
    p.setXYZ(i,p.getX(i)*.008*(1-t*t),t*.08,t*t*.019);
  }
  const islandCount=1400;
  const tips=new T.InstancedMesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide}),islandCount+720);
  tips.material.onBeforeCompile=shader=>{
    shader.uniforms.studio=studio;
    shader.vertexShader='varying float bladeHeight;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      bladeHeight=uv.y;`);
    shader.fragmentShader='uniform bool studio; varying float bladeHeight;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      if(studio){
        vec3 root=vec3(.123,.182,.031);
        vec3 tip=min(outgoingLight,vec3(.329,.443,.085));
        outgoingLight=mix(root,tip,smoothstep(.0,1.,bladeHeight)*.79);
      }
      #include <opaque_fragment>`);
  };
  const tuft=new T.Object3D(),tint=new T.Color();
  const roots=[[-5.35,1.22],[-1.81,1.24],[-5.56,.14],[-2.12,.24],[2.45,-2.02],[3.75,-1.07],[-5.4,2.13]];
  const samples=Array.from({length:tips.count},(_,i)=>{
    // Longer tips follow the same gust as the nearby pollinators. Keep the
    // bend's static grass in the landscape cache as the wind passes through.
    if(i>=islandCount){
      const z=-.455+1.275*((i*.618034)%1);
      const x=path(z)+1.24+.36*((i*.414214)%1);
      const wave=Math.sin(x*26-z*12)*Math.cos(z*22+x*12);
      tips.setColorAt(i,tint.setHSL(.221+.013*wave,.56,.265+.038*wave));
      return {x,z,y:ground(x,z)-.009,a:i*2.39996,size:.98+.22*wave+.12*Math.cos(i)};
    }
    const [cx,cz]=roots[i%roots.length],a=i*2.39996,r=.29*Math.sqrt((i*.4142)%1);
    const x=cx+.71*r*Math.cos(a),z=cz+r*Math.sin(a);
    tips.setColorAt(i,tint.setHSL(.199+.021*Math.sin(i*3),.54,.35+.074*Math.cos(i*.83)));
    return {x,z,y:ground(x,z)-.012,a,size:.78+.28*Math.sin(i*3.7)};
  });
  tips.instanceMatrix.setUsage(T.DynamicDrawUsage);
  scene.add(tips);
  return (t:number)=>{
    samples.forEach(({x,y,z,a,size},i)=>{
      tuft.position.set(x,y,z);
      tuft.scale.setScalar(size);
      tuft.rotation.set(.18*Math.sin(a),a,-.29*gust(t,x,z)+.19*Math.cos(a),'ZXY');
      tuft.updateMatrix();
      tips.setMatrixAt(i,tuft.matrix);
    });
    tips.instanceMatrix.needsUpdate=true;
  };
}
