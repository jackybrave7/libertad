const bio=$('#bio')
bio.onclick=e=>{if(e.target===bio)bio.close()}
for(const group of [actors]){
 for(const [name,file,heart,comet] of group){
  const button=document.createElement('button')
  const src=new URL('images/actors/'+file+'.jpg',siteBase).href
  button.innerHTML='<div class="portraitWater"><img loading="lazy" src="'+src+'" alt=""></div><span>'+name.replace(' ','<br>')+'</span>'
  button.setAttribute('aria-haspopup','dialog')
  button.onclick=()=>{
   $('#bio div').innerHTML='<img src="'+src+'" alt=""><small>'+ (group===actors?'Актёрский состав':'В разные годы')+'</small><h3 id="actorName">'+name+'</h3>'+
   (heart?'<a href="'+siteBase.href+'stone-heart.html">Каменное сердце ↗<span>'+heart+'</span></a>':'')+
   (comet?'<a href="'+siteBase.href+'kometa.html">Комета ↗<span>'+comet+'</span></a>':'')
   bio.showModal()
  }
  $(group===actors?'#now':'#past').append(button)
 }
}

function attachPortraitWater(water){
 const source=water.querySelector('img')
 const color=source.cloneNode()
 color.alt='';color.removeAttribute('loading')
 color.className='waterColor'
 color.setAttribute('aria-hidden','true')
 water.append(color)
 let reveal,reset,last=0,inside=false
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 function wave(e,initial=false){
  const now=performance.now()
  if(!initial&&now-last<420)return
  last=now
  const rect=water.getBoundingClientRect()
  const x=e?.clientX===undefined?rect.width/2:e.clientX-rect.left
  const y=e?.clientY===undefined?rect.height/2:e.clientY-rect.top
  const radius=Math.hypot(rect.width,rect.height)
  if(initial){
   clearTimeout(reset);reveal?.cancel()
   color.style.opacity='1'
   color.style.clipPath='none'
   if(!reduce.matches){
    reveal=color.animate([
     {clipPath:'circle(0px at '+x+'px '+y+'px)'},
     {clipPath:'circle('+radius+'px at '+x+'px '+y+'px)'}
    ],{duration:1100,easing:'cubic-bezier(.16,.65,.3,1)'})
   }
  }
  if(reduce.matches)return
  for(let n=0;n<2;n++){
   const ring=document.createElement('i');ring.className='waterRing'
   ring.style.left=x+'px';ring.style.top=y+'px'
   water.append(ring)
   ring.animate([
    {width:'0px',height:'0px',opacity:.65},
    {width:radius*2+'px',height:radius*2+'px',opacity:0}
   ],{duration:1400,delay:n*190,easing:'ease-out'}).onfinish=()=>ring.remove()
  }
 }
 function enter(e){inside=true;wave(e,true)}
 function leave(){
  inside=false;reveal?.cancel()
  color.style.opacity='0'
  water.querySelectorAll('.waterRing').forEach(r=>r.remove())
 }
 water.addEventListener('pointerenter',enter)
 water.addEventListener('pointermove',e=>{if(inside)wave(e)})
 water.addEventListener('pointerleave',leave)
 water.addEventListener('pointercancel',leave)
 water.addEventListener('pointerdown',e=>{if(!inside)enter(e)})
 const owner=water.closest('button')||water.parentElement
 owner.addEventListener('focusin',()=>enter())
 owner.addEventListener('focusout',leave)
}
document.querySelectorAll('.team>div>img').forEach(img=>{
 const wrap=document.createElement('div')
 wrap.className='portraitWater'
 img.replaceWith(wrap);wrap.append(img)
})
document.querySelectorAll('.portraitWater').forEach(attachPortraitWater)

