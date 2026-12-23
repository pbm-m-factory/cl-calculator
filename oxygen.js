"use strict";
(()=>{
 const O=window.OxygenCalculations,$=id=>document.getElementById(id);
 const fmt=n=>n.toFixed(1),powerFmt=n=>(n>0?"+":n<0?"−":"")+Math.abs(n).toFixed(2)+" D";
 const read=id=>$(id).valueAsNumber;
 const valid=id=>{let el=$(id),n=read(id),ok=Number.isFinite(n)&&n>=+el.min&&n<=+el.max;el.setAttribute("aria-invalid",String(!ok));return ok};
 function updateHydrogel(){
  const id="water-content",w=read(id),ok=valid(id);
  $("hydrogel-error").textContent=ok?"":"Enter water content between 1 and 99%.";
  if(!ok){$("hydrogel-dk").textContent="—";$("hydrogel-working").textContent="";$("hydrogel-range-note").textContent="Study range: 38–70% water content at 35°C.";return}
  const dk=O.hydrogelPermeability(w);
  $("hydrogel-dk").textContent=fmt(dk);
  $("hydrogel-working").textContent="Dk = 1.67 × exp(0.0397 × "+w+") = "+fmt(dk)+".";
  $("hydrogel-range-note").textContent=(w<38||w>70)?"Extrapolation: this water content is outside the study range (38–70% at 35°C). Treat this estimate with caution.":"Within the study range of 38–70% water content at 35°C.";
 }
 $("water-content").addEventListener("input",()=>{if(valid("water-content"))$("water-content-range").value=$("water-content").value;updateHydrogel()});
 $("water-content-range").addEventListener("input",()=>{$("water-content").value=$("water-content-range").value;updateHydrogel()});
 const comparison=["dk-a","t-a","dk-b","t-b"];
 function compare(){
  const checks=comparison.map(valid);
  if(checks.some(ok=>!ok)){ $("compare-error").textContent="Enter Dk 1–300 and thickness 20–1000 µm.";["dkt-a","dkt-b","bar-label-a","bar-label-b"].forEach(id=>$(id).textContent="—");["bar-a","bar-b"].forEach(id=>$(id).style.width="0");$("ratio").textContent="";$("compare-work").textContent="";return }
  $("compare-error").textContent="";
  const [da,ta,db,tb]=comparison.map(read),a=O.transmissibility(da,ta),b=O.transmissibility(db,tb),max=Math.max(a,b);
  for(const [name,v] of [["a",a],["b",b]]){$("dkt-"+name).textContent=fmt(v);$("bar-label-"+name).textContent=fmt(v);$("bar-"+name).style.width=100*v/max+"%"}
  $("ratio").textContent=Math.abs(a-b)<1e-9?"Both lenses have the same Dk/t.":(a>b?"Lens A":"Lens B")+" has "+(Math.max(a,b)/Math.min(a,b)).toFixed(2)+" times the Dk/t of "+(a>b?"lens B.":"lens A.");
  $("compare-work").textContent="A: 100 × "+da+" ÷ "+ta+" = "+fmt(a)+". B: 100 × "+db+" ÷ "+tb+" = "+fmt(b)+".";
 }
 comparison.forEach(id=>{$(id).addEventListener("input",()=>{if(valid(id))$(id+"-range").value=$(id).value;compare()});$(id+"-range").addEventListener("input",()=>{$(id).value=$(id+"-range").value;compare()})});
 function setCompare(values){comparison.forEach((id,i)=>{$(id).value=values[i];$(id+"-range").value=values[i]});compare()}
 $("same-dk").onclick=()=>setCompare([100,80,100,160]);
 $("same-t").onclick=()=>setCompare([25,100,100,100]);
 $("equal-dkt").onclick=()=>setCompare([50,100,100,200]);
 $("reset-compare").onclick=()=>setCompare([25,100,100,100]);
 const profileIds=["profile-dk","minimum-t","optic-diameter","lens-index"];
 const purple="#660099",green="#08796d";
 function text(ctx,s,x,y,color="#554c58",size=14,align="center"){ctx.font=size+"px Open Sans,Arial,sans-serif";ctx.textAlign=align;ctx.textBaseline="middle";ctx.fillStyle=color;ctx.fillText(s,x,y)}
 function line(ctx,x1,y1,x2,y2,color="#bbb",width=1){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
 function thicknessPlot(points,radius){
  const c=$("thickness-canvas"),ctx=c.getContext("2d"),left=55,right=585,mid=140;
  ctx.clearRect(0,0,c.width,c.height);
  const maxT=Math.max(...points.map(p=>p.t)), scale=120/Math.max(350,maxT), X=r=>left+(r+radius)/(2*radius)*(right-left);
  // Show an illustrative curved posterior surface, not an optical ray trace.
  const back=r=>mid+32*(r/radius)**2,front=p=>back(p.r)-p.t*scale;
  ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(X(p.r),front(p)):ctx.moveTo(X(p.r),front(p)));
  [...points].reverse().forEach(p=>ctx.lineTo(X(p.r),back(p.r)));ctx.closePath();ctx.fillStyle="#d9b4e9";ctx.fill();ctx.strokeStyle=purple;ctx.lineWidth=2;ctx.stroke();
  for(let r of [-radius,0,radius]){
   let p=points[Math.round((r+radius)/(2*radius)*(points.length-1))];let x=X(r);
   line(ctx,x,front(p),x,back(r),green,2);
   text(ctx,fmt(p.t)+" µm",x,Math.max(15,front(p)-13),green,13);
   text(ctx,r===0?"Centre":(r<0?"−":"+")+radius.toFixed(1)+" mm",x,232,"#555",13);
  }
  line(ctx,left,211,right,211,"#b1a8b4");text(ctx,"Optic zone",320,251,"#555",13);
  c.setAttribute("aria-label","Idealised lens cross section: centre "+fmt(points[(points.length-1)/2].t)+" micrometres; outer optic zone "+fmt(points[0].t)+" micrometres");
 }
 function oxygenPlot(points,radius){
  const c=$("oxygen-canvas"),ctx=c.getContext("2d");ctx.clearRect(0,0,c.width,c.height);
  let max=Math.max(...points.map(p=>p.dkt)),top=Math.max(10,Math.ceil(max/10)*10),X=r=>62+(r+radius)/(2*radius)*542,Y=v=>263-v/top*225;
  text(ctx,"Local Dk/t (traditional units)",62,18,"#524559",14,"left");
  for(let i=0;i<=4;i++){const v=top*i/4;line(ctx,62,Y(v),604,Y(v),"#e2d9e5");text(ctx,fmt(v),54,Y(v),"#555",12,"right")}
  for(let x of [-radius,-radius/2,0,radius/2,radius]){line(ctx,X(x),263,X(x),268,"#888");text(ctx,x.toFixed(1),X(x),283,"#555",12)}
  line(ctx,62,38,62,263,"#888");line(ctx,62,263,604,263,"#888");text(ctx,"Radial position (mm)",333,304,"#555",13);
  ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(X(p.r),Y(p.dkt)):ctx.moveTo(X(p.r),Y(p.dkt)));ctx.strokeStyle=green;ctx.lineWidth=3;ctx.stroke();
  for(let i of [0,(points.length-1)/2,points.length-1]){let p=points[i];ctx.beginPath();ctx.arc(X(p.r),Y(p.dkt),4,0,2*Math.PI);ctx.fillStyle=green;ctx.fill()}
  c.setAttribute("aria-label","Local transmissibility: centre "+fmt(points[(points.length-1)/2].dkt)+", outer optic zone "+fmt(points[0].dkt)+" traditional units.");
 }
 function updateProfile(){
  const p=read("lens-power");$("power-readout").textContent=powerFmt(p);
  let checked=profileIds.map(valid);
  if(checked.some(ok=>!ok)){$("profile-error").textContent="Enter Dk 1–300, minimum thickness 20–500 µm, diameter 4–10 mm and refractive index 1.35–1.60.";$("profile-results").textContent="";$("profile-note").textContent="";["thickness-canvas","oxygen-canvas"].forEach(id=>{let c=$(id);c.getContext("2d").clearRect(0,0,c.width,c.height);c.setAttribute("aria-label","Enter valid model parameters.")});return}
  $("profile-error").textContent="";
  const [dk,min,d,n]=profileIds.map(read),radius=d/2,points=O.profile(dk,p,min,radius,n);
  const center=points[40],outer=points[0],mid=points[20];
  $("profile-results").innerHTML=[["Centre",center],["Mid-optic zone",mid],["Outer optic zone",outer]].map(([name,v])=>"<tr><th>"+name+"</th><td>"+fmt(v.t)+"</td><td>"+fmt(v.dkt)+"</td></tr>").join("");
  $("profile-note").textContent=p>0?"The thicker centre has lower local Dk/t than the outer optic zone.":p<0?"The thicker outer optic zone has lower local Dk/t than the centre.":"With plano power, this model has constant thickness and local Dk/t.";
  thicknessPlot(points,radius);oxygenPlot(points,radius);
 }
 profileIds.concat("lens-power").forEach(id=>$(id).addEventListener("input",updateProfile));
 document.querySelectorAll("[data-power]").forEach(b=>b.addEventListener("click",()=>{$("lens-power").value=b.dataset.power;updateProfile()}));
 const pick=a=>a[Math.floor(Math.random()*a.length)];let q;
 function next(){
  let dk=pick([20,25,40,60,80,100,120,140]),t=pick([50,80,100,120,150,200]),dkt=O.transmissibility(dk,t),mode=pick(["forward","inverse","permeability"]);
  q={dk,t,dkt,mode,w:pick([38,42,50,55,58,63,68,70])};$("question").textContent=mode==="permeability"?"A conventional hydrogel lens has "+q.w+"% water content. Estimate its Dk using the Morgan and Efron equation.":mode==="forward"?"A lens has a Dk of "+dk+" and thickness "+t+" µm. Calculate its Dk/t.":"A lens has a Dk of "+dk+" and Dk/t of "+dkt.toFixed(2)+". Calculate its thickness in µm.";
  $("answer-label").firstChild.nodeValue=mode==="permeability"?"Dk (traditional units)":mode==="forward"?"Dk/t (traditional units)":"Thickness (µm)";$("answer").value="";$("feedback").hidden=true;
 }
 $("next").onclick=next;$("quiz").addEventListener("submit",e=>{e.preventDefault();const expected=q.mode==="permeability"?O.hydrogelPermeability(q.w):q.mode==="forward"?q.dkt:q.t,a=read("answer"),ok=Math.abs(a-expected)<=Math.max(.1,expected*.005);let fb=$("feedback");fb.hidden=false;fb.className="practice-feedback "+(ok?"correct":"incorrect");fb.textContent=(ok?"Correct! ":"Not quite. ")+(q.mode==="permeability"?"Dk = 1.67 × exp(0.0397 × "+q.w+") = "+fmt(expected)+".":q.mode==="forward"?"Dk/t = 100 × "+q.dk+" ÷ "+q.t+" = "+fmt(q.dkt)+".":"Thickness = 100 × "+q.dk+" ÷ "+q.dkt.toFixed(2)+" ≈ "+fmt(q.t)+" µm.");});
 updateHydrogel();compare();updateProfile();next();
})();
