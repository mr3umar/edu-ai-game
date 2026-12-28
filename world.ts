import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export type Place = 'library' | 'notes' | 'practice' | 'plan';
export type Item = 'beam' | 'triangle' | 'globe';
export const places = {
  library: { title: 'Library', icon: '◆', point: [-5.8, 3.2, 2.5], visit: [-4.8, 3.7] },
  notes: { title: 'Treehouse', icon: '✎', point: [-5.05, 4.75, -2.1], visit: [-4.1, -.95] },
  practice: { title: 'Workshop', icon: '⚒', point: [5.5, 3.35, 2.9], visit: [4.7, 4.2] },
  plan: { title: 'Lookout', icon: '⚑', point: [4.0, 5.1, -4.45], visit: [3.7, -2.3] },
} satisfies Record<Place, { title: string; icon: string; point: [number, number, number]; visit: [number, number] }>;

const bark = '#784229', cedar = '#bc7436', pine = '#dda250', sun = '#ffcd54', teal = '#358e7a';
const materials = new Map<string, T.MeshStandardMaterial>();
const cube = new RoundedBoxGeometry(1, 1, 1, 2, .08);
const ball = new T.IcosahedronGeometry(1, 2);
const rock = new T.DodecahedronGeometry(1, 0);
const column = new T.CylinderGeometry(.5, .6, 1, 10);

