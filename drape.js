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
    const narrow=typeof matchMedia==='function'?matchMedia('(max-width: 600px)'):null;
    let W,H,main,inset,detail;
    // Expand the junction itself at eight times the overview scale.
    // The narrow fixed crop includes the lens at the limbus throughout approach and flexure.
    const roi={left:5.35,right:7.08,top:-.2,bottom:4.1};
    const magnification=8;
    function layout(){
      const mobile=narrow&&narrow.matches;
      W=canvas.width=mobile?480:800;
      main=mobile?{cx:240,apex:685,scale:16,bottom:790}:{cx:218,apex:341,scale:20,bottom:451};
      const scale=main.scale*magnification;
      const w=(roi.right-roi.left)*scale+24,h=(roi.bottom-roi.top)*scale+54;
      inset=mobile?{x:(W-w)/2,y:12,w,h,scale}:{x:W-w-12,y:12,w,h,scale};
      H=canvas.height=mobile?800:Math.ceil(inset.y+h+12);
      const ix=inset.x+inset.w/2-(roi.left+roi.right)/2*scale;
      detail={cx:ix,apex:inset.y+32-roi.top*scale,scale};
    }
    // Both views use the same physical coordinates and lens profile.
    layout();
    const X=(view,x)=>view.cx+x*view.scale,Y=(view,z)=>view.apex+z*view.scale;
    function trace(view,fn,lo,hi,move=true){
      for(let i=0;i<=150;i++){const x=lo+(hi-lo)*i/150;(i===0&&move?ctx.moveTo:ctx.lineTo).call(ctx,X(view,x),Y(view,fn(x)));}
    }
    function band(view,front,back,left,right,fill,stroke,width){
      ctx.beginPath();trace(view,front,left,right);trace(view,back,right,left,false);ctx.closePath();ctx.fillStyle=fill;ctx.fill();
      if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}
    }
    function anatomy(view,p,lo,hi,bottom){
      ctx.fillStyle='#d9edf4';ctx.beginPath();trace(view,ocular,lo,hi);ctx.lineTo(X(view,hi),bottom);ctx.lineTo(X(view,lo),bottom);ctx.closePath();ctx.fill();
      band(view,ocular,x=>ocular(x)+.24,lo,hi,'#f8fafb','#7e919a',1.6);
      band(view,ocular,x=>ocular(x)+.24,Math.max(lo,-eye.d/2),Math.min(hi,eye.d/2),'#d7eaf0','#607d8b',1.3);
      for(const x of [-eye.d/2,eye.d/2]){
        if(x<lo||x>hi)continue;
        ctx.beginPath();ctx.arc(X(view,x),Y(view,ocular(x)),3.2,0,Math.PI*2);ctx.fillStyle='#627986';ctx.fill();
      }
      const rear=x=>profile(x,p);
      const front=x=>rear(x)-(.04+.18*Math.pow(Math.max(0,1-(x/(lens.d/2))**2),.45));
      band(view,front,rear,Math.max(lo,-lens.d/2),Math.min(hi,lens.d/2),'rgba(51,178,206,.42)','#087c9c',2.2);
    }
    function draw(p){
      ctx.clearRect(0,0,W,H);
      anatomy(main,p,-8.7,8.7,main.bottom);
      ctx.font='600 15px sans-serif';ctx.textAlign='center';ctx.fillStyle='#394054';ctx.fillText('Full view',main.cx,main.apex-55);
      const left=X(main,roi.left),right=X(main,roi.right),top=Y(main,roi.top),bottom=Y(main,roi.bottom);
      // Fixed region and matching detail window: no changing zoom or independent animation.
      ctx.save();
      ctx.strokeStyle='#69418b';ctx.lineWidth=1.6;ctx.setLineDash([5,4]);
      ctx.strokeRect(left,top,right-left,bottom-top);
      ctx.beginPath();
      if(narrow&&narrow.matches){ctx.moveTo(right,top);ctx.lineTo(inset.x+inset.w-20,inset.y+inset.h);}
      else {ctx.moveTo(right,top);ctx.lineTo(inset.x,inset.y+32);ctx.moveTo(right,bottom);ctx.lineTo(inset.x,inset.y+32+(roi.bottom-roi.top)*inset.scale);}
      ctx.stroke();ctx.restore();
      ctx.fillStyle='#ffffff';ctx.fillRect(inset.x,inset.y,inset.w,inset.h);
      ctx.strokeStyle='#69418b';ctx.lineWidth=1.6;ctx.strokeRect(inset.x+.8,inset.y+.8,inset.w-1.6,inset.h-1.6);
      ctx.font='600 15px sans-serif';ctx.fillStyle='#394054';ctx.textAlign='center';
      ctx.fillText('Corneoscleral junction · ×'+String(magnification),inset.x+inset.w/2,inset.y+20);
      const dw=(roi.right-roi.left)*detail.scale,dh=(roi.bottom-roi.top)*detail.scale;
      const dx=X(detail,roi.left),dy=Y(detail,roi.top);
      ctx.save();ctx.beginPath();ctx.rect(dx,dy,dw,dh);ctx.clip();
      anatomy(detail,p,roi.left,roi.right,dy+dh);ctx.restore();
      ctx.strokeStyle='#c4d0d6';ctx.lineWidth=1;ctx.strokeRect(dx,dy,dw,dh);
      ctx.font='12px sans-serif';ctx.fillStyle='#394054';
      ctx.fillText('Cornea',inset.x+55,inset.y+inset.h-5);
      ctx.fillText('Sclera',inset.x+inset.w-55,inset.y+inset.h-5);
    }
    let p=0, frame=0,last=0,running=false;
    function render(){draw(p);slider.value=Math.round(100*p);const s=stage(p);if(label.textContent!==s){label.textContent=s;canvas.setAttribute('aria-label','Side view of eye and soft contact lens with synchronised 8× magnified corneoscleral junction: '+s);}}
    function stop(){running=false;cancelAnimationFrame(frame);play.textContent=p>=1?'Replay animation':p>0?'Resume animation':'Play animation';}
    function tick(now){if(!running)return;if(!last)last=now;p=clamp(p+(now-last)/3800);last=now;render();if(p>=1)stop();else frame=requestAnimationFrame(tick);}
    play.addEventListener('click',()=>{if(running){stop();return;}if(p>=1)p=0;running=true;last=0;play.textContent='Pause animation';render();frame=requestAnimationFrame(tick);});
    slider.addEventListener('input',()=>{p=Number(slider.value)/100;stop();render();});
    if(narrow&&narrow.addEventListener)narrow.addEventListener('change',()=>{layout();render();});
    render();
  }
  return {profile,stage,ocular,free,mount};
});
