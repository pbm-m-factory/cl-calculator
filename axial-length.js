"use strict";
const alMath=window.CLMath;
const el=id=>document.getElementById(id);
const ids=["age","sex","k1","k2","al-sphere","al-cylinder"];
const write=(id,value)=>{el(id).textContent=value;};
const outputs=["al-result","al-mean","al-ser"];
const fmt=n=>(n>0?"+":n<0?"−":"")+Math.abs(n).toFixed(2);
function updateAL(){
 const v=ids.map(id=>alMath.parse(el(id).value));
 write("al-error","");write("al-warning","");el("al-warning").hidden=true;
 outputs.forEach(id=>write(id,"—"));
 if(v.some(n=>n===null))return;
 try{
  const r=alMath.axialLength(...v);
  write("al-result",r.length.toFixed(2)+" mm");
  write("al-mean",r.k.toFixed(2)+" mm");
  write("al-ser",fmt(r.ser)+" D");
  if(r.outsidePopulation){
   write("al-warning","Outside the studied juvenile myopic population (approx. 6–15 years, myopic refraction). The displayed estimate is an extrapolation; accuracy has not been established for these inputs.");
   el("al-warning").hidden=false;
  }
 }catch(err){write("al-error",err.message);}
}
ids.forEach(id=>el(id).addEventListener("input",updateAL));
el("sex").addEventListener("change",updateAL);
document.querySelectorAll("[data-sign]").forEach(btn=>btn.addEventListener("click",()=>{
 const input=el(btn.dataset.sign),v=input.value.trim().replace(/−/g,"-");
 input.value=v.startsWith("-")?v.slice(1):"-"+v.replace(/^\+/,"");input.focus();updateAL();
}));
let lastAxialExample;
el("example-al").addEventListener("click",()=>{
 const next=alMath.example("axial",lastAxialExample,ids.map(id=>el(id).value));
 lastAxialExample=next;
 next.forEach((v,i)=>el(ids[i]).value=v);
 updateAL();
});
el("clear-al").addEventListener("click",()=>{ids.forEach(id=>el(id).value="");updateAL();el("age").focus();});
updateAL();
