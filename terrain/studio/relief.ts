// Reuse each material's filtered grain or vein pattern as a height field.
// Work in view space so the highlights follow curved boards and folded leaves.
export function surfaceRelief(height:string){
  return `
    #include <normal_fragment_maps>
    if(studio){
      float microHeight=${height};
      vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
      vec3 xAxis=cross(dy,normal),yAxis=cross(normal,dx);
      float det=dot(dx,xAxis);
      vec3 slope=(dFdx(microHeight)*xAxis+dFdy(microHeight)*yAxis)*sign(det);
      // Bound the tilt at grazing angles and across coarse pixel footprints.
      float limit=max(abs(det),1e-9)+6.*length(slope);
      normal=normalize(normal-slope/limit);
    }`;
}
