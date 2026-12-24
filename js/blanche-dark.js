(()=>{
 const lens=document.querySelector('.lightField')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const touchDevice=matchMedia('(hover: none), (pointer: coarse)')
 let x=innerWidth*.62,y=innerHeight*.48,targetX=x,targetY=y,frame=0,last=0
 let touching=false,resumeAt=0,phase=0,visible=true
 function size(){
  const radius=Math.sqrt(innerWidth*innerHeight/(3*Math.PI))
  lens.style.setProperty('--diameter',radius*2+'px')
 }
 function automatic(){return touchDevice.matches&&!reduce.matches&&!touching&&performance.now()>resumeAt}
 function position(){lens.style.left=x+'px';lens.style.top=y+'px'}
 function tick(t){
  frame=0
  if(!visible)return
  const dt=Math.min(50,t-last||16);last=t
  const auto=automatic()
  if(auto){
   phase+=dt*.00012
   targetX=innerWidth*(.5+.25*Math.sin(phase))
   targetY=innerHeight*(.5+.23*Math.cos(phase*.79))
   lens.classList.add('visible')
  }
  const factor=reduce.matches?1:1-Math.exp(-dt/(auto?600:65))
  x+=(targetX-x)*factor;y+=(targetY-y)*factor
  position()
  if(touchDevice.matches&&!reduce.matches||Math.abs(x-targetX)+Math.abs(y-targetY)>.15)frame=requestAnimationFrame(tick)
 }
 function start(){if(!frame&&visible){last=0;frame=requestAnimationFrame(tick)}}
 function move(e){
  targetX=e.clientX;targetY=e.clientY
  if(!lens.classList.contains('visible')){x=targetX;y=targetY;position()}
  lens.classList.add('visible');start()
 }
 addEventListener('pointerdown',e=>{touching=e.pointerType!=='mouse';move(e)},{passive:true})
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||touching)move(e)},{passive:true})
 function release(e){
  if(e.pointerType==='mouse')return
  touching=false;resumeAt=performance.now()+1400
  if(reduce.matches)lens.classList.remove('visible')
  start()
 }
 addEventListener('pointerup',release,{passive:true})
 addEventListener('pointercancel',release,{passive:true})
 document.documentElement.addEventListener('pointerleave',()=>{if(!touchDevice.matches)lens.classList.remove('visible')})
 function suspend(){visible=false;lens.classList.remove('visible');cancelAnimationFrame(frame);frame=0}
 function resume(){visible=!document.hidden;start()}
 document.addEventListener('visibilitychange',()=>document.hidden?suspend():resume())
 addEventListener('blur',suspend);addEventListener('focus',resume)
 addEventListener('resize',size)
 reduce.addEventListener('change',()=>{if(reduce.matches&&!touching)lens.classList.remove('visible');start()})
 touchDevice.addEventListener('change',start)
 size();position();if(touchDevice.matches&&!reduce.matches)lens.classList.add("visible");start()
})()