const projects=[
 ['chinese-folk','Китайская народная сказка','kitayskaya-skazka',7,'Какую из древних историй Китая перенести на сцену? Сказку для постановки ещё выбираем.'],
 ['rur','Россумские универсальные роботы','rur',5,'Хотим заново поставить пьесу Карела Чапека. Что останется человеку, если всю работу возьмут на себя искусственные люди?'],
 ['kingdom-gates','У врат царства','u-vrat-carstva',7,'Чем готов пожертвовать философ ради своих идей? Первая пьеса Кнута Гамсуна об Иваре Карено.'],
 ['caligula','Калигула','kaligula',11,'Император требует луну и решает проверить, где кончается его свобода. Философская драма Альбера Камю.'],
 ['earthly-love','Любовь земная','lubov-zemnaya',4,'На Марсе люди живут и работают. Чтобы ненадолго включить чувства, приходится возвращаться на Землю. Фантастическая драма Арсения Сааведры.'],
 ['alyi-bereg','Алый берег','alyi-bereg',3,'Германия, 1940 год. История сопротивления, которую Тами Айрис пишет по этюдам актёрской лаборатории.']
]
const endpoint='https://script.google.com/macros/s/AKfycbzYS5YAbFZF8X_Yz0QMkwp5SD18HXGgpdYg-8J17MlTzyUmpvyYDdWkkik4XWo0aVYK/exec'
const demo=!['libertad-theater.ru','www.libertad-theater.ru'].includes(location.hostname)
let selected=3,busy=false,loading=!demo,loaded=demo
const voted=new Set(),vote=$('#vote'),feedback=$('#feedback')
if(!demo)projects.forEach(p=>p[3]=null)
const options=projects.map((p,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<span>'+p[1]+'</span><strong></strong>'
 b.onclick=()=>choose(i)
 $('.choices').append(b)
 return b
})
function choose(i){
 selected=i
 const [id,title,file,count,description]=projects[i]
 $('.planet img').src=new URL('images/plans/'+file+'.jpg',siteBase).href
 $('.focusPlan h3').textContent=title
 $('.focusPlan p').textContent=description
 const max=Math.max(1,...projects.map(p=>p[3]??0))
 options.forEach((b,j)=>{
  const count=projects[j][3]
  b.setAttribute('aria-pressed',j===i)
  b.disabled=busy
  b.style.setProperty('--share',(count??0)/max*100+'%')
  b.lastChild.textContent=count===null?'—':count
  b.setAttribute('aria-label',projects[j][1]+(count===null?'. Результаты загружаются':'. Голосов — '+count))
 })
 vote.disabled=busy||loading||!loaded||voted.has(id)
 vote.textContent=loading?'Загружаем результаты…':busy?'Отправляем…':voted.has(id)?'Голос учтён ✓':'Голосовать за проект'
 feedback.textContent=demo?'Демо · Голос останется только на этой странице.':''
 if(!demo&&!loading&&!loaded)showLoadError()
}
function showLoadError(){
 feedback.textContent='Не удалось загрузить результаты Google Sheets. '
 const retry=document.createElement('button')
 retry.textContent='Повторить';retry.style.textDecoration='underline'
 retry.onclick=loadVotes
 feedback.append(retry)
}
async function requestVotes(url,timeout){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout)
 try{
  const response=await fetch(url,{signal:controller.signal,cache:'no-store'})
  if(!response.ok)throw Error('HTTP '+response.status)
  const data=await response.json()
  if(!data||typeof data!=='object'||data.error||data.status==='error')throw Error('Invalid voting response')
  return data
 }finally{clearTimeout(timer)}
}
async function loadVotes(){
 if(busy)return
 loading=true;choose(selected)
 try{
  const data=await requestVotes(endpoint+'?action=getVotes',15000)
  if(!data.votes||typeof data.votes!=='object'||Array.isArray(data.votes))throw Error('Missing votes')
  const counts=projects.map(p=>{
   const count=Number(data.votes[p[0]]??0)
   if(!Number.isSafeInteger(count)||count<0)throw Error('Invalid count')
   return count
  })
  projects.forEach((p,i)=>p[3]=counts[i])
  loaded=true
 }catch{loaded=false;projects.forEach(p=>p[3]=null)}
 loading=false;choose(selected)
}
choose(selected)
if(!demo)loadVotes()
vote.onclick=async()=>{
 const plan=projects[selected],id=plan[0]
 if(busy||loading||!loaded||voted.has(id))return
 if(demo){
  if(voted.size)projects.find(p=>voted.has(p[0]))[3]--
  voted.clear();plan[3]++;voted.add(id);choose(selected);return
 }
 busy=true;choose(selected)
 try{
  const key='libertad_plan_vote_id'
  let clientId=localStorage.getItem(key)
  if(!clientId){clientId=crypto.randomUUID();localStorage.setItem(key,clientId)}
  const params=new URLSearchParams({action:'vote',planId:id,title:id==='caligula'?'Каллигула':plan[1],clientId})
  const data=await requestVotes(endpoint+'?'+params,20000)
  if(data.count===null||data.count===undefined||data.count==='')throw Error('Missing confirmation')
  const count=Number(data.count)
  if(!Number.isSafeInteger(count)||count<0)throw Error('Invalid confirmation')
  plan[3]=count;voted.add(id);busy=false;choose(selected)
 }catch{
  busy=false;choose(selected)
  feedback.textContent='Не удалось подтвердить голос. Проверьте соединение и попробуйте ещё раз.'
 }
}

// Silver particles originate at the contact point, including touch.
const logo=$('header a'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
let lastDust=0
function dust(e){
 if(reduced.matches||!logo.animate)return
 if(e.type==='pointermove'&&performance.now()-lastDust<32)return
 lastDust=performance.now()
 const box=logo.getBoundingClientRect()
 for(let n=0;n<(e.type==='pointermove'?4:25);n++){
  const spark=document.createElement('i'),a=Math.random()*Math.PI*2,r=14+Math.random()*79
  spark.className='dust'
  spark.style.left=e.clientX-box.left+'px'
  spark.style.top=e.clientY-box.top+'px'
  const size=Math.random()*2+.7
  spark.style.width=spark.style.height=size+'px'
  logo.append(spark)
  spark.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'translate('+Math.cos(a)*r+'px,'+(Math.sin(a)*r-22)+'px) scale(.18)'}],{duration:500+Math.random()*800,easing:'ease-out'}).onfinish=()=>spark.remove()
 }
}
for(const type of ['pointerenter','pointermove','pointerdown'])logo.addEventListener(type,dust)
$('#contactForm').onsubmit=e=>{
 e.preventDefault()
 const form=new FormData(e.target)
 const subject='LIBERTAD · '+form.get('subject')
 const body='Имя: '+form.get('sender')+'\nEmail: '+form.get('email')+'\n\n'+form.get('message')
 location.href='mailto:yes@libertad-theater.ru?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
 $('#mailStatus').textContent='Письмо подготовлено. Если почтовая программа не открылась, напишите на yes@libertad-theater.ru.'
}
