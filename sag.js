(function(){
"use strict";
const $=id=>document.getElementById(id);
const keys=['eye-r','eye-d','eye-e','a-r','a-d','a-e','b-r','b-d','b-e'];
const defaults=[7.8,11.8,0.5,8.6,14,0.4,8.6,14.5,0.4];
const fmt=(n,d=0)=>n.toLocaleString('en-GB',{minimumFractionDigits:d,maximumFractionDigits:d});
const um=n=>fmt(n*1000);
const signed=n=>n>=0?'+'+um(n):'−'+um(-n);
const canvas=$('sag-plot'), ctx=canvas.getContext('2d');
function read(prefix){
  const [r,d,e]=['r','d','e'].map(k=>{
    const el=$(prefix+'-'+k), n=el.valueAsNumber;
    if(!Number.isFinite(n)||n<Number(el.min)||n>Number(el.max))throw Error('Enter all parameters within the displayed input ranges.');
    return n;
  });
  return {r,d,e};
}
function draw(eye,a,b){
  const W=canvas.width,H=canvas.height, xMax=Math.max(eye.d,a.d,b.d)/2+0.5;
  const eFn=x=>Sag.ocularSag(eye.r,eye.e,eye.d,x);
  const aFn=x=>Sag.conicSag(a.r,a.e,x);
  const bFn=x=>Sag.conicSag(b.r,b.e,x);
  const zMax=Math.max(eFn(xMax),aFn(a.d/2),bFn(b.d/2))+0.4;
  const scale=Math.min((W-100)/(2*xMax),(H-100)/zMax);
  const X=x=>W/2+x*scale,Z=z=>35+z*scale;
  ctx.clearRect(0,0,W,H);ctx.font='16px Open Sans, Arial';ctx.fillStyle='#555';ctx.textAlign='center';
  ctx.strokeStyle='#e0dce3';ctx.lineWidth=1;ctx.setLineDash([]);
  for(let x=-Math.floor(xMax);x<=Math.floor(xMax);x++){ctx.beginPath();ctx.moveTo(X(x),35);ctx.lineTo(X(x),Z(zMax));ctx.stroke();ctx.fillText(String(x),X(x),Z(zMax)+23);}
  ctx.textAlign='right';
  for(let z=0;z<=Math.floor(zMax);z++){ctx.beginPath();ctx.moveTo(X(-xMax),Z(z));ctx.lineTo(X(xMax),Z(z));ctx.stroke();ctx.fillText(String(z),X(-xMax)-8,Z(z)+5);}
  ctx.textAlign='center';ctx.fillText('Distance from axis (mm)',W/2,H-10);
  ctx.save();ctx.translate(16,H/2);ctx.rotate(-Math.PI/2);ctx.fillText('Sag (mm)',0,0);ctx.restore();
  function curve(fn,left,right,col,dash,width=4){
    ctx.beginPath();ctx.strokeStyle=col;ctx.lineWidth=width;ctx.setLineDash(dash);
    for(let i=0;i<=160;i++){let x=left+(right-left)*i/160;let y=fn(Math.abs(x));if(i===0)ctx.moveTo(X(x),Z(y));else ctx.lineTo(X(x),Z(y));}ctx.stroke();ctx.setLineDash([]);
  }
  let limbus=eye.d/2;
  curve(eFn,-limbus,limbus,'#444',[],5);curve(eFn,-xMax,-limbus,'#777',[8,6],3);curve(eFn,limbus,xMax,'#777',[8,6],3);
  curve(aFn,-a.d/2,a.d/2,'#660099',[],3);curve(bFn,-b.d/2,b.d/2,'#168077',[10,5],3);
  for(const [lens,fn,c] of [[a,aFn,'#660099'],[b,bFn,'#168077']]){
    const edge=lens.d/2,z=fn(edge);
    ctx.strokeStyle=c;ctx.lineWidth=1.5;ctx.setLineDash([4,5]);ctx.beginPath();ctx.moveTo(X(-edge),Z(z));ctx.lineTo(X(edge),Z(z));ctx.stroke();ctx.setLineDash([]);
    for(const sign of [-1,1]){ctx.fillStyle=c;ctx.beginPath();ctx.arc(X(sign*edge),Z(z),4,0,Math.PI*2);ctx.fill();}
  }
  ctx.fillStyle='#444';for(const sign of [-1,1]){ctx.beginPath();ctx.arc(X(sign*limbus),Z(eFn(limbus)),5,0,Math.PI*2);ctx.fill();}
}
function update(){
  try{
    const eye=read('eye'),a=read('a'),b=read('b'),A=Sag.compare(eye,a),B=Sag.compare(eye,b);
    const chord=Math.min(a.d,b.d), ca=Sag.conicSag(a.r,a.e,chord/2),cb=Sag.conicSag(b.r,b.e,chord/2);
    draw(eye,a,b);
    $('sag-results').innerHTML=[
      ['Lens diameter (mm)',fmt(a.d,1),fmt(b.d,1)],
      ['Lens sag (µm)',um(A.lensSag),um(B.lensSag)],
      ['Model ocular sag (µm)',um(A.eyeSag),um(B.eyeSag)],
      ['Sag difference (µm)',signed(A.difference),signed(B.difference)],
      ['Centred radial overlap (mm)',fmt(A.overlap,2),fmt(B.overlap,2)]
    ].map(([label,av,bv])=>'<tr><th scope="row">'+label+'</th><td>'+av+'</td><td>'+bv+'</td></tr>').join('');
    $('common-sag').textContent='At a '+fmt(chord,1)+' mm chord: lens A '+um(ca)+' µm; lens B '+um(cb)+' µm. '+(Math.abs(ca-cb)<0.0005?'Both have the same sag to displayed precision.':'Lens '+(ca>cb?'A':'B')+' is '+um(Math.abs(ca-cb))+' µm deeper.');
    $('worked-sag').textContent='Lens A: r = '+fmt(a.r,2)+' mm; e = '+fmt(a.e,2)+'; x = '+fmt(a.d/2,2)+' mm; calculated sag = '+um(A.lensSag)+' µm.';
    canvas.setAttribute('aria-label','Apex-aligned surfaces. Lens A sag '+um(A.lensSag)+' micrometres; lens B '+um(B.lensSag)+' micrometres. Ocular sag at the respective diameters '+um(A.eyeSag)+' and '+um(B.eyeSag)+' micrometres.');
    $('sag-error').textContent='';
  }catch(err){
    ctx.clearRect(0,0,canvas.width,canvas.height);canvas.setAttribute('aria-label','No plot: invalid geometry');
    $('sag-error').textContent=err.message;$('sag-results').innerHTML='';$('common-sag').textContent='—';$('worked-sag').textContent='';
  }
}
function set(values){keys.forEach((k,i)=>$(k).value=values[i]);for(const k of ['eye-e','a-d','b-d'])$(k+'-range').value=$(k).value;update();}
keys.forEach(k=>$(k).addEventListener('input',()=>{if($(k+'-range')&&$(k).value!=='')$(k+'-range').value=$(k).value;update();}));
for(const k of ['eye-e','a-d','b-d'])$(k+'-range').addEventListener('input',()=>{$(k).value=$(k+'-range').value;update();});
const examples={diameter:defaults,radius:[7.8,11.8,.5,8.3,14.2,.4,8.8,14.2,.4],shape:[7.8,11.8,.5,8.6,14.2,.2,8.6,14.2,.6]};
document.querySelectorAll('[data-example]').forEach(el=>el.addEventListener('click',()=>set(examples[el.dataset.example])));
$('reset').addEventListener('click',()=>set(defaults));
function pick(min,max,step){return +(min+Math.floor(Math.random()*(Math.round((max-min)/step)+1))*step).toFixed(2);}
$('new-example').addEventListener('click',()=>set([pick(7.4,8.3,.1),pick(11,12.8,.2),pick(.3,.7,.1),pick(8.3,9,.1),pick(13.5,14.5,.1),pick(.2,.6,.1),pick(8.3,9,.1),pick(13.5,14.5,.1),pick(.2,.6,.1)]));
let answer=0,qr,qd,qe;
function next(){qr=pick(8.2,9,.1);qd=pick(13,14.5,.1);qe=Math.random()<.5?0:pick(.3,.7,.1);answer=Sag.conicSag(qr,qe,qd/2)*1000;$('question').textContent='Calculate sagittal depth for a model lens with BOZR '+fmt(qr,2)+' mm, diameter '+fmt(qd,1)+' mm and eccentricity '+fmt(qe,2)+'. Round to the nearest micrometre.';$('answer').value='';$('feedback').hidden=true;}
$('next').addEventListener('click',next);$('quiz').addEventListener('submit',event=>{event.preventDefault();const ok=Math.abs($('answer').valueAsNumber-answer)<=1;const f=$('feedback');f.hidden=false;f.className='practice-feedback '+(ok?'correct':'incorrect');f.textContent=(ok?'Correct. ':'Not quite. ')+'Half chord = '+fmt(qd/2,2)+' mm. Using the conic sag equation, depth = '+fmt(answer)+' µm. A tolerance of 1 µm is allowed.';});
set(defaults);next();
})();
