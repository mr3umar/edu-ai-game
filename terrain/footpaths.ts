import {CatmullRomCurve3, MathUtils, Vector3} from 'three';
import {stairTrail} from './trail';

// Project each step onto a walkable strip. Only neighboring sections are
// reachable, so the walker cannot jump between levels of the spiral stairs.
export function footpaths(route:CatmullRomCurve3,path:(z:number)=>number,lift:(x:number,z:number)=>number){
  const length=route.getLength();
  const main=route.getSpacedPoints(480);
  const indexAt=(x:number)=>main.findIndex(p=>p.x>=x);
  const junction=indexAt(1.53);
  const stair=indexAt(2.62);
  const east=[main[junction],...Array.from({length:62},(_,i)=>{
    const x=1.58+i*.052,z=stairTrail(x);
    return new Vector3(x,lift(x,z)+.023,z);
  })];
  const south=[main[0],...Array.from({length:70},(_,i)=>{
    const z=1.36+i*.06,x=path(z);
    return new Vector3(x,lift(x,z)+.023,z);
  })];
  let branch:Vector3[]|undefined, segment=0;
  const offset=new Vector3(),line=new Vector3(),center=new Vector3();
  function step(p:Vector3,delta:Vector3,progress:number){
    const desired=p.clone().add(delta);
    const current=progress/length*480;
    let best=Infinity, next=progress,selected:Vector3[]|undefined,chosen=0;
    function test(points:Vector3[],first:number,last:number,anchor:number){
      for(let i=Math.max(0,first);i<Math.min(last,points.length-1);i++){
        const a=points[i];
        line.subVectors(points[i+1],a);
        const t=MathUtils.clamp(((desired.x-a.x)*line.x+(desired.z-a.z)*line.z)/(line.x**2+line.z**2),0,1);
        const d=(a.x+line.x*t-desired.x)**2+(a.z+line.z*t-desired.z)**2;
        if(d>=best)continue;
        best=d;
        center.copy(a).addScaledVector(line,t);
        selected=points===main?undefined:points;
        chosen=i;
        next=(points===main?i+t:anchor)*length/480;
      }
    }
    const at=Math.round(current);
    if(!branch||segment<16)test(main,at-24,at+24,0);
    if(Math.abs(current-junction)<24)test(east,0,east.length,junction);
    if(current<24)test(south,0,south.length,0);
    branch=selected;segment=chosen;
    const width=branch===south?.76:branch===east?.52:
      next*480/length>=stair?.13:center.x>1.45?.30:center.x> -3.28?.48:.68;
    offset.subVectors(desired,center);offset.y=0;
    const target=center.clone().add(offset.clampLength(0,width));
    if(branch||center.x< -3.58)target.y=lift(target.x,target.z)+.023;
    p.add(target.sub(p).clampLength(0,delta.length()));
    return next;
  }
  function rejoin(p:Vector3,progress:number,speed:number){
    const goal=branch?branch[segment]:route.getPointAt(progress/length);
    if(p.distanceTo(goal)<=speed){
      p.copy(goal);
      if(!branch)return false;
      if(segment===0)branch=undefined;
      else segment--;
    }else p.add(offset.subVectors(goal,p).setLength(speed));
    return true;
  }
  function workshopStart(p:Vector3){
    branch=east;
    segment=east.findIndex(point=>point.x>=4.48);
    p.copy(east[segment]);
    return junction*length/480;
  }
  return {step,rejoin,workshopStart,reset(){branch=undefined;segment=0;}};
}
