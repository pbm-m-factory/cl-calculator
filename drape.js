/* Original schematic for teaching; not a biomechanical or lens-fitting prediction. */
(function(root,factory){
  if(typeof module==='object'&&module.exports)module.exports=factory(require('./sag-calculations.js'));
  else factory(root.Sag).mount(document);
})(typeof globalThis!=='undefined'?globalThis:this,function(Sag){
  'use strict';
  const eye={r:7.8,d:11.8,e:0.5}, lens={r:8.6,d:14,e:0.4};
  const ocular=x=>Sag.ocularSag(eye.r,eye.e,eye.d,Math.abs(x));
  const free=x=>Sag.conicSag(lens.r,lens.e,Math.abs(x));
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
  // Approach without intersection, then smoothly morph the unloaded surface
  // to a schematic conforming surface. Positive gap is anterior to the eye.
  const extra=Math.max(0,...Array.from({length:141},(_,i)=>free(i/20)-ocular(i/20)));
  function profile(x,p){
    const approach=ease(p/0.36), flex=ease((p-0.36)/0.64);
    const clearance=(1-flex)*(extra+2.1*(1-approach))+.065;
    return free(x)*(1-flex)+ocular(x)*flex-clearance;
  }
  function stage(p){return p<=0?'Before application · undeformed lens':p<0.36?'Lens approaching the eye':p<1?'Lens flexing over the cornea':'Lens draped over the ocular surface';}
  function mount(doc){
    const canvas=doc.getElementById('drape-plot');if(!canvas)return;
    const ctx=canvas.getContext('2d'), play=doc.getElementById('drape-play'), slider=doc.getElementById('drape-progress'), label=doc.getElementById('drape-stage');
    const W=canvas.width,H=canvas.height,scale=43,apex=139;
    const X=x=>W/2+x*scale,Y=z=>apex+z*scale;
    const trace=(fn,lo,hi,move=true)=>{for(let i=0;i<=150;i++){let x=lo+(hi-lo)*i/150;(i===0&&move?ctx.moveTo:ctx.lineTo).call(ctx,X(x),Y(fn(x)));}};
    function band(front,back,left,right,fill,stroke,width){
      ctx.beginPath();trace(front,left,right);trace(back,right,left,false);ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}
    }
    function draw(p){
      ctx.clearRect(0,0,W,H);
      // Simplified anterior section: continuous surface from cornea to scleral tangent.
      ctx.fillStyle='#d9edf4';ctx.beginPath();trace(ocular,-8.7,8.7);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
      band(ocular,x=>ocular(x)+.24,-8.7,8.7,'#f8fafb','#7e919a',1.6);
      band(ocular,x=>ocular(x)+.24,-eye.d/2,eye.d/2,'#d7eaf0','#607d8b',1.3);
      // Limbus marks outside the cornea, not a discontinuity in the surface.
      for(const x of [-eye.d/2,eye.d/2]){ctx.beginPath();ctx.arc(X(x),Y(ocular(x)),3.2,0,Math.PI*2);ctx.fillStyle='#627986';ctx.fill();}
      const rear=x=>profile(x,p);
      // Taper the schematic lens at either edge.
      const front=x=>rear(x)-(.04+.18*Math.pow(Math.max(0,1-(x/(lens.d/2))**2),.45));
      band(front,rear,-lens.d/2,lens.d/2,'rgba(51,178,206,.42)','#087c9c',2.2);
    }
    let p=0, frame=0,last=0,running=false;
    function render(){draw(p);slider.value=Math.round(100*p);const s=stage(p);if(label.textContent!==s){label.textContent=s;canvas.setAttribute('aria-label','Side view of eye and soft contact lens: '+s);}}
    function stop(){running=false;cancelAnimationFrame(frame);play.textContent=p>=1?'Replay animation':p>0?'Resume animation':'Play animation';}
    function tick(now){if(!running)return;if(!last)last=now;p=clamp(p+(now-last)/3800);last=now;render();if(p>=1)stop();else frame=requestAnimationFrame(tick);}
    play.addEventListener('click',()=>{if(running){stop();return;}if(p>=1)p=0;running=true;last=0;play.textContent='Pause animation';render();frame=requestAnimationFrame(tick);});
    slider.addEventListener('input',()=>{p=Number(slider.value)/100;stop();render();});
    render();
  }
  return {profile,stage,ocular,free,mount};
});
