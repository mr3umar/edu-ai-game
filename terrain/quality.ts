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
    // Spend spare pixels on edges at 1x DPR. Avoid upscaling a low-res
    // canvas when native resolution fits the current device budget.
    const preferred=Math.max(dpr,touch?1:1.25);
    const scaled=Math.min(preferred,touch?1.45:1.55)*[1,.84,.7][this.level];
    return Math.min(Math.max(1,scaled),limit*[1,.92,.8][this.level]);
  }
}

// The landscape is drawn offscreen. Canvas antialiasing only covers the
// later composite, so resolve coverage on the HDR and depth attachments.
export function landscapeSamples(context:WebGLRenderingContext|WebGL2RenderingContext,touch:boolean){
  if(!('getInternalformatParameter' in context))return 0;
  const supported=(format:number):Int32Array=>
    context.getInternalformatParameter(context.RENDERBUFFER,format,context.SAMPLES)??new Int32Array();
  const color=supported(context.RGBA16F),depth=supported(context.DEPTH_COMPONENT24);
  for(const n of touch?[2,4]:[4,2]){
    if(color.includes(n)&&depth.includes(n))return n;
  }
  return 0;
}
