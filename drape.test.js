const assert=require('node:assert/strict'),D=require('./drape.js');
for(let x=-7;x<=7;x+=.05){
 for(let p=0;p<=1;p+=.025){
   const z=D.profile(x,p);assert(Number.isFinite(z));assert(z<D.ocular(x),'lens must remain anterior to eye');
   assert(Math.abs(z-D.profile(-x,p))<1e-10);
 }
 assert(Math.abs(D.profile(x,1)-(D.ocular(x)-.065))<1e-10);
 assert(Math.abs((D.profile(x,0)-D.profile(0,0))-D.free(x))<1e-10);
}
assert.equal(D.stage(0),'Before application · undeformed lens');
assert.equal(D.stage(1),'Lens draped over the ocular surface');
console.log('Draping geometry checks passed');
// Test actual mounted controls and requestAnimationFrame lifecycle without a browser.
const ctx=new Proxy({}, {get:(o,k)=>o[k]||(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
const element=()=>({value:'0',textContent:'',listeners:{},addEventListener(k,f){this.listeners[k]=f},setAttribute(k,v){this[k]=v}});
const canvas=Object.assign(element(),{width:800,height:370,getContext:()=>ctx});
const play=element(),slider=element(),label=element();
let nextFrame,seq=0;global.requestAnimationFrame=cb=>(nextFrame=cb,++seq);global.cancelAnimationFrame=()=>{nextFrame=undefined;};
D.mount({getElementById:id=>({'drape-plot':canvas,'drape-play':play,'drape-progress':slider,'drape-stage':label})[id]});
assert.equal(label.textContent,D.stage(0));slider.value='100';slider.listeners.input();
assert.equal(label.textContent,D.stage(1));assert.equal(play.textContent,'Replay animation');
play.listeners.click();assert.equal(play.textContent,'Pause animation');assert.equal(slider.value,0);
nextFrame(100);nextFrame(2000);assert.equal(slider.value,50);play.listeners.click();assert.equal(play.textContent,'Resume animation');assert.equal(nextFrame,undefined);
play.listeners.click();nextFrame(2100);nextFrame(5000);assert.equal(slider.value,100);assert.equal(play.textContent,'Replay animation');assert.equal(label.textContent,D.stage(1));
console.log('Draping playback, pause, replay and scrub handlers passed');
