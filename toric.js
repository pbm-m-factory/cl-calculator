"use strict";
(() => {
  const T=window.ToricCalculations, $=id=>document.getElementById(id);
  const targetIds=["ts","tc","ta"], lensIds=["ls","lc","la"];
  const rad=a=>a*Math.PI/180, purple="#660099", amber="#b96816", teal="#08796d";
  const fixed=(n,p=2)=>Math.abs(n)<0.5*10**(-p)?(0).toFixed(p):n.toFixed(p);
  const signed=n=> (n>0.005?"+":"")+fixed(n);
  const axisLabel=a=>a===null?"—":String(Math.round(a)||180);
  const read=ids=>Object.fromEntries(ids.map((id,i)=>[["sphere","cylinder","axis"][i],$(id).valueAsNumber]));
  const rotationText=r=>r===0?"0° · aligned":Math.abs(r)+"° "+(r>0?"anticlockwise":"clockwise");
  const match=$("match");
  let current=null;
  const eyeGeometry={x:300,y:195,R:135};
  const canvas=$("eye-view"), slider=$("rotation");
  let drag=null;
  function point(e){
    const b=canvas.getBoundingClientRect();
    return {x:(e.clientX-b.left)*canvas.width/b.width-eyeGeometry.x,
      y:eyeGeometry.y-(e.clientY-b.top)*canvas.height/b.height};
  }
  function angle(p){return Math.atan2(p.y,p.x)*180/Math.PI}
  canvas.addEventListener("pointerdown",e=>{
    if(!current||drag||!e.isPrimary||e.button!==0)return;
    const p=point(e),distance=Math.hypot(p.x,p.y);
    // Only the lens itself can be grabbed; very near the centre an angle is undefined.
    if(distance<16||distance>eyeGeometry.R+12)return;
    e.preventDefault();
    drag={id:e.pointerId,last:angle(p),rotation:+slider.value};
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.add("dragging");
  });
  canvas.addEventListener("pointermove",e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const p=point(e);
    if(Math.hypot(p.x,p.y)<16){drag.last=null;return}
    const a=angle(p);
    if(drag.last===null){drag.last=a;return}
    drag.rotation=T.dragRotation(drag.rotation,T.dragDelta(drag.last,a));
    drag.last=a;
    const r=Math.round(drag.rotation);
    if(r!==+slider.value){slider.value=r;update()}
  });
  function finishDrag(e){
    if(!drag||drag.id!==e.pointerId)return;
    drag=null;
    canvas.classList.remove("dragging");
    if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);
  }
  ["pointerup","pointercancel","lostpointercapture"].forEach(event=>canvas.addEventListener(event,finishDrag));
  function line(ctx,x1,y1,x2,y2,color,width=1,dash=[]) {
    ctx.beginPath();ctx.setLineDash(dash);ctx.strokeStyle=color;ctx.lineWidth=width;
    ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.setLineDash([]);
  }
  function circle(ctx,x,y,r,fill,stroke,width=1){
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
  }
  function label(ctx,text,x,y,color="#45404b",size=14,align="center"){
    ctx.font=size+"px Open Sans,Arial,sans-serif";ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline="middle";ctx.fillText(text,x,y)
  }
  function eye(target,lens,r,actual){
    const c=$("eye-view"), ctx=c.getContext("2d"), {x,y,R}=eyeGeometry;
    ctx.clearRect(0,0,c.width,c.height);
    // Schematic anterior eye, not photographic anatomy.
    ctx.beginPath();ctx.moveTo(40,y);ctx.bezierCurveTo(170,8,430,8,560,y);ctx.bezierCurveTo(430,382,170,382,40,y);ctx.closePath();
    ctx.fillStyle="#fff";ctx.fill();ctx.strokeStyle="#b1a5b2";ctx.lineWidth=2;ctx.stroke();
    const iris=ctx.createRadialGradient(x,y,22,x,y,101);iris.addColorStop(0,"#855e41");iris.addColorStop(.4,"#b29b68");iris.addColorStop(.8,"#82694b");iris.addColorStop(1,"#4d4136");
    circle(ctx,x,y,101,iris,"#6f6350",2);
    for(let i=0;i<86;i++){let a=i*Math.PI*2/86;line(ctx,x+48*Math.cos(a),y+48*Math.sin(a),x+96*Math.cos(a+.027),y+96*Math.sin(a+.027),i%3?"#9b835b66":"#4d453d88",1)}
    circle(ctx,x,y,39,"#24212b",null);circle(ctx,x-13,y-12,8,"#ffffffbd",null);
    circle(ctx,x,y,R,"#d0e9f126","#5599a8",2.5);
    // Clock dial ticks and clinical axis values on an examiner-view plot.
    for(let a=0;a<360;a+=15){const t=rad(a);const L=a%30===0?10:5;line(ctx,x+(R-L)*Math.cos(t),y-(R-L)*Math.sin(t),x+R*Math.cos(t),y-R*Math.sin(t),"#6596a0",a%30===0?1.5:1)}
    label(ctx,"180",x-R-28,y);label(ctx,"180",x+R+28,y);label(ctx,"90",x,y-R-17);
    const drawAxis=(a,color,dash,width)=>{let t=rad(a),rr=R-15;line(ctx,x-rr*Math.cos(t),y+rr*Math.sin(t),x+rr*Math.cos(t),y-rr*Math.sin(t),color,width,dash)};
    if(target.cylinder!==0)drawAxis(target.axis,amber,[9,6],5);
    if(lens.cylinder!==0)drawAxis(actual,purple,[],3.5);
    // Independent fitting mark rotates with the physical lens from six o'clock.
    const ma=rad(-90+r),mx=x+(R-11)*Math.cos(ma),my=y-(R-11)*Math.sin(ma);
    line(ctx,x+(R-25)*Math.cos(ma),y-(R-25)*Math.sin(ma),mx,my,teal,6);
    if(r!==0){ctx.beginPath();ctx.strokeStyle=teal;ctx.lineWidth=2.2;ctx.arc(x,y,R+8,Math.PI/2,Math.PI/2-rad(r),r>0);ctx.stroke()}
    label(ctx,"6 o’clock reference",x,367,"#5e626a",13);
    line(ctx,x,y+R+4,x,y+R+13,"#76737b",1.5);
    c.setAttribute("aria-label","Examiner view: target axis "+(target.cylinder===0?"not applicable":axisLabel(target.axis))+", lens axis "+(lens.cylinder===0?"not applicable":axisLabel(actual))+", "+rotationText(r));
  }
  function chart(target,lens,r){
    const c=$("rotation-chart"), ctx=c.getContext("2d");
    ctx.clearRect(0,0,c.width,c.height);
    const pts=Array.from({length:181},(_,i)=>({r:i-90,y:Math.abs(T.calculate(target,lens,i-90).residual.cylinder)}));
    const top=Math.max(1,Math.ceil(Math.max(...pts.map(p=>p.y)))), X=a=>54+(a+90)*522/180, Y=v=>225-v*195/top;
    for(let i=0;i<=4;i++){const v=top*i/4;line(ctx,54,Y(v),576,Y(v),"#ddd5e0");label(ctx,fixed(v,2),45,Y(v),"#555",12,"right")}
    for(let a of [-90,-60,-30,0,30,60,90]){line(ctx,X(a),225,X(a),230,"#888");label(ctx,a+"°",X(a),244,"#555",12)}
    line(ctx,54,30,54,225,"#888");line(ctx,54,225,576,225,"#888");
    label(ctx,"Residual cylinder (D)",54,14,"#555",13,"left");
    label(ctx,"Rotation (°) · clockwise − / anticlockwise +",315,265,"#555",12);
    ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(X(p.r),Y(p.y)):ctx.moveTo(X(p.r),Y(p.y)));ctx.strokeStyle=purple;ctx.lineWidth=3;ctx.stroke();
    const val=pts[r+90].y;line(ctx,X(r),225,X(r),Y(val),amber,1.5,[4,4]);circle(ctx,X(r),Y(val),5,amber,"#fff",1.5);
    c.setAttribute("aria-label","Residual cylinder by rotation, at "+r+" degrees residual is "+fixed(val)+" dioptres");
    $("chart-note").textContent="At "+rotationText(r)+": "+fixed(val)+" D residual cylinder. The curve holds the labelled trial lens power fixed.";
  }
  function update(){
    const r=+$("rotation").value;
    $("rotation-readout").textContent=rotationText(r);
    if(match.checked)targetIds.forEach((id,i)=>$(lensIds[i]).value=$(id).value);
    lensIds.forEach(id=>$(id).disabled=match.checked);
    const relevant=match.checked?targetIds:targetIds.concat(lensIds);
    const invalid=relevant.filter(id=>{
      const el=$(id),n=el.valueAsNumber;
      return !Number.isFinite(n)||n<+el.min||n>+el.max||((id==="ta"||id==="la")&&!Number.isInteger(n));
    });
    targetIds.concat(lensIds).forEach(id=>$(id).setAttribute("aria-invalid",invalid.includes(id)?"true":"false"));
    if(invalid.length){
      current=null;
      $("toric-error").textContent="Enter valid values (sphere −30 to +30 D, cylinder −10 to 0 D, axis 1–180° as a whole number).";
      ["residual","magnitude","actual","compensated"].forEach(id=>$(id).textContent="—");
      ["vectors","interpretation","chart-note"].forEach(id=>$(id).textContent="");
      ["eye-view","rotation-chart"].forEach(id=>{const c=$(id);c.getContext("2d").clearRect(0,0,c.width,c.height);c.setAttribute("aria-label","Enter valid powers to display the diagram.")});
      $("apply-comp").disabled=true;return;
    }
    $("toric-error").textContent="";
    const target=read(targetIds),lens=read(lensIds),result=T.calculate(target,lens,r);
    current={target,lens,r,result};
    const rr=result.residual;
    $("residual").textContent=signed(rr.sphere)+(rr.cylinder===0?"":" / "+signed(rr.cylinder)+" × "+axisLabel(rr.axis));
    $("magnitude").textContent=fixed(Math.abs(rr.cylinder))+" D";
    $("actual").textContent=lens.cylinder===0?"Not applicable":axisLabel(result.onEyeAxis);
    $("compensated").textContent=target.cylinder===0||lens.cylinder===0?"Not applicable":axisLabel(result.compensatedAxis);
    $("apply-comp").disabled=target.cylinder===0||lens.cylinder===0||lens.axis===result.compensatedAxis;
    $("interpretation").textContent=target.cylinder===0||lens.cylinder===0?"Axis compensation is meaningful only when both prescriptions contain a cylinder.":result.residual.cylinder===0?"No residual cylinder in this idealised model.":"If rotation stays the same, select an axis opposite to the rotation. Any sphere or cylinder power mismatch remains.";
    $("vectors").innerHTML=[["Ocular refraction",result.targetVector],["On-eye trial lens",result.lensVector],["Residual (difference)",result.difference]].map(([name,v])=>"<tr><th>"+name+"</th>"+["m","j0","j45"].map(k=>"<td>"+signed(v[k])+"</td>").join("")+"</tr>").join("");
    eye(target,lens,r,result.onEyeAxis);chart(target,lens,r);
  }
  targetIds.concat(lensIds,["rotation","match"]).forEach(id=>$(id).addEventListener("input",update));
  $("align").addEventListener("click",()=>{$("rotation").value=0;update()});
  $("cw").addEventListener("click",()=>{$("rotation").value=Math.max(-90,+$("rotation").value-5);update()});
  $("ccw").addEventListener("click",()=>{$("rotation").value=Math.min(90,+$("rotation").value+5);update()});
  $("reset-toric").addEventListener("click",()=>{["-3.00","-1.75","180"].forEach((v,i)=>$(targetIds[i]).value=v);match.checked=true;$("rotation").value=20;update()});
  $("apply-comp").addEventListener("click",()=>{if(!current)return;match.checked=false;$("la").value=current.result.compensatedAxis;update()});
  let q;
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  function newQuestion(){
    const previous=q; do{q={c:pick([-0.75,-1.25,-1.75,-2.25,-2.75]),a:pick([10,30,45,60,90,120,150,170,180]),r:pick([-30,-20,-15,-10,10,15,20,30])}}while(previous&&q.c===previous.c&&q.a===previous.a&&q.r===previous.r);
    $("question").textContent="A soft toric lens with cylinder power "+q.c.toFixed(2)+" × "+q.a+" rotates "+rotationText(q.r)+". What is the residual cylinder magnitude and what labelled axis compensates for the rotation?";
    $("answer-mag").value="";$("answer-axis").value="";$("practice-feedback").hidden=true;
  }
  $("next-question").addEventListener("click",newQuestion);
  $("practice-form").addEventListener("submit",e=>{
    e.preventDefault();const m=2*Math.abs(q.c)*Math.abs(Math.sin(rad(q.r))),a=T.axis(q.a-q.r);
    const mag=$("answer-mag").valueAsNumber,ax=$("answer-axis").valueAsNumber;
    const magCorrect=Math.abs(mag-m)<=.05,axCorrect=ax===a;
    const fb=$("practice-feedback");fb.hidden=false;fb.className="practice-feedback "+(magCorrect&&axCorrect?"correct":"incorrect");
    fb.textContent=(magCorrect&&axCorrect?"Correct! ":"Not quite. ")+(magCorrect?"Cylinder correct. ":"Cylinder: "+fixed(m)+" D. ")+(axCorrect?"Axis correct. ":"Axis: "+a+". ")+"Worked solution: 2 × "+Math.abs(q.c).toFixed(2)+" × sin("+Math.abs(q.r)+"°) = "+fixed(m)+" D; axis "+q.a+" − ("+q.r+"°) = "+a+" (wrap to 1–180°).";
  });
  update(); newQuestion();
})();
