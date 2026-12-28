import {CatmullRomCurve3,MathUtils,Vector3} from 'three';
import {readingSpot,readingYaw} from './library';

type Phase='outside'|'approach'|'enter'|'sit'|'seated'|'stand'|'exit';
export function libraryVisit(actor:{
  position:Vector3;
  reach:(dt:number)=>boolean;
  walk:(point:Vector3,dt:number)=>void;
  settle:(position:Vector3,yaw:number,bend:number)=>void;
}){
  let phase:Phase='outside';
  let path:CatmullRomCurve3;
  let distance=0,bend=0;
  const standing=readingSpot(.43,.051,.16);
  const sitting=readingSpot(.64,.025,-.12);
  function enter(){
    path=new CatmullRomCurve3([actor.position.clone(),readingSpot(.55,-.071,.79),
      readingSpot(.44,.045,.35),standing]);
    distance=0;
    phase='enter';
  }
  const isSeated=()=>phase==='seated';
  function start(atDoor:boolean,instant:boolean){
    if(phase!=='outside')return;
    phase='approach';
    if(atDoor)enter();
    if(instant)for(let i=0;i<800&&!isSeated();i++)advance(.04);
  }
  function advance(dt:number){
    switch(phase){
      case 'approach':
        if(actor.reach(dt))enter();
        break;
      case 'enter':
      case 'exit':{
        distance=MathUtils.clamp(distance+(phase==='enter'?1:-1)*dt*1.09,0,path.getLength());
        actor.walk(path.getPointAt(distance/path.getLength()),dt);
        if(phase==='enter'&&distance===path.getLength())phase='sit';
        else if(phase==='exit'&&distance===0)phase='outside';
        break;
      }
      case 'sit':
      case 'stand':{
        bend=MathUtils.clamp(bend+(phase==='sit'?1:-1)*dt/1.02,0,1);
        const t=MathUtils.smootherstep(bend,.23,1);
        const p=standing.clone().lerp(sitting,t);
        p.y+=.048*Math.sin(t*Math.PI);
        actor.settle(p,readingYaw,t);
        if(bend===1)phase='seated';
        else if(!bend)phase='exit';
        break;
      }
    }
  }
  return {start,advance,isSeated,get phase(){return phase;},
    leave(){if(phase==='seated')phase='stand';}};
}
