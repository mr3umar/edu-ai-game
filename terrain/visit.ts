import {CatmullRomCurve3,MathUtils,Vector3} from 'three';
import {readingSpot,readingYaw} from './library';
import {studySpot,deskYaw} from './treehouse';
import {benchSpot,benchOffset,workshopYaw} from './workshop';

type Activity={
  approach:Vector3[];
  station:Vector3;
  seat?:Vector3;
  yaw:number;
  eye:Vector3;
  aim:Vector3;
  companion:Vector3;
  returnView:'path'|'treehouse'|'east';
  near:(point:Vector3,step:Vector3,balcony:boolean)=>boolean;
};
export const activities={
  library:{
    approach:[readingSpot(.55,-.071,.79),readingSpot(.44,.045,.35)],
    station:readingSpot(.43,.051,.16),seat:readingSpot(.64,.025,-.12),yaw:readingYaw,
    eye:readingSpot(-.32,1.23,1.92),aim:readingSpot(.21,.68,-.19),companion:readingSpot(-.76,1.11,.03),
    returnView:'path',near:(p,d)=>p.x< -4.46&&p.z> -1.67&&p.z<-.27&&d.x<-.001
  },
  study:{
    approach:[studySpot(0,.035,.85),studySpot(.055,.02,.54)],
    station:studySpot(.06,.018,.295),seat:studySpot(-.259,.079,.231),yaw:deskYaw,
    eye:studySpot(.38,1.17,1.16),aim:studySpot(-.115,.72,.015),companion:studySpot(.59,.86,1.26),
    returnView:'treehouse',near:(_p,_d,balcony)=>balcony
  },
  workshop:{
    approach:[benchSpot(-1.41,.02,.28),benchSpot(-1.18,.02,.52),benchSpot(-.85,.006,.52+benchOffset)],
    station:benchSpot(-.48,.01,.51+benchOffset),yaw:workshopYaw-.64,
    eye:benchSpot(.52,1.32,1.72+benchOffset),aim:benchSpot(-.06,.76,.02+benchOffset),companion:benchSpot(.64,1.18,-.36+benchOffset),
    returnView:'east',near:(p,d)=>p.x>4.48&&p.z< -2.23&&p.z> -3.31&&p.y<1&&d.x>0
  }
} satisfies Record<string,Activity>;
export type Room=keyof typeof activities;
export function isRoom(view:string):view is Room{return Object.hasOwn(activities,view);}
const rooms=Object.keys(activities) as Room[];
type Phase='outside'|'approach'|'enter'|'settle'|'active'|'release'|'exit';
export function activityVisit(actor:{
  position:Vector3;
  reach:(dt:number)=>boolean;
  walk:(point:Vector3,dt:number)=>void;
  settle:(position:Vector3,yaw:number,bend:number,room:Room)=>void;
}){
  let phase:Phase='outside',room:Room='library',lastRoom:Room|undefined;
  let path:CatmullRomCurve3;
  let distance=0,bend=0;
  function nearby(step:Vector3,balcony:boolean){
    const found=rooms.find(id=>activities[id].near(actor.position,step,balcony));
    if(lastRoom===found)return;
    lastRoom=undefined;
    return found;
  }
  function enter(){
    const {approach,station}=activities[room];
    path=new CatmullRomCurve3([actor.position.clone(),...approach,station]);
    distance=0;
    phase='enter';
  }
  const isActive=()=>phase==='active';
  function start(destination:Room,atDoor:boolean,instant:boolean){
    if(phase!=='outside')return;
    lastRoom=room=destination;
    phase='approach';
    if(atDoor||room!=='library')enter();
    if(instant)for(let i=0;i<800&&!isActive();i++)advance(.04);
  }
  function advance(dt:number){
    switch(phase){
      case 'approach':
        if(actor.reach(dt))enter();
        break;
      case 'enter':
      case 'exit':{
        const length=path.getLength();
        distance=MathUtils.clamp(distance+(phase==='enter'?1:-1)*dt*1.09,0,length);
        actor.walk(path.getPointAt(distance/length),dt);
        if(phase==='enter'&&distance===length)phase='settle';
        else if(phase==='exit'&&distance===0)phase='outside';
        break;
      }
      case 'settle':
      case 'release':{
        const {station,seat,yaw}:Activity=activities[room];
        bend=MathUtils.clamp(bend+(phase==='settle'?1:-1)*dt/(seat?1.02:.56),0,1);
        const t=MathUtils.smootherstep(bend,.23,1);
        const p=station.clone();
        if(seat){p.lerp(seat,t);p.y+=.048*Math.sin(t*Math.PI);}
        actor.settle(p,yaw,t,room);
        if(bend===1)phase='active';
        else if(!bend)phase='exit';
        break;
      }
    }
  }
  return {start,advance,isActive,nearby,get room(){return room;},get phase(){return phase;},
    get activity():Activity{return activities[room];},
    leave(){if(phase==='active')phase='release';}};
}
