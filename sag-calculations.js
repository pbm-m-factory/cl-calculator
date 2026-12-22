(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.Sag=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  "use strict";
  // Rationalised conic sag formula; remains well-defined at e = 1 (parabola).
  function conicSag(r,e,x){
    if(![r,e,x].every(Number.isFinite)||r<=0||e<0||e>1||x<0)throw Error('Invalid conic parameters.');
    const rad=r*r-(1-e*e)*x*x;
    if(rad<=0)throw Error('Chord exceeds the usable conic surface. Increase radius or reduce diameter.');
    return x*x/(r+Math.sqrt(rad));
  }
  function ocularSag(r,e,cornealD,x){
    if(!Number.isFinite(cornealD)||cornealD<=0||!Number.isFinite(x)||x<0)throw Error('Invalid ocular chord.');
    const limbus=cornealD/2;
    const z=conicSag(r,e,Math.min(x,limbus));
    if(x<=limbus)return z;
    const slope=limbus/Math.sqrt(r*r-(1-e*e)*limbus*limbus);
    return z+(x-limbus)*slope;
  }
  function compare(eye,lens){
    const x=lens.d/2;
    const lensSag=conicSag(lens.r,lens.e,x);
    const eyeSag=ocularSag(eye.r,eye.e,eye.d,x);
    return {lensSag,eyeSag,difference:lensSag-eyeSag,overlap:(lens.d-eye.d)/2};
  }
  return {conicSag,ocularSag,compare};
});
