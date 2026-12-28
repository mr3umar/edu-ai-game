import {Vector2} from 'three';

export function walkingInput(stick:HTMLElement){
  const knob=stick.querySelector('span')!;
  const keys=new Set<string>();
  const codes=['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
  const touch=new Vector2(), input=new Vector2();
  let pointer:number|undefined;
  function paint(){
    knob.style.transform=`translate(${input.x*32}%,${input.y*32}%)`;
    stick.classList.toggle('active',input.lengthSq()>0);
  }
  function update(){
    const down=(a:string,b:string)=>Number(keys.has(a)||keys.has(b));
    input.set(down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),
      down('KeyS','ArrowDown')-down('KeyW','ArrowUp')).add(touch).clampLength(0,1);
    paint();
  }
  function drag(e:PointerEvent){
    if(e.pointerId!==pointer)return;
    const r=stick.getBoundingClientRect();
    touch.set(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2).divideScalar(r.width*.32);
    if(touch.length()<.13)touch.set(0,0);
    touch.clampLength(0,1);
    update();
  }
  function release(){
    pointer=undefined;
    touch.set(0,0);
    update();
  }
  function reset(){keys.clear();release();}
  stick.onpointerdown=e=>{
    if(pointer!==undefined||e.button!==0)return;
    e.preventDefault();
    pointer=e.pointerId;
    stick.setPointerCapture(pointer);
    drag(e);
  };
  stick.onpointermove=drag;
  stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{
    if(pointer===e.pointerId)release();
  };
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||!codes.includes(e.code)||stick.closest('.quiet'))return;
    e.preventDefault();
    if(!e.repeat){keys.add(e.code);update();}
  });
  window.addEventListener('keyup',e=>{if(keys.delete(e.code))update();});
  window.addEventListener('blur',reset);
  document.addEventListener('visibilitychange',reset);
  return {input,reset};
}
