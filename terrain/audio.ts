import type {Vector3} from 'three';

export function islandAudio(){
  const button=document.querySelector<HTMLButtonElement>('#sound')!;
  const preference='discovery-island.sound';
  let enabled=true;
  try { enabled=localStorage.getItem(preference)!=='off'; } catch {}
  let context:AudioContext|undefined, master:GainNode, ambience:GainNode;
  let splashBuffer:AudioBuffer|undefined;
  let steps:AudioBuffer|undefined, level=.14;
  let birds:AudioBuffer|undefined, scheduled:AudioBufferSourceNode|undefined;
  let call=0;
  // Schedule on the audio clock so calls continue even when motion is paused.
  function scheduleBird(ctx:AudioContext,delay=1.5){
    if(!birds||scheduled||!enabled||document.hidden)return;
    const bird=ctx.createBufferSource(), volume=ctx.createGain();
    const start=ctx.currentTime+delay;
    bird.buffer=birds;
    bird.playbackRate.value=.92+Math.random()*.08;
    volume.gain.value=.02875;
    bird.connect(volume).connect(master);
    scheduled=bird;
    bird.onended=()=>{
      scheduled=undefined;
      call=(call+1)%2;
      scheduleBird(ctx,5+Math.random()*9);
    };
    // Four-second slots for blackbird and robin.
    bird.start(start,call*4,4);
  }
  function cancelBird(){
    if(!scheduled)return;
    scheduled.onended=null;
    scheduled.stop();
    scheduled=undefined;
  }
  function label(){
    button.textContent=enabled?'Sound on':'Sound off';
    button.setAttribute('aria-pressed',String(enabled));
  }
  function unavailable(){
    enabled=false;
    label();
    button.disabled=true;
    button.textContent='Sound unavailable';
  }
  async function load(ctx:AudioContext,asset:Promise<{default:string}>){
    const response=await fetch((await asset).default);
    return ctx.decodeAudioData(await response.arrayBuffer());
  }
  function start(ctx:AudioContext){
    master=ctx.createGain();
    master.connect(ctx.destination);
    ambience=ctx.createGain();
    ambience.gain.value=0;
    ambience.connect(master);
    load(ctx,import('./audio/beach.mp3?inline')).then(buffer=>{
      const surf=ctx.createBufferSource();
      surf.buffer=buffer;
      surf.loop=true;
      surf.connect(ambience);
      surf.start();
      ambience.gain.setTargetAtTime(level,ctx.currentTime,1.1);
    }).catch(error=>console.warn('Beach audio unavailable',error));
    load(ctx,import('./audio/birds.mp3?inline')).then(buffer=>{
      birds=buffer;
      scheduleBird(ctx);
    }).catch(error=>console.warn('Bird calls unavailable',error));
    load(ctx,import('./audio/splash.mp3?inline')).then(buffer=>splashBuffer=buffer)
      .catch(error=>console.warn('Splash unavailable',error));
    load(ctx,import('./audio/steps.mp3?inline')).then(buffer=>steps=buffer)
      .catch(error=>console.warn('Footsteps unavailable',error));
  }
  function unlock(){
    if(!enabled||document.hidden)return;
    if(!context){
      try { context=new AudioContext(); start(context); }
      catch { unavailable(); return; }
    }
    scheduleBird(context);
    if(context.state!=='running')void context.resume().catch(()=>{ /* retry on next gesture */ });
  }
  label();
  if(typeof AudioContext==='undefined')unavailable();
  for(const event of ['pointerdown','pointerup','keydown','touchend']){
    window.addEventListener(event,unlock,{capture:true,passive:true});
  }
  button.addEventListener('click',()=>{
    enabled=!enabled;
    label();
    try { localStorage.setItem(preference,enabled?'on':'off'); } catch {}
    if(enabled)unlock();
    else cancelBird();
    if(context)master.gain.setTargetAtTime(enabled?1:0,context.currentTime,.025);
  });
  document.addEventListener('visibilitychange',()=>{
    if(!context)return;
    if(document.hidden)void context.suspend();
    else unlock();
  });

  let last:Vector3|undefined, distance=0, sample=0;
  function splash(point:Vector3){
    if(!enabled||!splashBuffer||context?.state!=='running'||document.hidden||!last)return;
    // Keep the bridge close and clear, then fade to silence before the library.
    const distance=Math.sqrt(point.distanceToSquared(last));
    if(distance>=6)return;
    const t=Math.max(0,(distance-3)/3);
    const fade=1-t*t*(3-2*t);
    const sound=context.createBufferSource(), volume=context.createGain();
    sound.buffer=splashBuffer;
    sound.playbackRate.value=.94+.12*Math.random();
    // Apply distance once. The waves have their own quieter ambience bus.
    volume.gain.value=.16*fade/(1+.04*distance*distance);
    sound.connect(volume).connect(master);
    sound.start();
  }
  function update(p:Vector3,bridge:boolean,inside:boolean,resting:boolean){
    const delta=last?.distanceTo(p)??0;
    last??=p.clone();
    last.copy(p);
    const target=inside ? .07 : .14;
    if(target!==level){
      level=target;
      if(context)ambience.gain.setTargetAtTime(level,context.currentTime,2.2);
    }
    // Ignore viewpoint jumps and the sit/stand animation.
    if(resting||delta>.18){distance=0;return;}
    distance+=delta;
    // The explorer's gait advances ten radians per world unit.
    if(distance<Math.PI/10)return;
    distance%=Math.PI/10;
    if(!enabled||!steps||context?.state!=='running'||document.hidden)return;
    const wood=bridge||inside||p.y>.64;
    // Four half-second slots per surface, stone first and timber second.
    sample=(sample+1+Math.floor(Math.random()*3))%4;
    const foot=context.createBufferSource(), volume=context.createGain();
    foot.buffer=steps;
    foot.playbackRate.value=.93+Math.random()*.14;
    volume.gain.value=.06+Math.random()*.01125;
    foot.connect(volume).connect(master);
    foot.start(0,(wood?2:0)+sample*.5,.45);
  }
  return {update,splash};
}
