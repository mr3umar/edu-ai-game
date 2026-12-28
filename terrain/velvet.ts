import * as T from 'three';
import {sunlight} from './daylight';

// Closed cross sections roll the highlights around both faces of the leaf.
export function cushion(blade:boolean){
  const sides=20,rows=blade?22:14;
  const xyz:number[]=[],uv:number[]=[],indices:number[]=[];
  for(let j=0;j<=rows;j++){
    const t=.5-.5*Math.cos(Math.PI*j/rows);
    const width=(4*t*(1-t))**.45*(.64+.52*t);
    for(let k=0;k<sides;k++){
      const a=2*Math.PI*k/sides,u=Math.cos(a),v=Math.sin(a);
      const across=.5*u*width;
      const arch=blade?-.29*Math.sin(Math.PI*t)+.11*t*t:-.13*Math.sin(Math.PI*t)+.085*t*t;
      const fold=(blade?.093:.055)*width*(u*u-1);
      const thickness=(blade?.078:.135)*width*v;
      xyz.push(across,t,arch+fold+thickness);
      uv.push(.5+across,t);
      if(j){
        const i=(j-1)*sides+k,next=(j-1)*sides+(k+1)%sides;
        indices.push(i,i+sides,next,next,i+sides,next+sides);
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(indices);
  g.computeVertexNormals();
  for(let k=0;k<sides;k++){
    g.attributes.normal.setXYZ(k,0,-1,0);
    g.attributes.normal.setXYZ(rows*sides+k,0,1,0);
  }
  return g;
}

// Broad, grazing-angle sheen and warm light diffused through the thinner edges.
export function velvet(options:T.MeshStandardMaterialParameters={}){
  const material=new T.MeshStandardMaterial({roughness:.79,...options});
  material.onBeforeCompile=shader=>{
    shader.uniforms.velvetSun={value:sunlight};
    shader.fragmentShader='uniform vec3 velvetSun;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 lightDir=normalize(mat3(viewMatrix)*velvetSun);
      float incidence=dot(normal,lightDir);
      float grazing=clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.);
      float nap=grazing*grazing*(.34+.66*smoothstep(-.6,.68,incidence));
      vec3 fibreColor=sqrt(max(diffuseColor.rgb,vec3(0.)));
      float wrap=smoothstep(-.56,.54,incidence);
      float transmitted=pow(max(0.,dot(-lightDir,normalize(vViewPosition))),3.);
      outgoingLight+=fibreColor*(vec3(.48,.47,.28)*nap+.035+.055*wrap);
      outgoingLight+=vec3(1.,.87,.39)*fibreColor*transmitted*(.08+.34*grazing);
      outgoingLight+=diffuseColor.rgb*vec3(.49,.45,.24)*max(0.,-incidence);
      #include <opaque_fragment>`);
  };
  return material;
}
