const $=s=>document.querySelector(s)
const orbitBase=new URL('.',document.currentScript.src)
const siteBase=new URL('../',orbitBase)
const shows=[
 [
  "Каменное сердце",
  "Лист ожидания",
  "stone-heart.html",
  "stone-heart"
 ],
 [
  "Комета",
  "Смотреть видео",
  "kometa.html#showing",
  "kometa"
 ],
 [
  "Бланш",
  "Премьера · май 2027",
  "blanche.html",
  "blanche"
 ],
 [
  "Человек с Альтаира",
  "В производстве",
  "chelovek-s-altaira.html",
  "chelovek-s-altaira"
 ],
 [
  "Русалочка",
  "В производстве",
  "rusalochka.html",
  "rusalochka"
 ]
]
const descriptions=[
 [
  "10+ · Семейный просмотр",
  "Сказочная драма с живыми проекциями"
 ],
 [
  "16+ · Для ценителей абсурда",
  "Драмеди о конце света"
 ],
 [
  "Для любителей психологической драмы",
  "Новый взгляд на пьесу Уильямса"
 ],
 [
  "6+ · Для мечтателей",
  "Фантастическое путешествие между мирами"
 ],
 [
  "Для любителей иммерсивного театра",
  "С закрытыми глазами, под живую музыку"
 ]
]
const angles=['rotateY(0deg)','rotateY(90deg)','rotateY(180deg)','rotateY(-90deg)','rotateX(90deg)','rotateX(-90deg)']
shows.forEach(([name,status,url,folder],i)=>{
 const card=document.createElement('article')
 card.innerHTML='<button class="slot" aria-label="'+name+'. Вращайте стрелками или перетаскиванием"><div class="view"><div class="cube"></div></div></button><a href="'+new URL(url,siteBase).href+'">'+name+'</a><p class=brief>'+descriptions[i].join('<br>')+'</p><small>'+status+'</small>'
 $('.grid').append(card)
 const button=card.firstChild,cube=button.querySelector('.cube')
 Array.from({length:6},(_,j)=>j).forEach(j=>{
  const face=document.createElement('div')
  face.className='face'
  const src=new URL('photos/'+folder+'/'+(j+1)+'.jpg',orbitBase).href+'?v=20261225-rehearsal1'
  const photo=document.createElement('div')
  photo.className='photo'
  face.append(photo)
  face.axes=new DOMMatrix(angles[j])
  photo.style.backgroundImage='url('+src+')'
  face.style.setProperty('--r',angles[j])

  photo.innerHTML='<span></span>'
  cube.append(face)
 })
 let base=new DOMMatrix(),start,frame
 const matrix=(x,y)=>new DOMMatrix().rotateAxisAngle(1,0,0,x).rotateAxisAngle(0,1,0,y).multiply(base)
 function paint(m){
  cube.style.transform=m.toString()
  const z=[m.m33,m.m13,-m.m33,-m.m13,-m.m23,m.m23]
  Array.from(cube.children).forEach((face,j)=>{
   face.style.setProperty('--shade',Math.max(0,.24*(1-z[j])))
   // Resolve world down in the face's local axes. On the horizontal
   // faces, the edge nearest the audience is the bottom of the photo.
   const a=m.multiply(face.axes)
   const top=Math.abs(a.m32)>.999999 || (a.m32<-.9 && a.m33<0)
   const r=top?Math.atan2(-a.m13,a.m23):Math.atan2(-a.m12,a.m22)
   const scale=Math.abs(Math.sin(r))+Math.abs(Math.cos(r))
   face.firstChild.style.transform='rotate('+r+'rad) scale('+scale+')'
  })
 }
 paint(base)
 function move(dx,dy){
  return Math.abs(dx)>Math.abs(dy)?[0,dx]:[-dy,0]
 }
 function finish(x,y,fromX=0,fromY=0){
  cancelAnimationFrame(frame)
  const end=matrix(x,y),duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:430,t=performance.now()
  function tick(now){
   const f=duration?1-(1-Math.min(1,(now-t)/duration))**3:1
   if(f>=1){base=end;paint(base);return}
   paint(matrix(fromX+(x-fromX)*f,fromY+(y-fromY)*f))
   frame=requestAnimationFrame(tick)
  }
  tick(t)
 }
 button.onpointerdown=e=>{
  if(start||e.button!==0)return
  cancelAnimationFrame(frame)
  start=[e.clientX,e.clientY,e.pointerId]
  button.setPointerCapture(e.pointerId)
 }
 function delta(e){return move(e.clientX-start[0],e.clientY-start[1]).map(v=>Math.max(-160,Math.min(160,v*145/button.clientWidth)))}
 button.onpointermove=e=>{if(start?.[2]===e.pointerId)paint(matrix(...delta(e)))}
 button.onpointerup=e=>{
  if(start?.[2]!==e.pointerId)return
  const [x,y]=delta(e);start=null
  const snap=a=>Math.sign(a)*90*Math.max(1,Math.round(Math.abs(a)/90))
  if(Math.abs(x+y)<5)finish(0,-90,x,y)
  else finish(snap(x),snap(y),x,y)
 }
 button.onpointercancel=()=>{start=null;paint(base)}
 button.onclick=e=>{if(e.detail===0)finish(0,-90)}
 button.onkeydown=e=>{
  const dir={ArrowUp:[90,0],ArrowDown:[-90,0],ArrowLeft:[0,-90],ArrowRight:[0,90]}[e.key]
  if(dir){e.preventDefault();finish(...dir)}
 }

})
$('dialog').onclick=e=>{if(e.target===$('dialog'))e.target.close()}
const team=[
 ['Евгений Алферов','Художественный руководитель','evgeny-alferov','Режиссёр и педагог. Исследует, как соединить актёрское проживание роли с технологиями сцены.'],
 ['Тами Айрис','Главный драматург','tami-iris','Пишет пьесы и создаёт музыкальное оформление спектаклей.'],
 ['Сергей Чугунов','Звукорежиссёр, композитор','sergey-chugunov','Экспериментирует с аналоговым звуком, транзисторными магнитофонами и ламповыми предусилителями.']]
