/* Thin-lens, common corneal-plane model. Angles increase anticlockwise as viewed by examiner. */
(function(root) {
  "use strict";
  const radians = degrees => degrees * Math.PI / 180;
  const axis = degrees => ((degrees % 180) + 180) % 180 || 180;
  function vector(s, c, a) {
    return {m:s+c/2, j0:-c/2*Math.cos(radians(2*a)), j45:-c/2*Math.sin(radians(2*a))};
  }
  function fromVector(v) {
    const magnitude = Math.hypot(v.j0,v.j45);
    return {sphere:v.m+magnitude, cylinder:magnitude<1e-10?0:-2*magnitude,
      axis:magnitude<1e-10?null:axis(Math.atan2(v.j45,v.j0)*90/Math.PI)};
  }
  function calculate(target, lens, rotation) {
    const onEyeAxis = axis(lens.axis+rotation);
    const t = vector(target.sphere,target.cylinder,target.axis);
    const l = vector(lens.sphere,lens.cylinder,onEyeAxis);
    const difference = {m:t.m-l.m,j0:t.j0-l.j0,j45:t.j45-l.j45};
    return {onEyeAxis, residual:fromVector(difference), targetVector:t, lensVector:l,
      difference, compensatedAxis:axis(target.axis-rotation)};
  }
  // Shortest signed angular displacement, positive anticlockwise.
  function dragDelta(previous, next) {
    return ((next-previous+540)%360)-180;
  }
  function dragRotation(rotation, delta) {
    return Math.max(-90,Math.min(90,rotation+delta));
  }
  const api={axis,vector,fromVector,calculate,dragDelta,dragRotation};
  if(typeof module!=="undefined" && module.exports) module.exports=api;
  else root.ToricCalculations=api;
})(typeof window!=="undefined"?window:this);
