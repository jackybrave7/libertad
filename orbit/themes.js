// Themes use only the theatre's own supplied audio files.
(()=>{
 const cards=[...document.querySelectorAll('.grid>article')]
 const tracks=shows.map(s=>{
  const track=new Audio(new URL('music/'+s[3]+'/theme.mp3',orbitBase).href)
  track.preload=['stone-heart','blanche','kometa'].includes(s[3])?'auto':'none';track.loop=!['blanche','kometa'].includes(s[3]);track.volume=0
  return track
 })
 const fades=new Map()
 let hovered=-1,focused=-1,active=-1,serial=0
 function fade(track,target){
  cancelAnimationFrame(fades.get(track))
  const from=track.volume,start=performance.now(),duration=target?220:650
  function tick(now){
   const f=Math.min(1,(now-start)/duration)
   track.volume=from+(target-from)*f
   if(f<1)fades.set(track,requestAnimationFrame(tick))
   else{
    fades.delete(track)
    if(!target){track.pause();track.currentTime=0}
   }
  }
  fades.set(track,requestAnimationFrame(tick))
 }
 function ambient(level){if(gain&&audio)gain.gain.setTargetAtTime(level,audio.currentTime,.3)}
 function update(){
  const next=on&&!document.hidden?(hovered>=0?hovered:focused):-1
  if(next===active)return
  const token=++serial
  active=next
  tracks.forEach((track,i)=>{if(i!==next)fade(track,0)})
  ambient(on?.027:0)
  if(next<0)return
  const track=tracks[next]
  cancelAnimationFrame(fades.get(track))
  track.play().then(()=>{
   if(serial!==token||!on){if(next!==active)fade(track,0);return}
   ambient(.006);fade(track,.6)
  }).catch(()=>{
   // Missing files remain silent until a theme is supplied.
   if(serial===token)ambient(on?.027:0)
  })
 }
 cards.forEach((card,i)=>{
  card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=i;update()}})
  card.addEventListener('pointerleave',()=>{hovered=-1;update()})
  card.addEventListener('focusin',()=>{focused=i;update()})
  card.addEventListener('focusout',e=>{if(!card.contains(e.relatedTarget)){focused=-1;update()}})
  card.querySelector('.slot').addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){focused=i;update()}})
 })
 document.addEventListener('site-sound',update)
 document.addEventListener('visibilitychange',update)
 document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('.grid>article')){focused=-1;update()}
 })
})()