$('.team').innerHTML=team.map(([name,job,pic,text],i)=>'<div><img loading="lazy" src="'+siteBase.href+'images/team/'+pic+'.jpg" alt=""><h3>'+(i?name:'<a href="https://evgeny-alferov.ru">'+name+' ↗</a>')+'</h3><small>'+job+'</small>'+text+'</div>').join('')
const actors=[
 ['Юлия Масохина','yulia-masohina','Барбара Мунк','Женщина с биноклем, Диктор'],
 ['Александр Алабин','aleksander-alabin','Теодор Вайс','Попутчик 2, Толя'],
 ['Михаил Никитин','mihail-nikitin','Изекиль','Густав'],
 ['Елена Бакал','elena_bakal','Илма','Попутчик 1, Мужчина 1, Бомж'],
 ['Варвара Гусак','varvara-gusak','Агнет, Тени','Елена'],
 ['Марина Кононова','marina-konovalova','','Официант, Мужчина 2, Нина'],
 ['Дарья Гуринова','darya-gurinova','','Девушка мотоциклиста']]
let audio,gain,on=false
$('.sound i').innerHTML=[6,14,9,21,13,7,15,5].map((v,i)=>'<b style="--h:'+v+'px;--d:-'+i*.21+'s"></b>').join('')
$('.sound').onclick=async function(){
if(!audio){
audio=new AudioContext();gain=audio.createGain();gain.gain.value=0;gain.connect(audio.destination)
for(let f of [110,110.19,164.81,220.3,329.63]){
let osc=audio.createOscillator();osc.frequency.value=f;osc.connect(gain);osc.start()
}}
await audio.resume();on=!on;gain.gain.setTargetAtTime(on?.027:0,audio.currentTime,.25)
document.dispatchEvent(new CustomEvent('site-sound',{detail:on}));
this.classList.toggle('on',on);this.setAttribute('aria-pressed',on);$('.sound span').textContent=on?'Звук вкл':'Звук выкл'
}
