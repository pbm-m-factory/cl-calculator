/* Teaching model: traditional Dk 10^-11 and Dk/t 10^-9 units. Thickness in µm. */
(function(root){
  "use strict";
  // Morgan & Efron (1998): conventional hydrogels only; W in percentage points.
  function hydrogelPermeability(waterPercent){
    if(!Number.isFinite(waterPercent)||waterPercent<=0||waterPercent>=100)throw new RangeError("Water content must be between 0 and 100 percent");
    return 1.67*Math.exp(0.0397*waterPercent);
  }
  function transmissibility(dk,t){
    if(!Number.isFinite(dk)||dk<=0||!Number.isFinite(t)||t<=0)throw new RangeError("Dk and thickness must be positive");
    return dk*100/t;
  }
  function thicknessFor(dk,dkt){return transmissibility(dk,dkt)}
  // Thin-lens/paraxial sag difference, assuming homogeneous material and spherical optic zone.
  // Positive power is thickest centrally; negative power is thickest at outer optic zone.
  function thicknessAt(power,minThickness,radius,r,n=1.4){
    if(![power,minThickness,radius,r,n].every(Number.isFinite)||minThickness<=0||radius<=0||Math.abs(r)>radius||n<=1)throw new RangeError("Invalid optical model parameters");
    // r in mm; sag difference in micrometres = |F| * r² / (2*(n-1)).
    return minThickness + Math.abs(power)*(power>=0?radius*radius-r*r:r*r)/(2*(n-1));
  }
  function profile(dk,power,minThickness,radius,n=1.4,segments=80){
    return Array.from({length:segments+1},(_,i)=>{
      let r=radius*(2*i/segments-1),t=thicknessAt(power,minThickness,radius,r,n);
      return {r,t,dkt:transmissibility(dk,t)}
    });
  }
  const api={hydrogelPermeability,transmissibility,thicknessFor,thicknessAt,profile};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.OxygenCalculations=api;
})(typeof window!=="undefined"?window:this);
