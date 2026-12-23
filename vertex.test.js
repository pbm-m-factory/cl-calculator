const test=require('node:test'),assert=require('node:assert/strict');
const {frame,ray,effective,required,axial}=require('./vertex.js');
for(const p of [10,-10]){
 test('Corrected powers and retinal focus '+p,()=>{
  for(const t of [0,15,18,33,36]){
   const f=frame(p,t);assert.ok(Math.abs(f.focus-axial)<1e-10);
   assert.ok(Math.abs(f.p-required(f.target,f.d))<1e-10);
  }
  assert.equal(frame(p,0).d,10);assert.equal(frame(p,15).d,15);assert.equal(frame(p,33).d,0);
  assert.ok(frame(p,15).p<p);assert.ok(frame(p,33).p>p);
 });
 test('Fixed power motion and ray convergence '+p,()=>{
  assert.equal(frame(p,8).p,p);assert.ok(frame(p,8).shift<0);
  assert.ok(frame(p,25).shift>0);assert.equal(frame(p,25).p,frame(p,15).p);
  for(let t=0;t<=36;t+=.05){
   const f=frame(p,t);assert.ok(f.d>=0&&f.d<=15);
   for(const h of [-5,-2.5,0,2.5,5]){
    const r=ray(f,h);assert.ok(Math.abs(r.hc+r.v*f.focus)<1e-10);
   }
  }
 });
}
test('Independent playback, seeking and generated ray diagrams',()=>{
 const vm=require('node:vm'),fs=require('node:fs');
 function card(p){
  const nodes=new Map();
  return {dataset:{vertex:String(p)},querySelector(sel){
   if(!nodes.has(sel))nodes.set(sel,{value:0,innerHTML:'',textContent:'',events:{},addEventListener(n,fn){this.events[n]=fn}});
   return nodes.get(sel);
  }};
 }
 const cards=[card(10),card(-10)];let callbacks=[],nextId=0;
 vm.runInNewContext(fs.readFileSync(__dirname+'/vertex.js','utf8'),{document:{querySelectorAll:()=>cards},requestAnimationFrame:fn=>{callbacks.push(fn);return ++nextId},cancelAnimationFrame:()=>{}});
 for(const c of cards){
  const q=s=>c.querySelector(s), seek=q('.vd-seek');
  assert.equal(q('.vd-focus').textContent,'On retina');
  for(const [t,word] of [[8,'in front'],[15,'On retina'],[25,'behind'],[36,'On retina']]){
   seek.value=t;seek.events.input();assert.ok(q('.vd-focus').textContent.includes(word));
   assert.ok(q('.vd-main').innerHTML.includes('vd-ray'));assert.ok(q('.vd-inset').innerHTML.includes('Retina'));
   if(t===25)assert.ok(q('.vd-inset').innerHTML.includes('vd-projection'));
  }
  q('.vd-reset').events.click();assert.equal(seek.value,0);
  q('.vd-play').events.click();callbacks.shift()(1000);callbacks.shift()(1500);assert.equal(seek.value,0.5);
  q('.vd-play').events.click();callbacks=[];
 }
});