function mesh(parent: T.Object3D, geometry: T.BufferGeometry, color: string, at: number[], size = [1, 1, 1], shadow = true) {
  let material = materials.get(color);
  if (!material) {
    material = new T.MeshStandardMaterial({ color, roughness: .83, flatShading: geometry === rock });
    materials.set(color, material);
  }
  const model = new T.Mesh(geometry, material);
  model.position.set(at[0], at[1], at[2]);
  model.scale.set(size[0], size[1], size[2]);
  model.castShadow = shadow;
  model.receiveShadow = true;
  parent.add(model);
  return model;
}
function box(group: T.Object3D, color: string, x: number, y: number, z: number, w: number, h: number, d: number) {
  return mesh(group, cube, color, [x, y, z], [w, h, d]);
}
function groupAt(parent: T.Object3D, x: number, y: number, z: number) {
  const group = new T.Group();
  group.position.set(x, y, z);
  parent.add(group);
  return group;
}
function beam(group: T.Object3D, a: number[], b: number[], width: number, color = cedar) {
  const start = new T.Vector3(a[0], a[1], a[2]), end = new T.Vector3(b[0], b[1], b[2]);
  const middle = start.clone().lerp(end, .5);
  const part = box(group, color, middle.x, middle.y, middle.z, width, start.distanceTo(end), width);
  part.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), end.sub(start).normalize());
  return part;
}
function outline(points: number[][]) {
  const shape = new T.Shape();
  const curve = new T.CatmullRomCurve3(points.map(([x,z]) => new T.Vector3(x,0,z)), true);
  curve.getPoints(points.length * 4).forEach(({x,z}, index) => index === 0 ? shape.moveTo(x, -z) : shape.lineTo(x, -z));
  shape.closePath();
  return shape;
}
function terrain(scene: T.Scene, points: number[][], grass: string) {
  const geometry = new T.ExtrudeGeometry(outline(points), { depth: .75, bevelEnabled: true, bevelSize: .38, bevelThickness: .19, bevelSegments: 2 });
  geometry.rotateX(-Math.PI / 2);
  const land = new T.Mesh(geometry, [
    new T.MeshStandardMaterial({ color: grass, roughness: 1 }),
    new T.MeshStandardMaterial({ color: '#c9985a', roughness: 1 }),
  ]);
  land.position.y = -.75;
  land.castShadow = land.receiveShadow = true;
  scene.add(land);
  return land;
}
function path(scene: T.Scene, coordinates: number[][], width = .75) {
  const curve = new T.CatmullRomCurve3(coordinates.map(([x,z]) => new T.Vector3(x, .205, z)));
  const points = curve.getPoints(30);
  const positions: number[] = [], indexes: number[] = [];
  points.forEach((p, index) => {
    const tangent = curve.getTangentAt(Math.min(1, index / 30));
    positions.push(p.x + tangent.z * width, p.y, p.z - tangent.x * width, p.x - tangent.z * width, p.y, p.z + tangent.x * width);
    if (index) { const k = index * 2; indexes.push(k-2, k-1, k, k-1, k+1, k); }
  });
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indexes);
  geometry.computeVertexNormals();
  const trail = new T.Mesh(geometry, new T.MeshStandardMaterial({color:'#efd49a', side:T.DoubleSide, roughness:1}));
  trail.receiveShadow = true;
  scene.add(trail);
}
function conifer(group: T.Object3D, x: number, z: number, size: number, y = .18) {
  const tree = groupAt(group, x, y, z);
  tree.scale.setScalar(size);
  mesh(tree, column, bark, [0,.7,0], [.35,1.4,.35]);
  for (let i=0;i<3;i++) {
    const tip = new T.ConeGeometry(1.12 - i*.22, 1.4, 8);
    mesh(tree, tip, ['#307e57','#4a9b62','#6dbb69'][i], [0,1.18+i*.57,0]);
  }
}
function roof(group: T.Object3D, width: number, depth: number, y: number, color: string) {
  const rise = width * .25;
  for (const side of [-1,1]) {
    const panel = box(group, color, side*width*.25, y+rise*.5, 0, Math.hypot(width*.5,rise), .2, depth);
    panel.rotation.z = -side * Math.atan2(rise, width*.5);
    beam(group, [0,y+rise,depth*.5],[side*width*.5,y,depth*.5],.14,pine);
  }
  box(group, pine,0,y+rise+.05,0,.14,.18,depth+.07);
}
function building(scene: T.Scene, x: number, z: number, width: number, depth: number, color: string) {
  const house = groupAt(scene,x,.16,z);
  box(house, '#b8824d',0,.12,0,width+.55,.24,depth+.55);
  box(house, '#e1ac60',0,.29,0,width+.32,.12,depth+.32);
  for (const px of [-width*.46,width*.46]) {
    for (const pz of [-depth*.45,depth*.45]) box(house,bark,px,1.35,pz,.18,2.25,.19);
    box(house,cedar,px,1.34,-.16,.12,1.94,depth*.66);
  }
  box(house, '#ad6f41',0,1.36,-depth*.45,width,2.03,.14);
  for(let i=1;i<8;i++) box(house,'#a3693e',0,.3+i*.245,-depth*.37,width-.15,.025,.035);
  roof(house,width+.55,depth+.6,2.48,color);
  return house;
}
function footbridge(scene: T.Scene) {
  const bridge = groupAt(scene,0,.45,.9);
  for (let i=0;i<18;i++) box(bridge, i%3===0 ? '#d59750' : '#e3aa62', -2.05+i*.242,0,0,.223,.17,1.52);
  for (const end of [-1,1]) box(bridge,'#aaa391',end*1.97,-.28,0,.48,.48,1.7);
  for(const z of [-.73,.73]) {
    box(bridge,cedar,0,.14,z,4.44,.15,.12);
    for(let i=0;i<4;i++) box(bridge,bark,-2.05+i*1.36,.57,z,.13,.98,.14);
  }
  const trusses = groupAt(bridge,0,0,0);
  for (const z of [-.73,.73]) {
    beam(trusses,[-2.13,1.04,z],[2.13,1.04,z],.13,pine);
    for(let i=0;i<6;i++) beam(trusses,[-2.05+i*.68,i%2?.99:.22,z],[-1.37+i*.68,i%2?.22:.99,z],.12,pine);
  }
  return { trusses, deck: bridge.children.slice(0,18) };
}
function object(group: T.Object3D, item: Item, x: number, y: number, z: number, size = 1) {
  const model = groupAt(group,x,y,z);
  model.scale.setScalar(size);
  if(item === 'globe') {
    mesh(model,ball,'#55acd4',[0,.36,0],[.3,.3,.3]);
    mesh(model,ball,'#8ac466',[.14,.41,.21],[.16,.11,.075]);
    mesh(model,ball,'#99cf67',[-.15,.24,.21],[.1,.13,.055]);
    box(model,cedar,0,.01,0,.46,.07,.46);
  } else if(item === 'triangle') {
    beam(model,[-.34,.06,0],[.34,.06,0],.09,sun);
    beam(model,[-.34,.06,0],[0,.58,0],.09,sun);
    beam(model,[.34,.06,0],[0,.58,0],.09,sun);
  } else {
    box(model,pine,0,.12,0,1.12,.21,.28);
    box(model,cedar,0,.235,.11,.98,.02,.025);
  }
  return model;
}

