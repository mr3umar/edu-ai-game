// Measure sustained frame time. Give promotion a longer window to avoid
// reallocating the scene buffers repeatedly near the frame budget.
export class FrameBudget {
  level=0;
  private elapsed=0;
  private frames=0;
  private headroom=0;
  private reset(){
    this.elapsed=this.frames=this.headroom=0;
  }
  sample(ms:number,active:boolean){
    if(!active || ms<=0 || ms>500){
      this.reset();
      return false;
    }
    this.frames++;
    this.elapsed+=ms;
    if(this.elapsed<1800 || this.frames<12)return false;
    const average=this.elapsed/this.frames;
    this.elapsed=this.frames=0;
    this.headroom=average<21 ? this.headroom+1 : 0;
    if(average>38 && this.level<2)this.level++;
    else if(this.headroom>=4 && this.level>0)this.level--;
    else return false;
    this.reset();
    return true;
  }
  ratio(width:number,height:number,dpr:number,touch:boolean){
    const limit=Math.sqrt((touch?950000:2300000)/(width*height));
    return Math.min(dpr,touch?1.45:1.55,limit)*[1,.84,.7][this.level];
  }
}
