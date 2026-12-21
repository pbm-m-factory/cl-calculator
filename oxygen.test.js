"use strict";
const assert=require("node:assert/strict"),O=require("./oxygen-calculations.js");
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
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
console.log("PASS: Dk/t units, equal and inverse comparisons, symmetric profiles, power sign, bounds and invalid inputs.");