export function createWorld(host: HTMLElement, markers: Map<Place, HTMLButtonElement>) {
  const scene = new T.Scene();
  scene.background = new T.Color('#94d7df');
  scene.fog = new T.FogExp2('#bbebec', .016);
  const renderer = new T.WebGLRenderer({ antialias:true, powerPreference:'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.domElement.setAttribute('aria-hidden','true');
  host.append(renderer.domElement);
  const camera = new T.OrthographicCamera(-15,15,10,-10,.1,180);
  const walkingCamera = new T.PerspectiveCamera(54, 1, .085, 145);
  let mapView = false;
  const home = new T.Vector3(9,25,24.6);
  camera.position.copy(home);
  const controls = new OrbitControls(camera,renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minPolarAngle = .55;
  controls.maxPolarAngle = 1.18;
  controls.minZoom = .75;
  controls.maxZoom = 2.1;
  controls.target.set(0,1.48,0);
  controls.update();
  controls.enabled = false;
  const walkingControls = new OrbitControls(walkingCamera, renderer.domElement);
  walkingControls.enableDamping = true;
  walkingControls.enablePan = false;
  walkingControls.minPolarAngle = .78;
  walkingControls.maxPolarAngle = 1.48;
  walkingControls.minDistance = 2.8;
  walkingControls.maxDistance = 8;
  walkingControls.touches.ONE = T.TOUCH.ROTATE;
  scene.add(new T.HemisphereLight('#fff3d1','#487b68',1.55));
  const light = new T.DirectionalLight('#fff3d2',2.65);
  light.position.set(-9,18,10);
  light.castShadow = true;
  light.shadow.mapSize.set(1536,1536);
  Object.assign(light.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.1,far:42});
  light.shadow.normalBias = .065;
  scene.add(light);

  const waterMaterial = new T.ShaderMaterial({
    uniforms: { time: {value:0} },
    vertexShader: 'varying vec2 p; void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 p; uniform float time;
      void main(){float shore=1.-smoothstep(8.,17.,length(p*vec2(.86,1.)));
      float waves=sin(p.y*3.6 + sin(p.x*1.1+time*.41)*2. + time)*sin(p.x*1.51 + p.y*.4 - time*.61);
      float ripple=sin(p.x*4.2 - p.y*1.7 + sin(p.y*1.2) + time*.7);
      float glint=smoothstep(.75,.99,waves)*(.025+.052*shore)*(ripple*.25+.75);
      float current=sin(p.y*.9+p.x*.43+time*.28)*sin(p.x*.65-p.y*.26);
      vec3 c=mix(vec3(.11,.50,.67),vec3(.23,.72,.72),shore)+current*.025;
      gl_FragColor=vec4(c+glint,1.);}`,
  });
  const water = new T.Mesh(new T.PlaneGeometry(190,190),waterMaterial);
  water.rotation.x=-Math.PI/2;
  water.position.y=-.48;
  scene.add(water);

  const west = terrain(scene,[[-1.18,-6.1],[-3.15,-7.25],[-5.6,-7.05],[-7.8,-5.55],[-8.65,-3.25],[-8.5,-.2],[-8.75,2.3],[-7.55,5.08],[-5.05,6.4],[-2.95,6.15],[-1.7,4.45],[-1.35,2.35],[-1.55,.4],[-1.05,-1.65],[-1.3,-4.12]],'#83bd59');
  const east = terrain(scene,[[1.0,-6.25],[3.2,-7.32],[5.5,-6.9],[7.45,-5.5],[8.06,-3.25],[7.62,-.7],[8.25,1.9],[8.1,4.55],[6.05,6.05],[3.75,6.48],[2.05,5.6],[1.5,3.5],[1.64,1.5],[1.18,-.15],[1.45,-2.5],[.97,-4.5]],'#91c867');
  path(scene,[[-7.2,4],[-5.25,4.2],[-3.75,3.55],[-2.65,1.05],[-1.63,.9]]);
  path(scene,[[-3.9,3.6],[-3.7,1.48],[-4.1,-.9],[-4.65,-2.6]], .66);
  path(scene,[[1.65,.9],[2.85,.96],[3.65,2.95],[4.65,4.1],[6.85,4.7]]);
  path(scene,[[2.85,.96],[3.1,-1.1],[3.85,-2.5],[4.05,-4.2]],.64);
  const { trusses, deck } = footbridge(scene);

  const library = building(scene,-6.0,2.35,3,2.15,sun);
  const workshop = building(scene,5.55,2.95,3.15,2.2,'#edaf37');
  for (const y of [.62,1.38]) box(library,pine,0,y,-.17,2.6,.11,.68);
  ['#ea8960','#5cafab','#e7c657','#7774a8','#efe7ad'].forEach((color,i)=>box(library,color,-1.12+i*.192,.98,-.17,.15,.59,.47));
  object(library,'globe',.52,.67,-.12,1.05);
  object(library,'beam',-.65,1.46,-.2,.76);
  object(library,'triangle',.62,1.43,-.21,.95);
  const bench = groupAt(workshop,0,.36,.35);
  box(bench,pine,0,.63,0,2.6,.17,.94);
  for(const x of [-1.02,1.02]) for (const z of [-.29,.29]) box(bench,bark,x,.28,z,.15,.56,.13);
  object(bench,'triangle',-.2,.71,0,1.35);
  object(bench,'beam',.78,.71,.19,.6);
  box(workshop,'#ecd49b',0,1.79,-.83,1.61,.57,.06);
  for(let i=0;i<4;i++) box(workshop, i%2?'#6b7f6a':'#a76a39', -.55+i*.34,1.79,-.76,.07,.29,.08);

  const treehouse = groupAt(scene,-4.95,.14,-3.6);
  mesh(treehouse,column,bark,[0,2.0,0],[1.45,4.25,1.35]);
  beam(treehouse,[0,2.2,0],[-1.7,4.4,-.8],.52,bark);
  beam(treehouse,[0,2.2,0],[1.67,4.6,-.7],.48,bark);
  for(const [x,y,z,r,c] of [
      [-1.4,5,-.9,1.48,'#3e965c'],[1.3,5.35,-.73,1.48,'#529f53'],[0,5.9,-.8,1.62,'#75b951'],
      [-.95,5.65,0,1.26,'#64b65c'],[1.22,5.73,.46,1.15,'#89c145'],[.07,5.12,1.1,1.1,'#55a151'],
    ] as [number,number,number,number,string][]) mesh(treehouse, ball,c,[x,y,z],[r,r*.66,r]);
  const cabin = groupAt(treehouse,0,2.65,.68);
  box(cabin,pine,0,0,0,3.93,.25,2.45);
  box(cabin,cedar,0,.86,-.44,2.73,1.67,1.87);
  roof(cabin,3.12,2.12,1.74,'#d19447');
  box(cabin,'#6a462e',.55,.77,.53,.63,1.42,.065);
  box(cabin,'#ffe595',-.65,1.0,.52,.73,.62,.105);
  box(cabin,cedar,-.65,1.0,.59,.058,.61,.08);
  box(cabin,cedar,-.65,1.0,.59,.73,.06,.08);
  for(const x of [-1.8,-1.05,1.05,1.8]) box(cabin,bark,x,.34,1.15,.1,.55,.1);
  beam(cabin,[-1.8,.59,1.14],[-.66,.59,1.14],.1,pine);
  beam(cabin,[.66,.59,1.14],[1.8,.59,1.14],.1,pine);
  for(const x of [-.47,.47]) beam(treehouse,[x,0,3.45],[x,2.65,1.89],.105,cedar);
  for(let i=1;i<=9;i++) box(treehouse,pine,0,i*.27,3.45-i*.157,.98,.095,.17);

  const hill = groupAt(scene,4,.08,-4.6);
  mesh(hill,ball,'#7db650',[0,-.55,0],[2.45,1.58,2.17]);
  const gazebo=groupAt(hill,0,.92,-.16);
  box(gazebo,pine,0,.04,0,2.22,.18,1.96);
  for(const x of [-.9,.9]) for(const z of [-.78,.78]) box(gazebo,cedar,x,1,z,.15,1.86,.15);
  roof(gazebo,2.56,2.3,1.93,'#efb448');
  for(let i=0;i<6;i++) box(hill,'#d9b17c',.08,.1+i*.15,2-i*.27,1.3,.16,.42);
  const sign=groupAt(scene,5.7,.17,-1.94);
  for(const x of [-.63,.63]) box(sign,bark,x,.67,0,.11,1.34,.12);
  box(sign,pine,0,1.19,0,1.62,.69,.13);
  box(sign,'#fff0bc',0,1.19,.075,1.4,.49,.04);
  for(let i=0;i<3;i++) box(sign,teal,-.45+i*.45,1.19,.111,.22,.12,.035);

  for (const [x,y,z,scale] of [[-14,8,-32,1.35],[2,9,-40,1.65],[16,7,-30,1.15],[-23,6,12,1.3],[24,8,9,1.5]]) {
    const cloud=groupAt(scene,x,y,z);
    cloud.scale.setScalar(scale);
    for(const [px,py,s] of [[-1,.02,.86],[0,.35,1.03],[.94,.07,.74]]) {
      mesh(cloud,ball,'#fff9ea',[px,py,0],[s,s*.49,s*.61],false);
    }
  }
  const plants=[[-7,-3.9,.95],[-7.4,-2.1,.8],[-7.4,.35,.65],[-6.6,-5.2,1.05],[-2.9,-5.95,.72],[-2.7,-4.78,.7],[-7.1,5,.72],[-5.0,5.23,.72],[6.5,-4.7,.96],[6.95,-3.85,.65],[2.4,-5.35,.88],[7.5,4.15,.66],[6.1,5.3,.71],[2.65,5.3,.77]];
  for(const [x,z,s] of plants) conifer(scene,x,z,s);
  const stones=[[-1.55,-5.35],[-1.17,-3.9],[-1.6,-1.55],[-1.63,2.1],[-1.75,3.22],[-2.1,4.6],[-4.24,5.99],[-7.37,5.07],[-8.25,2.14],[1.4,-5.8],[1.65,-3.85],[1.48,-2],[1.55,2.2],[1.81,3.1],[2.12,5.1],[4.35,6.17],[6.85,5.65],[8.02,2.1]];
  stones.forEach(([x,z],i)=>{
    const size=.3+(i%4)*.1;
    mesh(scene,rock,i%2?'#a0aaa0':'#adb0a1',[x,.15,z],[size*1.25,size*.75,size]).rotation.y=i;
  });
  const flowers=[[-6.8,4.1],[-5.85,4.68],[-3.35,2.05],[-4.5,-1.57],[-3.3,-2.9],[-5.9,-4.7],[3.65,3.66],[6.5,4.51],[4.72,-1.55],[2.65,-2.5],[6.62,-.79]];
  flowers.forEach(([x,z],i)=>{
    for(let k=0;k<4;k++){
      const px=x+Math.sin(k*2.2)*.22,pz=z+Math.cos(k*2.2)*.22,h=.15+(k%3)*.067;
      mesh(scene,column,'#478957',[px,.17+h/2,pz],[.035,h,.035],false);
      mesh(scene,ball,i%2?'#f3e6b7':'#ffc850',[px,.17+h,pz],[.076,.05,.076],false);
    }
  });
  for(let k=0;k<8;k++){
    const x=Math.sin(k*2.1)*1.1,z=-5.1+k*1.45;
    mesh(scene,column,'#76aa61',[x,-.43,z],[.26+(k%3)*.055,.03,.21],false);
  }

  const avatar = groupAt(scene,-2.75,.18,2.92);
  const legs = [-.145,.145].map(x => {
    const leg=groupAt(avatar,x,.29,0);
    box(leg,'#3f625a',0,-.1,0,.17,.29,.16);
    box(leg,'#bf8a38',0,-.235,.046,.19,.125,.23);
    return leg;
  });
  box(avatar,'#f6be44',0,.55,0,.49,.49,.36);
  box(avatar,'#42916b',0,.57,-.22,.33,.35,.2);
  mesh(avatar,ball,'#e5a979',[0,.96,.04],[.25,.27,.24]);
  mesh(avatar,ball,'#6d462e',[0,1.08,-.02],[.255,.17,.245]);
  for (const x of [-.29,.29]) box(avatar,'#ebae3c',x,.58,0,.15,.36,.19);
  avatar.rotation.y=2.75;
  function resetWalkingCamera() {
    walkingControls.target.copy(avatar.position).add(new T.Vector3(0,.95,0));
    walkingCamera.position.copy(walkingControls.target).add(new T.Vector3(-1.50,1.65,4.15));
    walkingControls.update();
  }
  resetWalkingCamera();
  const placed=groupAt(scene,-3.55,.24,3.7);
  let currentItem: T.Group | undefined;
  const route: T.Vector3[] = [];
  const location = new T.Vector3();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const knownMarkers = Array.from(markers).map(([place,element])=>{
    const [x,y,z]=places[place].point;
    return {element,point:new T.Vector3(x,y,z), walkingPoint:new T.Vector3(x,Math.min(y,2.9),z+.4)};
  });
  const floor = [west,east,...deck];
  const floorRay = new T.Raycaster();
  const floorDirection = new T.Vector3(0,-1,0);
  const hitOrigin = new T.Vector3();
  const heading = new T.Vector3();
  const sideStep = new T.Vector3();
  const beforeMove = new T.Vector3();
  const keys = new Set<string>();
  const movementKeys = new Set(['w','a','s','d','arrowup','arrowleft','arrowdown','arrowright']);
  window.addEventListener('keydown',event=>{
    const key=event.key.toLowerCase();
    if(mapView || !host.clientWidth || !movementKeys.has(key) || document.querySelector('dialog[open]') || (event.target instanceof HTMLElement && event.target.matches('input,textarea,select,[contenteditable]'))) return;
    event.preventDefault();
    keys.add(key);
    route.length=0;
  });
  window.addEventListener('keyup',event=>keys.delete(event.key.toLowerCase()));
  window.addEventListener('blur',()=>keys.clear());
  const pointerRay=new T.Raycaster();
  const screenPoint=new T.Vector2();
  let pointerStart: {x:number;y:number}|undefined;
  renderer.domElement.addEventListener('pointerdown',event=>{
    pointerStart=event.isPrimary ? {x:event.clientX,y:event.clientY} : undefined;
  });
  renderer.domElement.addEventListener('pointercancel',()=>{pointerStart=undefined;});
  renderer.domElement.addEventListener('pointerup',event=>{
    const start=pointerStart;
    pointerStart=undefined;
    if(mapView || !start || Math.hypot(event.clientX-start.x,event.clientY-start.y)>9) return;
    const rect=host.getBoundingClientRect();
    screenPoint.set((event.clientX-rect.left)/rect.width*2-1,1-(event.clientY-rect.top)/rect.height*2);
    pointerRay.setFromCamera(screenPoint,walkingCamera);
    const hit=pointerRay.intersectObjects(floor,false)[0];
    if(hit) walkTo(hit.point.x,hit.point.z);
  });
  function walkTo(x: number,z: number) {
    route.length=0;
    if(Math.sign(avatar.position.x)!==Math.sign(x) && Math.abs(x)>1.55){
      const side=Math.sign(avatar.position.x)||-1;
      route.push(new T.Vector3(side*2.3,.18,.9),new T.Vector3(side*1.96,.56,.9),
        new T.Vector3(-side*1.96,.56,.9),new T.Vector3(-side*2.3,.18,.9));
    }
    const y=Math.abs(x)<1.95 && Math.abs(z-.9)<.69 ? .56 : .18;
    route.push(new T.Vector3(x,y,z));
  }
  let size = {width:0,height:0};
  function resize() {
    size = host.getBoundingClientRect();
    if(!size.width || !size.height) return;
    const aspect=size.width/size.height;
    const halfHeight=Math.max(9.35, 9.7/aspect);
    camera.left=-halfHeight*aspect;camera.right=halfHeight*aspect;
    camera.top=halfHeight;camera.bottom=-halfHeight;
    camera.updateProjectionMatrix();
    walkingCamera.aspect=aspect;
    walkingCamera.updateProjectionMatrix();
    renderer.setSize(size.width,size.height,false);
  }
  new ResizeObserver(resize).observe(host);
  resize();
  let last=performance.now();
  renderer.setAnimationLoop(now=>{
    if(!size.width || !size.height || document.hidden) return;
    const dt=Math.min(.05,(now-last)/1000);
    last=now;
    const activeCamera=mapView ? camera : walkingCamera;
    const activeControls=mapView ? controls : walkingControls;
    beforeMove.copy(avatar.position);
    if (!reducedMotion) waterMaterial.uniforms.time.value=now*.001;
    const target=route[0];
    if(target){
      if(reducedMotion || avatar.position.distanceTo(target)<.07){avatar.position.copy(target);route.shift();}
      else{
        const direction=location.subVectors(target,avatar.position).normalize();
        avatar.rotation.y=Math.atan2(direction.x,direction.z);
        avatar.position.addScaledVector(direction,Math.min(dt*4.2,avatar.position.distanceTo(target)));
      }
    }
    if(keys.size && !mapView){
      walkingCamera.getWorldDirection(heading);
      heading.y=0;
      heading.normalize();
      sideStep.set(-heading.z,0,heading.x);
      const forward=Number(keys.has('w')||keys.has('arrowup'))-Number(keys.has('s')||keys.has('arrowdown'));
      const right=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'));
      heading.multiplyScalar(forward).addScaledVector(sideStep,right).normalize();
      location.copy(avatar.position).addScaledVector(heading,dt*3.4);
      floorRay.set(hitOrigin.set(location.x,1.24,location.z),floorDirection);
      const hit=floorRay.intersectObjects(floor,false)[0];
      const blocked=(Math.abs(location.x+6)<1.48 && Math.abs(location.z-2.35)<.9)
        || (Math.abs(location.x-5.55)<1.55 && Math.abs(location.z-2.95)<.85)
        || (Math.abs(location.x+4.95)<.72 && Math.abs(location.z+3.6)<.68);
      if(hit && !blocked){
        avatar.position.set(location.x,hit.point.y+.025,location.z);
        if(heading.lengthSq()) avatar.rotation.y=Math.atan2(heading.x,heading.z);
      }
    }
    location.subVectors(avatar.position,beforeMove);
    const walking=location.lengthSq()>.000001;
    if(walking){
      walkingCamera.position.add(location);
      walkingControls.target.add(location);
    }
    activeControls.update();
    legs.forEach((leg,i)=>{leg.rotation.x=walking && !reducedMotion ? Math.sin(now*.017+i*Math.PI)*.49 : 0;});
    for(const {element,point,walkingPoint} of knownMarkers){
      location.copy(mapView ? point : walkingPoint).project(activeCamera);
      element.style.left=`${(location.x*.5+.5)*size.width}px`;
      element.style.top=`${(-location.y*.5+.5)*size.height}px`;
      element.hidden=location.z< -1||location.z>1||location.x<-.87||location.x>.87||location.y<-.82||location.y>.77;
    }
    renderer.render(scene,activeCamera);
  });
  return {
    camera(action: string){
      if(action==='home'){
        if(mapView){camera.position.copy(home);camera.zoom=1;camera.updateProjectionMatrix();controls.update();}
        else resetWalkingCamera();
        return;
      }
      const activeCamera=mapView ? camera : walkingCamera;
      const target=mapView ? controls.target : walkingControls.target;
      const offset=activeCamera.position.clone().sub(target);
      if(action==='in' || action==='out') {
        const factor=action==='in'?1.17:1/1.17;
        if(mapView){camera.zoom=T.MathUtils.clamp(camera.zoom*factor,.75,2.1);camera.updateProjectionMatrix();}
        else walkingCamera.position.copy(target).add(offset.setLength(T.MathUtils.clamp(offset.length()/factor,2.8,8)));
        return;
      }
      offset.applyAxisAngle(new T.Vector3(0,1,0),action==='left'?.28:-.28);
      activeCamera.position.copy(target).add(offset);
    },
    setMapView(value: boolean){
      mapView=value;
      controls.enabled=value;
      walkingControls.enabled=!value;
      keys.clear();
    },
    visit(place: Place){walkTo(...places[place].visit);},
    setBridge(complete: boolean){trusses.visible=complete;},
    placeItem(item: Item | undefined){
      if(currentItem) placed.remove(currentItem);
      currentItem=item ? object(placed,item,0,0,0,1.25) : undefined;
    },
  };
}
