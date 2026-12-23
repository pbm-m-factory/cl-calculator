"use strict";
const assert=require("node:assert/strict");
const T=require("./toric-calculations.js");
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
const rx={sphere:-3,cylinder:-1.75,axis:180};
for(const r of [-90,-45,-30,-20,-1,0,1,20,30,45,90]){
 const x=T.calculate(rx,rx,r);
 close(Math.abs(x.residual.cylinder),2*1.75*Math.abs(Math.sin(r*Math.PI/180)));
 close(x.residual.sphere+x.residual.cylinder/2,0);
 assert.equal(T.axis(x.compensatedAxis+r),180);
 const compensated=T.calculate(rx,{...rx,axis:x.compensatedAxis},r);
 close(compensated.residual.sphere,0);close(compensated.residual.cylinder,0);assert.equal(compensated.residual.axis,null);
}
assert.equal(T.axis(-10),170);assert.equal(T.axis(0),180);assert.equal(T.axis(190),10);
const x=T.calculate({sphere:-3,cylinder:-2,axis:45},{sphere:-2,cylinder:-1,axis:45},0);
close(x.residual.sphere,-1);close(x.residual.cylinder,-1);close(x.residual.axis,45);
const crossed=T.calculate({sphere:0,cylinder:-2,axis:180},{sphere:0,cylinder:-2,axis:180},90);
close(crossed.residual.sphere,2);close(crossed.residual.cylinder,-4);close(crossed.residual.axis,180);
const sphere=T.calculate({sphere:-3,cylinder:0,axis:90},{sphere:-2,cylinder:0,axis:180},30);
close(sphere.residual.sphere,-1);assert.equal(sphere.residual.axis,null);
for(let a=1;a<=180;a++){const p={sphere:2,cylinder:-1.25,axis:a},v=T.fromVector(T.vector(p.sphere,p.cylinder,p.axis));close(v.sphere,p.sphere);close(v.cylinder,p.cylinder);close(v.axis,a);}
console.log("PASS: 180-axis round trips, rotation sign/wrap, matched-cylinder identity, compensation, crossed cylinder and power mismatch.");
// Drag angular deltas: crossing the atan2 seam must not reverse direction.
close(T.dragDelta(-90,-45),45);
close(T.dragDelta(-90,-135),-45);
close(T.dragDelta(179,-179),2);
close(T.dragDelta(-179,179),-2);
close(T.dragRotation(85,20),90);
close(T.dragRotation(-85,-20),-90);
close(T.dragRotation(90,-7),83);
close(T.dragRotation(-90,7),-83);
close(T.dragRotation(20,T.dragDelta(-70,-100)),-10);
console.log("PASS: direct drag direction, angular seam, clamping and immediate reversal.");
