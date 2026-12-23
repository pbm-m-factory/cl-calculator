"use strict";
const assert=require("node:assert/strict"),O=require("./oxygen-calculations.js");
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
// Regression against Table 1 (rounded published predictions) and the corrected formula.
for(const [w,dk] of [[38,7.5],[42,8.8],[50,12.2],[63,20.4],[68,24.8],[70,26.9]])assert.equal(O.hydrogelPermeability(w).toFixed(1),dk.toFixed(1));
near(O.hydrogelPermeability(58),16.700248948854973);
assert.ok(O.hydrogelPermeability(70)>O.hydrogelPermeability(38));
for(const w of [0,100,-1,101,NaN,Infinity])assert.throws(()=>O.hydrogelPermeability(w),RangeError);
near(O.transmissibility(100,100),100);
near(O.transmissibility(25,100),25);
near(O.transmissibility(100,200),50);
near(O.thicknessFor(100,50),200);
near(O.transmissibility(50,100),O.transmissibility(100,200));
for(const p of [-12,-6,0,6,12]){
 const points=O.profile(100,p,80,4),c=points[40],end=points[0];
 near(end.t,points[80].t);
 near(c.t,80+Math.max(p,0)*16/.8);
 near(end.t,80+Math.max(-p,0)*16/.8);
 for(const x of points){assert.ok(x.t>=80&&x.dkt>0);near(x.dkt,10000/x.t);}
}
assert.throws(()=>O.transmissibility(100,0),RangeError);
assert.throws(()=>O.transmissibility(-1,80),RangeError);
assert.throws(()=>O.thicknessAt(6,80,4,5),RangeError);
console.log("PASS: conventional hydrogel Dk, published predictions, Dk/t units, equal and inverse comparisons, symmetric profiles, power sign, bounds and invalid inputs.");
