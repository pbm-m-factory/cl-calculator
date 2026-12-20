"use strict";
const math = window.CLMath;
const $ = id => document.getElementById(id);
const values = ids => ids.map(id => math.parse($(id).value));
const write = (id, value) => { $(id).textContent = value; };
const fmt = n => {
  if (Math.abs(n) < .005) n = 0;
  return (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n).toFixed(2);
};
const axisFmt = a => a === null ? "—" : String(a);
const prescription = p => p.a === null ? fmt(p.s) + " D" : fmt(p.s) + " / " + fmt(p.c) + " × " + axisFmt(p.a);
const ocularIds = ["sphere","cylinder","axis","bvd"];
const outputIds = ["rounded","raw","axis1","axis2","m1","m2","v1","v2"];
function clearOcularResults() { outputIds.forEach(id => write(id,"—")); }
function invalid(id, val) { $(id).setAttribute("aria-invalid",String(val)); }
function updateOcular() {
  const [s,c,a,d] = values(ocularIds);
  ocularIds.forEach(id=>invalid(id,false));
  write("ocular-error","");
  if ([s,c,d].some(v=>v===null) || (c!==0 && a===null)) { clearOcularResults(); return; }
  invalid("sphere",!Number.isFinite(s));
  invalid("cylinder",!Number.isFinite(c));
  invalid("bvd",!Number.isFinite(d)||d<0);
  invalid("axis", (a!==null || c!==0) && (!Number.isInteger(a)||a<1||a>180));
  try {
    const r = math.ocular(s,c,a,d);
    write("rounded",prescription(r.rounded));
    write("raw",prescription(r.raw));
    write("axis1",axisFmt(r.a1));write("axis2",axisFmt(r.a2));
    ["m1","m2","v1","v2"].forEach(key=>write(key,fmt(r[key])));
  } catch(err) { clearOcularResults();write("ocular-error",err.message); }
}
function updateConversion(id, output, errId, calculate, unit) {
  const n = math.parse($(id).value);
  write(errId,""); invalid(id,false);
  if(n===null){write(output,"—");return;}
  try{write(output,calculate(n).toFixed(2)+" "+unit);}catch(err){write(output,"—");write(errId,err.message);invalid(id,true);}
}
function updateCornea(){
  updateConversion("kdiff","astig-out","k-error",math.kToD,"D");
  updateConversion("astig","k-out","astig-error",math.dToK,"mm");
}
function assign(ids,vals){ids.forEach((id,i)=>{$(id).value=vals[i];});}
const lastExamples = {};
function loadExample(topic, ids, update) {
  const next = math.example(topic,lastExamples[topic],ids.map(id=>$(id).value));
  lastExamples[topic] = next;
  assign(ids,next);
  update();
}

if ($("ocular")) {
  ocularIds.forEach(id=>$(id).addEventListener("input",updateOcular));
  document.querySelectorAll("[data-sign]").forEach(btn=>btn.addEventListener("click",()=>{
    const el=$(btn.dataset.sign),value=el.value.trim().replace(/−/g,"-");
    el.value = value.startsWith("-") ? value.slice(1) : "-" + value.replace(/^\+/,"");
    el.focus(); updateOcular();
  }));
  $("clear-ocular").addEventListener("click",()=>{assign(ocularIds,["","","",""]);updateOcular();$("sphere").focus();});
  $("example-ocular").addEventListener("click",()=>loadExample("ocular",ocularIds,updateOcular));
  updateOcular();
  // Keep old links to the former corneal section working.
  if (window.location.hash === "#cornea") window.location.replace("corneal-astigmatism.html");
}
if ($("cornea")) {
  ["kdiff","astig"].forEach(id=>$(id).addEventListener("input",updateCornea));
  $("clear-cornea").addEventListener("click",()=>{assign(["kdiff","astig"],["",""]);updateCornea();$("kdiff").focus();});
  $("example-cornea").addEventListener("click",()=>loadExample("cornea",["kdiff","astig"],updateCornea));
  updateCornea();
}
