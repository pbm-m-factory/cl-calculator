const test=require('node:test'),assert=require('node:assert/strict');
const {frame,ray,effective,required,axial,parsePower,powerLimit}=require('./vertex.js');
for(const p of [-15,-10,-3.25,-0.25,0.25,3.25,10,15]){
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
test('Playback, seeking, changing lens power and generated ray diagrams',()=>{
 const vm=require('node:vm'),fs=require('node:fs');
 function card(p){
  const nodes=new Map();
  return {dataset:{vertex:String(p)},querySelector(sel){
   if(!nodes.has(sel))nodes.set(sel,{value:0,innerHTML:'',textContent:'',events:{},attrs:{},setAttribute(k,v){this.attrs[k]=v},addEventListener(n,fn){this.events[n]=fn}});
   return nodes.get(sel);
  }};
 }
 const cards=[card(10)];let callbacks=[],nextId=0;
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
  const input=q('.vd-start');
  for(const [value,label,power] of [['-7.50','myopic','−7.50 D'],['+4.25','hyperopic','+4.25 D'],['0','emmetropic','0.00 D']]){
   input.value=value;input.events.input();
   assert.equal(seek.value,0);assert.equal(q('.vd-power').textContent,power);
   assert.ok(q('.vd-eye-type').textContent.includes(label));
   assert.equal(q('.vd-focus').textContent,'On retina');
   seek.value=36;seek.events.input();assert.equal(q('.vd-focus').textContent,'On retina');
   if(value==='0'){seek.value=25;seek.events.input();assert.equal(q('.vd-focus').textContent,'On retina');assert.ok(q('.vd-stage').textContent.includes('remains'));}
  }
  input.value='+5.00';input.events.input();q('.vd-sign').events.click();
  assert.equal(input.value,'-5.00');assert.equal(q('.vd-power').textContent,'−5.00 D');
  q('.vd-play').events.click();assert.equal(q('.vd-play').textContent,'Pause');
  input.value='16';input.events.input();assert.equal(input.attrs['aria-invalid'],'true');
  assert.equal(q('.vd-power').textContent,'−5.00 D');assert.equal(q('.vd-play').disabled,true);assert.equal(seek.disabled,true);
  input.value='-15';input.events.input();assert.equal(q('.vd-play').disabled,false);assert.equal(q('.vd-power').textContent,'−15.00 D');assert.equal(seek.value,0);
  seek.value=25;seek.events.input();q('.vd-reset').events.click();assert.equal(q('.vd-power').textContent,'−15.00 D');assert.equal(seek.value,0);

 }
});

test('Both editions show exactly three readouts in the requested order',()=>{
 const fs=require('node:fs');
 for(const filename of ['index.html','iacle/index.html']){
  const html=fs.readFileSync(__dirname+'/'+filename,'utf8');
  const cards=[...html.matchAll(/<div class="vd-metrics">([\s\S]*?)<\/div>\s*<svg/g)];
  assert.equal(cards.length,1);
  assert.equal((html.match(/id="vd-start-power"/g)||[]).length,1);
  for(const card of cards){
   const labels=[...card[1].matchAll(/<span>([^<]+)<\/span>/g)].map(m=>m[1]);
   assert.deepEqual(labels,['Lens power','Vertex distance','Focal point']);
  }
  assert.ok(!html.includes('vd-needed'));
 }
 const css=fs.readFileSync(__dirname+'/vertex.css','utf8');
 assert.ok(css.includes('grid-template-columns:repeat(3,minmax(0,1fr))'));
 assert.equal((css.match(/grid-template-columns:/g)||[]).length,1);
});

test('Power validation, plano, and fixed inset bounds across the allowed range',()=>{
 for(const [s,p] of [['+15',15],['−15',-15],['0',0],['-2,50',-2.5],['.5',.5]])assert.equal(parsePower(s),p);
 for(const v of ['', '-', 'abc','Infinity','16','-15.01','1e2','2.3.4'])assert.equal(parsePower(v),null);
 for(let p=-powerLimit;p<=powerLimit;p+=0.25){
  for(let t=0;t<=36;t+=0.1){
   const f=frame(p,t);
   assert.ok(Number.isFinite(f.focus));
   assert.ok(205+96*f.shift>8&&205+96*f.shift<392,'focus marker visible');
   if(p===0){assert.equal(f.p,0);assert.equal(f.shift,0);}
  }
 }
});
