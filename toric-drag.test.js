"use strict";
// Exercise the actual pointer listeners and synchronised rendering with a minimal DOM.
const assert=require("node:assert/strict");
const fs=require("node:fs"), vm=require("node:vm"), T=require("./toric-calculations.js");
const els={};
const noop=()=>{};
const ctx=new Proxy({}, {get:(obj,key)=>key==="createRadialGradient"?()=>({addColorStop:noop}):noop});
function el(id){
  if(els[id])return els[id];
  const node={id,value:"",textContent:"",checked:false,attrs:{},events:{},width:600,height:390,
    classList:{add:noop,remove:noop},
    addEventListener(type,cb){this.events[type]=cb},
    setAttribute(k,v){this.attrs[k]=v},
    get valueAsNumber(){return Number(this.value)},
    getContext(){return ctx},
    getBoundingClientRect(){return {left:20,top:30,width:300,height:195}},
    capture:null,
    setPointerCapture(id){this.capture=id},
    hasPointerCapture(id){return this.capture===id},
    releasePointerCapture(){this.capture=null}
  };
  return els[id]=node;
}
for(const [id,value,min,max] of [["ts",-3,-30,30],["tc",-1.75,-10,0],["ta",180,1,180],["ls",-3,-30,30],["lc",-1.75,-10,0],["la",180,1,180]]) Object.assign(el(id),{value:String(value),min:String(min),max:String(max)});
el("match").checked=true; el("rotation").value="20";
vm.runInNewContext(fs.readFileSync("toric.js","utf8"),{window:{ToricCalculations:T},document:{getElementById:el},Math});
assert.match(el("residual").textContent,/^[+-]?\d+\.\d{2} \/ -\d+\.\d{2} × \d{1,3}$/);
assert.doesNotMatch(el("question").textContent,/\b(?:DS|DC)\b/);
const eye=el("eye-view"), slider=el("rotation");
function event(type,angle,r=100,id=1){const t=angle*Math.PI/180;eye.events[type]({pointerId:id,isPrimary:true,button:0,clientX:20+(300+r*Math.cos(t))/2,clientY:30+(195-r*Math.sin(t))/2,preventDefault:noop})}
const read=()=>Number(slider.value);
event("pointerdown",0);assert.equal(read(),20);assert.equal(eye.capture,1);
event("pointermove",-30);assert.equal(read(),-10);
assert.equal(el("rotation-readout").textContent,"10° clockwise");
assert.equal(el("magnitude").textContent,Math.abs(T.calculate({sphere:-3,cylinder:-1.75,axis:180},{sphere:-3,cylinder:-1.75,axis:180},-10).residual.cylinder).toFixed(2)+" D");
event("pointermove",0);assert.equal(read(),20);
event("pointermove",120);assert.equal(read(),90);
event("pointermove",110);assert.equal(read(),80);
event("pointermove",100,0);event("pointermove",-150);assert.equal(read(),80);
event("pointermove",-155);assert.equal(read(),75);
event("pointerup",-155);assert.equal(eye.capture,null);
event("pointermove",-170);assert.equal(read(),75);
event("pointerdown",0,0);assert.equal(eye.capture,null);
event("pointerdown",180);event("pointermove",-175);assert.equal(read(),80);
event("pointercancel",-175);assert.equal(eye.capture,null);
slider.value="-25";slider.events.input();assert.equal(el("rotation-readout").textContent,"25° clockwise");
el("align").events.click();assert.equal(read(),0);
assert.equal(el("residual").textContent,"0.00");
console.log("PASS: actual pointer handlers, scaled canvas, no jump, CW/CCW, clamping, centre crossing, capture/cancel, slider and results.");
