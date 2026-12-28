import './style.css';
import { createWorld, places, type Item, type Place } from './world';

function el<T extends HTMLElement = HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error('Missing element: ' + selector);
  return element;
}

type Save = { item?: Item; note: string; built: boolean };
const items: Record<Item, string> = { beam: 'Wooden beam', triangle: 'Triangle frame', globe: 'Globe' };
const saveKey = 'discovery-island-v1';
function readSave(): Save {
  try {
    const record = JSON.parse(localStorage.getItem(saveKey) ?? '{}');
    return {
      item: typeof record.item === 'string' && Object.hasOwn(items,record.item) ? record.item : undefined,
      note: typeof record.note === 'string' ? record.note : '',
      built: record.built === true,
    };
  } catch { return {note:'',built:false}; }
}
const saved = readSave();
const island = el('#island');
const appView = el('#app-view');
const appLinks = el('#app-links');
const dialog = el<HTMLDialogElement>('#panel');
const title = el('#panel-title');
const content = el('#panel-content');
const progress = el<HTMLProgressElement>('#progress');
const stage = el('#world');
const hint = el('#hint');
const toast = el('#toast');
const markers = new Map<Place, HTMLButtonElement>();
let toastTimeout = 0;
let world: ReturnType<typeof createWorld> | undefined;

function button(label: string, action: () => void, css = '') {
  const element = document.createElement('button');
  element.type = 'button';
  element.className = css;
  element.textContent = label;
  element.addEventListener('click',action);
  return element;
}
function paragraph(text: string, css = 'description') {
  const p = document.createElement('p');
  p.className = css;
  p.textContent = text;
  return p;
}
function stack() {
  const list = document.createElement('div');
  list.className = 'stack';
  return list;
}
function announce(message: string) {
  window.clearTimeout(toastTimeout);
  toast.textContent = message;
  toastTimeout = window.setTimeout(()=>{toast.textContent='';},3500);
}
function store() {
  try { localStorage.setItem(saveKey, JSON.stringify(saved)); } catch { /* Session state is still usable. */ }
  updateProgress();
}
function updateProgress() {
  progress.value = Number(Boolean(saved.item)) + Number(Boolean(saved.note.trim())) + Number(saved.built);
  world?.setBridge(saved.built);
  world?.placeItem(saved.item);
}
function openPanel(name: string) {
  title.textContent = name;
  content.replaceChildren();
  if (!dialog.open) dialog.showModal();
  else el<HTMLButtonElement>('#close').focus();
}
function openMenu() {
  openPanel('App menu');
  const list = stack();
  for (const [place, label] of [
    ['library','Library'],['notes','Notes'],['practice','Practice'],['plan','Today’s plan'],
  ] as [Place,string][]) list.append(button(label,()=>openPlace(place)));
  list.append(button('Switch to app view',()=>setMode(false)));
  content.append(list);
}
function setMode(game: boolean) {
  if(dialog.open) dialog.close();
  island.hidden = !game;
  appView.hidden = game;
  (game ? el('#menu') : el('#return')).focus();
}
function library() {
  content.append(paragraph('Choose an object to place beside the island path.'));
  const list = stack();
  for(const [item,label] of Object.entries(items) as [Item,string][]) {
    const control = button(label + (saved.item===item?' · Placed':''),()=>{
      saved.item=item;
      store();
      dialog.close();
      announce(label+' placed by the path.');
    });
    if(saved.item===item) control.classList.add('primary');
    list.append(control);
  }
  content.append(list);
}
function notes() {
  content.append(paragraph('Triangles help a bridge keep its shape. What did you notice while testing yours?'));
  const label = document.createElement('label');
  label.htmlFor = 'bridge-note';
  label.textContent = 'Your bridge note';
  const field = document.createElement('textarea');
  field.id='bridge-note';
  field.className='note';
  field.maxLength=1200;
  field.value=saved.note;
  content.append(label,field,button('Save note',()=>{
    saved.note=field.value.trim();
    store();
    dialog.close();
    announce(saved.note?'Bridge note saved.':'Bridge note cleared.');
  },'primary'));
}
function practice() {
  content.append(paragraph(saved.built ? 'Your bridge is ready to cross. You can try the activity again.' : 'A bridge frame needs to keep its shape. Which support will help?'));
  const list = stack();
  const result = paragraph('', 'feedback');
  result.setAttribute('role','status');
  list.append(button('Rectangles without diagonal braces',()=>{
    result.textContent='The corners can shift. Try adding diagonal braces to make triangles.';
  }),button('Triangles with diagonal braces',()=>{
    saved.built=true;
    store();
    dialog.close();
    announce('Bridge built! Your triangle supports are in the island.');
  },'primary'));
  content.append(list,result);
}
function plan() {
  content.append(paragraph('Collect a model, write a note, and build a bridge across the stream.'));
  const list=stack();
  const steps:[Place,string,boolean][]=[
    ['library','Place a library object',Boolean(saved.item)],
    ['notes','Save a bridge note',Boolean(saved.note.trim())],
    ['practice','Choose the bridge supports',saved.built],
  ];
  for(const [index,[place,label,done]] of steps.entries()){
    const step=button('',()=>openPlace(place),'step');
    const counter=document.createElement('b');
    counter.textContent=done?'✓':String(index+1);
    const caption=document.createElement('span');
    caption.textContent=label;
    step.append(counter,caption);
    if(done) step.setAttribute('aria-label',label+', complete');
    list.append(step);
  }
  content.append(list);
}
const renderPlace: Record<Place,()=>void>={library,notes,practice,plan};
function openPlace(place: Place) {
  if(!island.hidden) world?.visit(place);
  openPanel(places[place].title);
  renderPlace[place]();
}
for(const place of Object.keys(places) as Place[]){
  const {title,icon}=places[place];
  const marker=button('',()=>openPlace(place),'marker');
  const symbol=document.createElement('span');
  symbol.setAttribute('aria-hidden','true');
  symbol.textContent=icon;
  marker.append(symbol,document.createTextNode(title));
  markers.set(place,marker);
  el('#markers').append(marker);
  appLinks.append(button(({notes:'Notes',practice:'Practice',plan:'Today’s plan',library:'Library'})[place],()=>openPlace(place)));
}
appLinks.className='stack';

el('#menu').addEventListener('click',openMenu);
el('#close').addEventListener('click',()=>dialog.close());
el('#return').addEventListener('click',()=>setMode(true));
let mapView=false;
const viewButton=el<HTMLButtonElement>('#view-mode');
viewButton.addEventListener('click',()=>{
  mapView=!mapView;
  world?.setMapView(mapView);
  viewButton.textContent=mapView?'Play':'Map';
  viewButton.setAttribute('aria-pressed',String(mapView));
  viewButton.setAttribute('aria-label',mapView?'Return to player view':'Show island map');
  hint.textContent=mapView?'Drag to explore the map · Tap a place to visit':'Drag to look around · Tap the ground or use WASD to walk';
});
el('[data-open="plan"]').addEventListener('click',()=>openPlace('plan'));
for(const control of document.querySelectorAll<HTMLButtonElement>('[data-camera]')) {
  control.addEventListener('click',()=>world?.camera(control.dataset.camera ?? 'home'));
}
try {
  world=createWorld(stage,markers);
  stage.dataset.ready='true';
} catch (error) {
  console.warn('Unable to start the 3D island.',error);
  el('#markers').hidden=true;
  el('.controls').hidden=true;
  hint.textContent='3D is unavailable in this browser. Open the app menu to explore.';
}
updateProgress();
