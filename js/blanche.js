const cast=[
 ['Бланш','Елена Бакал','elena_bakal'],
 ['Стелла','Марина Кононова','marina-konovalova'],
 ['Стэнли','Александр Алабин','aleksander-alabin'],
 ['Митч','Михаил Никитин','mihail-nikitin'],
 ['Юнис','Юлия Масохина','yulia-masohina'],
 ['Негритянка · Надзирательница','Варвара Гусак','varvara-gusak'],
 ['Врач','Олег Фёдоров','oleg-fedorov'],
 ['Мексиканка','Дарья Гуринова','darya-gurinova']
]
document.querySelector('#castGrid').innerHTML=cast.map(([role,name,file])=>
 '<div class="cast">'+(file?'<img loading="lazy" src="images/actors/'+file+'.jpg" alt="'+name+'">':'<div class="noPhoto" aria-hidden="true">ОФ</div>')+
 '<div class="role">'+role+'</div><h3>'+name+'</h3></div>').join('')+
 '<div class="unassigned"><small>Молодой человек</small><p>Исполнитель будет объявлен</p></div>'
const theme=document.querySelector('#theme'),sound=document.querySelector('#sound')
sound.onclick=async()=>{
 if(!theme.paused){theme.pause();sound.setAttribute('aria-pressed','false');sound.innerHTML='Слушать тему ▷';return}
 try{theme.volume=.5;await theme.play();sound.setAttribute('aria-pressed','true');sound.innerHTML='Выключить тему Ⅱ'}
 catch{sound.textContent='Не удалось включить звук. Попробуйте ещё раз.'}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){theme.pause();sound.setAttribute('aria-pressed','false');sound.innerHTML='Слушать тему ▷'}})
