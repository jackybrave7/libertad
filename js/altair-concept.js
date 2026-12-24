(()=>{
 const $=s=>document.querySelector(s),range=$('#frequency'),canvas=$('#waves'),c=canvas.getContext('2d')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let value=15,done=false,frame=0,last=0,hold=0,visible=false,autoMatched=false
 function draw(t){
  frame=0
  if(!visible)return
  const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2)
  if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=w*d;canvas.height=h*d}
  c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
  const dt=Math.min(50,t-last||16);last=t
  const gap=Math.abs(value-63)
  for(const [offset,color] of [[0,'#a8b7ed'],[(value-63)*.025,'#e5bc7b']]){
   c.beginPath()
   for(let x=0;x<=w;x+=2){
    const u=x/w
    const y=h/2+Math.sin(u*Math.PI*5+offset+(reduce.matches?0:t*.0004))*h*.23*Math.sin(u*Math.PI)
    c.lineTo(x,y)
   }
   c.strokeStyle=color;c.lineWidth=1.5;c.stroke()
  }
  if(!done&&gap<3){
   hold+=dt
   if(hold>450||reduce.matches||autoMatched){
    done=true;$('#state').textContent='Контакт установлен'
    $('#message').textContent='Иногда достаточно настроиться друг на друга.'
    $('#hint').textContent='Связь установлена. Путешествие продолжается ниже.'
    $('.stars span').style.opacity=1
   }
  }else if(!done)hold=0
  if(!reduce.matches||gap<3&&!done)frame=requestAnimationFrame(draw)
 }
 function start(){if(!frame&&visible){last=0;frame=requestAnimationFrame(draw)}}
 range.addEventListener('input',()=>{
  value=Number(range.value)
  if(!done)$('#state').textContent=Math.abs(value-63)<12?'Сигнал рядом':'Поиск частоты'
  if(reduce.matches){cancelAnimationFrame(frame);frame=0;draw(performance.now())}else start()
 })
 $('#connect').onclick=()=>{range.value=63;value=63;autoMatched=true;start();if(reduce.matches)draw(performance.now())}
 $('#restart').onclick=()=>{done=false;hold=0;autoMatched=false;value=15;range.value=15;$('#state').textContent='Поиск частоты';$('#message').textContent='Два сигнала. Одна возможность услышать друг друга.';$('#hint').textContent='Приближайте линии друг к другу. Когда они совпадут, связь установится.';$('.stars span').style.opacity=.3;start();if(reduce.matches)draw(performance.now())}
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else{cancelAnimationFrame(frame);frame=0}},{threshold:.1}).observe(canvas)
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0}else start()})
 document.querySelectorAll('.point').forEach(button=>button.onclick=()=>{
  $('#posterNote').textContent=button.dataset.note
  document.querySelectorAll('.point').forEach(b=>b.setAttribute('aria-pressed',b===button))
 })
 const video=$('#worldVideo'),control=$('#videoControl')
 control.onclick=async()=>{
  if(!video.paused){video.pause();control.textContent='Оживить пейзаж ▷';control.setAttribute('aria-pressed','false');return}
  if(!video.querySelector('source').src){video.querySelector('source').src=video.querySelector('source').dataset.src;video.load()}
  try{await video.play();control.textContent='Остановить пейзаж Ⅱ';control.setAttribute('aria-pressed','true')}
  catch{control.textContent='Попробовать воспроизвести снова ▷'}
 }
 new IntersectionObserver(entries=>{if(!entries[0].isIntersecting){video.pause();control.textContent='Оживить пейзаж ▷';control.setAttribute('aria-pressed','false')}},{threshold:.05}).observe(video)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()})
})()
