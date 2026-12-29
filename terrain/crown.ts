import {thinSurface} from './studio/transmission';
import {lavenderLeaf} from './leaf/lavender';
import * as T from 'three';
import {sunlight} from './daylight';

// A continuous, rounded cross-section from petiole to tip. The veins follow
// the fold of the surface, including the underside seen from the balcony.
function blade(arch:number,drop:number,twist:number){
  const sides=56,rows=64;
  const xyz:number[]=[],uv:number[]=[],tones:number[]=[],indices:number[]=[];
  for(let j=0;j<=rows;j++){
    const t=.5-.5*Math.cos(Math.PI*j/rows);
    const width=Math.pow(4*t*(1-t),.58)*(1.06-.18*t);
    for(let k=0;k<sides;k++){
      const a=2*Math.PI*k/sides,u=Math.cos(a),v=Math.sin(a);
      const x=.5*u*width;
      const rib=Math.exp(-u*u*300);
      const phase=5.5*(t-.18*Math.abs(u)**1.33)+.046*u;
      const lateral=Math.exp(-55*(phase-Math.round(phase))**2)*(1-u*u);
      const roll=width*(.051*v-.122*u*u+.012*v*rib+.006*v*lateral);
      const y=arch*Math.sin(Math.PI*t)-drop*t*t+roll+twist*x*t;
      xyz.push(x+.032*Math.sin(t*6.28),y,t);
      uv.push(.5+.5*u,t);
      const edge=Math.abs(u)**12;
      const shade=.58+.48*Math.sqrt(t)+.12*edge+.13*rib+.07*lateral;
      tones.push(shade+.08*edge,shade,shade-.09*edge);
      if(j){
        const i=j*sides+k,next=j*sides+(k+1)%sides;
        indices.push(i-sides,next-sides,i,next-sides,next,i);
      }
    }
  }
  const g=new T.BufferGeometry();
  for(const [name,array] of Object.entries({position:xyz,uv,color:tones}))
    g.setAttribute(name,new T.Float32BufferAttribute(array,name==='uv'?2:3));
  g.setIndex(indices);
  g.computeVertexNormals();
  for(let k=0;k<sides;k++){
    g.attributes.normal.setXYZ(k,0,0,-1);
    g.attributes.normal.setXYZ(rows*sides+k,0,0,1);
  }
  return g;
}

function crownMaterial(){
  const material=new T.MeshStandardMaterial({roughness:.57,vertexColors:true});
  material.userData.studioHeight='detail*(.008*rib+.0035*vein-.002*groove-.003*crease)';
  material.onBeforeCompile=shader=>{
    shader.uniforms.crownSun={value:sunlight};
    shader.vertexShader='varying vec2 crownUV;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n crownUV=uv;');
    shader.fragmentShader='uniform vec3 crownSun; varying vec2 crownUV;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        float u=crownUV.x*2.-1., t=crownUV.y;
        float phase=5.5*(t-.18*pow(abs(u),1.33))+.046*u;
        float aa=max(.014,fwidth(phase));
        float vein=1.-smoothstep(.012,.045+aa,abs(fract(phase+.5)-.5));
        float groove=1.-smoothstep(.01,.05+aa,abs(fract(phase+.61)-.5));
        float rib=1.-smoothstep(.006,.025+fwidth(u),abs(u));
        float detail=(1.-smoothstep(.22,.74,aa))*sin(3.14159*t);
        float sheen=pow(abs(u),8.);
        diffuseColor.rgb*=1.+detail*((.26*vein-.44*groove)*(1.-u*u)+.34*rib);
        float crease=1.-smoothstep(.01,.045+fwidth(u),abs(u-.055));
        diffuseColor.rgb*=1.-.29*crease*detail;
        diffuseColor.rgb+=vec3(.105,.091,.04)*detail*rib;
      `).replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        if(studio)roughnessFactor+=.09-.13*detail*(rib+.7*vein)-.08*sheen;
      `).replace('#include <opaque_fragment>',`
        vec3 n=normalize(normal);
        float incident=dot(n,mat3(viewMatrix)*crownSun);
        float rim=pow(1.-clamp(dot(n,normalize(vViewPosition)),0.,1.),2.);
        float transmit=max(0.,-incident)*(.22+.44*sheen+.18*t);
        vec3 tint=sqrt(max(diffuseColor.rgb,vec3(0.)));
        outgoingLight+=tint*vec3(1.,.93,.57)*(.22*rim+.13*sheen+transmit*.53);
        outgoingLight+=vec3(.15,.12,.06)*smoothstep(.0,.8,incident)*rim;
        #include <opaque_fragment>`);
  };
  return thinSurface(material,'(.21+.79*sheen+.23*t)*(1.-.52*rib)');
}

export function crown(root:T.Group){
  const mat=crownMaterial();
  const shapes=[blade(.195,.37,.14),blade(.176,.28,-.17),blade(.22,.16,.095)];
  const groups=shapes.map(shape=>{
    const mesh=new T.InstancedMesh(shape,mat,24);
    mesh.count=0;
    mesh.name='Treehouse canopy';
    root.add(mesh);
    return mesh;
  });
  const pose=new T.Object3D();
  const palette=['#a9d672','#73b882','#53ad8c','#c9df75','#c59ade','#a881ce','#e5b4d5','#69b9a2'];
  function leaf(kind:number,x:number,y:number,z:number,yaw:number,length:number,width:number,pitch:number,bank:number,hue:number){
    const mesh=groups[kind];
    pose.position.set(x,y,z);
    pose.rotation.set(pitch,yaw,bank,'YXZ');
    pose.scale.set(width,length,length);
    pose.updateMatrix();
    mesh.setMatrixAt(mesh.count,pose.matrix);
    mesh.setColorAt(mesh.count++,new T.Color(palette[hue]));
  }
  // Downturned outer fans, leaving the front of each lantern open.
  for(const side of [-1,1]){
    const x=side*1.87,y=4.18+.055*side;
    for(let j=0;j<7;j++){
      const a=side*(.31+j*.76);
      const len=2.28+.22*Math.sin(3.6*j+side);
      leaf(0,x,y,-.19,a,len,1.94+.16*Math.cos(j),j>=5?-.31:j===0?-.105:.02,.08*side*Math.cos(j),
        j===0?(side<0?5:4):[1,0,2,3,1,7,2][j]);
    }
    for(let j=0;j<5;j++){
      leaf(1,x,y+.36,-.39,side*(.55+j*1.12),2.36,2.06,j===4?-.19:-.04,.105*side,[7,0,3,1,2][j]);
    }
  }
  // The two lavender leaves frame the doorway. Keep the centre seam high
  // so the hanging light and the landing stay clear from the approach.
  leaf(0,-.26,4.78,.08,-.48,2.87,2.41,-.054,-.11,4);
  root.add(lavenderLeaf());
  for(let j=0;j<7;j++){
    const a=1.06+j*.69;
    leaf(1,0,4.71,-.24,a,3.05+.15*Math.cos(3*j),2.58,.015,.095*Math.sin(j),[1,0,7,3,0,1,2][j]);
  }
  for(let j=0;j<8;j++){
    const a=.12+j*Math.PI/4;
    leaf(2,.09,5.02,-.48,a,2.6+.19*Math.cos(j*2),2.14,-.068,.08*Math.sin(a),[1,0,3,7,1,3,0,2][j]);
  }
}
