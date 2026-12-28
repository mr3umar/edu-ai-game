import {MathUtils} from 'three';

// The second bank runs across the island, with a level apron at the stairs.
export const stairTrail = (x:number)=>-4.06+1.57*MathUtils.smoothstep(x,1.38,4.00)
  -.53*MathUtils.smoothstep(x,4.00,6.65);
export function trailDistance(x:number,z:number){
  return Math.max(Math.abs(z-stairTrail(x))-.81,1.32-x,x-6.45);
}
export const trailShader=`
float trailDistance(vec2 p){
  float z=-4.06+1.57*smoothstep(1.38,4.00,p.x)-.53*smoothstep(4.00,6.65,p.x);
  return max(abs(p.y-z)-.81,max(1.32-p.x,p.x-6.45));
}`;

export const aboveLanding=(x:number,z:number)=>x>1.6&&x<3.17&&z< -4.13&&z> -5.98;
