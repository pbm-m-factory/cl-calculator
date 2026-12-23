/* Paraxial teaching model: thin corrective lens and equivalent relaxed eye.
   Distances in mm, powers in dioptres. The eye's full optical power is lumped
   at the corneal plane; the posterior image space has refractive index 1.336. */
"use strict";
(function(root){
const n=1.336, axial=n*1000/60, duration=36;
const effective=(p,d)=>p/(1-d*p/1000);
const required=(target,d)=>target/(1+d*target/1000);
function frame(start,t){
  t=Math.min(duration,Math.max(0,t));
  const target=effective(start,10), p15=required(target,15);
  const ease=x=>x*x*(3-2*x);
  const mix=(a,b,x)=>a+(b-a)*ease(x);
  let d=10,p=start,stage=0;
  if(t>=3&&t<8){d=mix(10,15,(t-3)/5);stage=1;}
  else if(t>=8&&t<11){d=15;stage=2;}
  else if(t>=11&&t<15){d=15;p=mix(start,p15,(t-11)/4);stage=3;}
  else if(t>=15&&t<18){d=15;p=p15;stage=4;}
  else if(t>=18&&t<25){d=mix(15,0,(t-18)/7);p=p15;stage=5;}
  else if(t>=25&&t<28){d=0;p=p15;stage=6;}
  else if(t>=28&&t<33){d=0;p=mix(p15,target,(t-28)/5);stage=7;}
  else if(t>=33){d=0;p=target;stage=8;}
  const eyePower=60-target, cornealPower=effective(p,d);
  const focus=n*1000/(eyePower+cornealPower);
  return {d,p,target,eyePower,cornealPower,focus,shift:focus-axial,stage};
}
function ray(f,h){
  const u=-f.p*h/1000, hc=h+f.d*u;
  return {h,hc,u,v:(u-f.eyePower*hc/1000)/n};
}
// Keep the fixed retinal inset within its visible range.
const powerLimit=15;
function parsePower(value){
  const normalized=String(value).trim().replace(/−/g,"-").replace(",",".");
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized))return null;
  const p=Number(normalized);
  return Number.isFinite(p)&&Math.abs(p)<=powerLimit?p: null;
}
const model={effective,required,frame,ray,n,axial,duration,parsePower,powerLimit};
if(typeof module!=="undefined"&&module.exports)module.exports=model;
root.VertexDemo=model;
if(typeof document==="undefined")return;
const fmt=x=>x===0?"0.00":(x>0?"+":"−")+Math.abs(x).toFixed(2);
const stageText=[
 "Corrected at 10 mm · light focuses on the retina.",
 "Moving the spectacle lens away · lens power is unchanged.",
 "At 15 mm · the focus is in front of the retina.",
 "Adjusting spectacle power to restore retinal focus.",
 "Corrected at 15 mm · light focuses on the retina.",
 "Moving towards the cornea · lens power is unchanged.",
 "At the corneal plane · the focus is behind the retina.",
 "Adjusting contact lens power to restore retinal focus.",
 "Corrected at the contact lens plane · light focuses on the retina."
];
const X=338,Y=150,S=12,R=X+S*axial;
const rayHeights=[-5,-2.5,0,2.5,5];
function mainDiagram(f){
  const lx=X-S*f.d, fx=X+S*f.focus, contact=f.d<0.35;
  const lensShape=f.p===0&&!contact
    ? `M ${lx-3} 79 H ${lx+3} V 221 H ${lx-3} Z`
    : contact
    ? `M ${X+12} 86 Q ${X-13} 150 ${X+12} 214 Q ${X-5} 150 ${X+12} 86 Z`
    : f.p>0
      ? `M ${lx} 79 Q ${lx-24} 150 ${lx} 221 Q ${lx+24} 150 ${lx} 79 Z`
      : `M ${lx-12} 79 Q ${lx+6} 150 ${lx-12} 221 L ${lx+12} 221 Q ${lx-6} 150 ${lx+12} 79 Z`;
  const rays=rayHeights.map(h=>{
    const r=ray(f,h), y0=Y+S*h, yc=Y+S*r.hc, yr=Y+S*(r.hc+r.v*axial);
    return `<path d="M 26 ${y0} H ${lx} L ${X} ${yc} L ${R} ${yr} " class="vd-ray"/>`+
    (fx>R+0.15?`<path d="M ${R} ${yr} L ${fx} ${Y}" class="vd-projection"/>`:"");
  }).join("");
  return `<rect width="720" height="300" rx="8" fill="#f8fafc"/>
  <path d="M ${X} ${Y} C ${X+18} 60 ${X+62} 36 ${X+139} 36 C ${X+210} 36 ${R} 80 ${R} ${Y} C ${R} 220 ${X+210} 264 ${X+139} 264 C ${X+62} 264 ${X+18} 240 ${X} ${Y} Z" fill="#e5f3f7" stroke="#557681" stroke-width="2"/>
  <path d="M ${X+14} 94 Q ${X} 121 ${X} 150 Q ${X} 179 ${X+14} 206" fill="none" stroke="#247a8d" stroke-width="4"/>
  <path d="M ${R-36} 78 Q ${R} 109 ${R} 150 Q ${R} 191 ${R-36} 222" fill="none" stroke="#ac6851" stroke-width="6"/>
  <path d="M ${R} 62 V 238" stroke="#ac6851" stroke-width="1" stroke-dasharray="3 5" opacity=".65"/>
  <path d="M 18 150 H 701" stroke="#a3b1b7" stroke-width="1" stroke-dasharray="5 5"/>
  <path d="${lensShape}" fill="#d4c0ec" fill-opacity=".8" stroke="#7851a9" stroke-width="2"/>
  <path d="M ${lx} 70 V 230" stroke="#7851a9" stroke-dasharray="3 4" opacity=".6"/>
  ${rays}
  <circle cx="${fx}" cy="${Y}" r="4.5" fill="#b04718" stroke="white" stroke-width="1.5"/>
  <text x="22" y="28" class="vd-svg-label">Light from infinity</text>
  <text x="${lx}" y="66" text-anchor="middle" class="vd-svg-label">${contact?"Contact lens":"Spectacle lens"}</text>
  <text x="${R+10}" y="55" class="vd-svg-label">Retina</text>
  <text x="${X+138}" y="50" text-anchor="middle" class="vd-svg-label">Eye</text>
  ${!contact?`<path d="M ${lx} 255 H ${X} M ${lx} 249 V 261 M ${X} 249 V 261" stroke="#596a75" fill="none" stroke-width="1.5"/><text x="${(lx+X)/2}" y="279" text-anchor="middle" class="vd-svg-label">${f.d.toFixed(1)} mm</text>`:""}
  `;
}
function insetDiagram(f){
  const z=8*S, cx=205, cy=75, fx=cx+f.shift*z;
  const left=-185/z,right=175/z;
  const rays=rayHeights.map(h=>{
    const r=ray(f,h), at=dx=>cy+z*(r.hc+r.v*(axial+dx));
    return `<path d="M 20 ${at(left)} L ${cx} ${at(0)}" class="vd-ray"/>`+
      (f.shift>0.001?`<path d="M ${cx} ${at(0)} L ${fx} ${cy}" class="vd-projection"/>`:"");
  }).join("");
  return `<rect width="400" height="150" rx="8" fill="#fff"/><path d="M 20 ${cy} H 380" stroke="#b3bec5" stroke-dasharray="5 5"/>
  <path d="M ${cx} 13 V 137" stroke="#ac6851" stroke-width="5"/>
  ${rays}<circle cx="${fx}" cy="${cy}" r="5" fill="#b04718" stroke="white" stroke-width="1.5"/>
  <text x="${cx}" y="12" text-anchor="middle" class="vd-svg-label">Retina</text>
  <text x="20" y="145" class="vd-svg-label">Anterior</text><text x="380" y="145" text-anchor="end" class="vd-svg-label">Posterior</text>`;
}
document.querySelectorAll("[data-vertex]").forEach(card=>{
  let start=Number(card.dataset.vertex); const q=s=>card.querySelector(s);
  const play=q(".vd-play"), restart=q(".vd-reset"), seek=q(".vd-seek"),
    stage=q(".vd-stage"), diagram=q(".vd-main"), inset=q(".vd-inset");
  const input=q(".vd-start"), sign=q(".vd-sign"), error=q(".vd-error"), eyeType=q(".vd-eye-type");
  let t=0,prev=null,raf=0,playing=false,lastStage=-1,valid=true;
  function render(){
    const f=frame(start,t);
    diagram.innerHTML=mainDiagram(f);inset.innerHTML=insetDiagram(f);
    q(".vd-distance").textContent=f.d.toFixed(1)+" mm";
    q(".vd-power").textContent=fmt(f.p)+" D";
    const shift=Math.abs(f.shift);
    q(".vd-focus").textContent=shift<1e-10?"On retina":(shift<0.005?"<0.01":shift.toFixed(2))+" mm "+(f.shift<0?"in front":"behind");
    seek.value=t;
    if(f.stage!==lastStage){
      stage.textContent=start===0?(f.stage===0?"Plano lens at 10 mm · light focuses on the retina.":f.stage===1||f.stage===5?"Moving the plano lens · focus remains on the retina.":f.stage===3||f.stage===7?"No lens power adjustment is needed.":"Plano lens · light remains focused on the retina."):stageText[f.stage];
      lastStage=f.stage;
    }
    eyeType.textContent=start>0?"Plus-powered lens · hyperopic eye":start<0?"Minus-powered lens · myopic eye":"Plano lens · emmetropic eye";
    play.textContent=playing?"Pause":t>=duration?"Replay animation":"Play animation";
  }
  function stop(){playing=false;cancelAnimationFrame(raf);prev=null;render();}
  function tick(now){
    if(!playing)return;
    if(prev!==null)t=Math.min(duration,t+(now-prev)/1000);
    prev=now;
    if(t>=duration){stop();return;}
    render();raf=requestAnimationFrame(tick);
  }
  play.addEventListener("click",()=>{if(!valid)return;if(playing){stop();return;}if(t>=duration)t=0;playing=true;prev=null;render();raf=requestAnimationFrame(tick);});
  restart.addEventListener("click",()=>{t=0;stop();});
  seek.addEventListener("input",()=>{t=Number(seek.value);stop();});
  function updatePower(){
    const next=parsePower(input.value);
    valid=next!==null;
    input.setAttribute("aria-invalid",String(!valid));
    error.textContent=valid?"":"Enter a lens power from −15 to +15 D. The diagram shows the last valid power.";
    play.disabled=seek.disabled=restart.disabled=!valid;
    if(valid){start=next;t=0;lastStage=-1;}
    stop();
  }
  input.addEventListener("input",updatePower);
  sign.addEventListener("click",()=>{
    const value=input.value.trim().replace(/−/g,"-");
    input.value=value.startsWith("-")?"+"+value.slice(1):value.startsWith("+")?"-"+value.slice(1):"-"+value;
    updatePower();
  });
  render();
});
})(typeof globalThis!=="undefined"?globalThis:this);
