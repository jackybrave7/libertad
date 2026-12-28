(()=>{
const dictionary={
'Загружаем результаты…':'Ŝargante la rezultojn…','Отправляем…':'Sendante…','Повторить':'Reprovi','Не удалось загрузить результаты Google Sheets.':'Ne eblis ŝargi la rezultojn el Google Sheets.','Не удалось подтвердить голос. Проверьте соединение и попробуйте ещё раз.':'Ne eblis konfirmi la voĉon. Kontrolu la konekton kaj reprovu.',
'Афиша':'Afiŝo','Театр':'Teatro','Пробы':'Aŭd.','Выбор':'Voĉoj','Связь':'Kont.','Поддержать':'Subteni',
'Спектакли':'Spektakloj','О театре':'Pri la teatro','Актёры':'Aktoroj','Кастинг':'Aŭdicioj','Голосование':'Voĉdono','Контакты':'Kontaktoj',
'Театр живого эксперимента':'Teatro de viva eksperimentado','Вращайте кубы в любую сторону':'Turnu la kubojn en ajna direkto',
'Каменное сердце':'Ŝtona koro','Комета':'Kometo','Бланш':'Blanĉo','Человек с Альтаира':'La homo de Altairo','Русалочка':'La marvirineto',
'Лист ожидания':'Atendolisto','Смотреть видео':'Spekti filmeton','Премьера · май 2027':'Premiero · majo 2027','В производстве':'En preparo',
'10+ · Семейный просмотр':'10+ · Por la tuta familio','Сказочная драма с живыми проекциями':'Fabeldramo kun vivaj projekcioj','16+ · Для ценителей абсурда':'16+ · Por ŝatantoj de absurdo','Драмеди о конце света':'Tragikomedio pri la mondofino','Для любителей психологической драмы':'Por ŝatantoj de psikologia dramo','Новый взгляд на пьесу Уильямса':'Nova rigardo al la dramo de Williams','6+ · Для мечтателей':'6+ · Por revemuloj','Фантастическое путешествие между мирами':'Fantasta vojaĝo inter mondoj','Для любителей иммерсивного театра':'Por ŝatantoj de merga teatro','С закрытыми глазами, под живую музыку':'Kun fermitaj okuloj kaj viva muziko',
'Поддержать ↗':'Subteni ↗','Звук выкл':'Sono malŝaltita','Звук вкл':'Sono ŝaltita',
'Москва · Независимый театр':'Moskvo · Sendependa teatro',
'Что происходит с актёром, когда декорация начинает отвечать ему?':'Kio okazas al aktoro, kiam la scenaro komencas respondi al li?',
'В театре-лаборатории LIBERTAD мы начинаем с работы над ролью. Как меняется дыхание героя, когда он решается на сделку? Что выдаёт его раньше слов?':'En la teatro-laboratorio LIBERTAD ni komencas per laboro pri la rolo. Kiel ŝanĝiĝas la spirado de la rolulo, kiam li decidas fari interkonsenton? Kio malkaŝas lin antaŭ la vortoj?',
'На репетициях мы ищем для этих перемен сценическую форму. В «Каменном сердце» проекции оживают в такт игре актёров. В «Русалочке» мы пробуем рассказать историю моря через звук, прикосновение и ветер.':'Dum provludoj ni serĉas scenejan formon por tiuj ŝanĝoj. En «Ŝtona koro» projekcioj viviĝas laŭ la aktora ludo. En «La marvirineto» ni provas rakonti la historion de la maro per sono, tuŝo kaj vento.',
'Выбрать будущую постановку ↗':'Elekti estontan spektaklon ↗',
'Евгений Алферов ↗':'Jevgenij Alferov ↗','Евгений Алферов':'Jevgenij Alferov','Тами Айрис':'Tami Ajris','Сергей Чугунов':'Sergej Ĉugunov',
'Художественный руководитель':'Arta direktoro','Главный драматург':'Ĉefa dramverkisto','Звукорежиссёр, композитор':'Sonreĝisoro, komponisto',
'Режиссёр и педагог. Исследует, как соединить актёрское проживание роли с технологиями сцены.':'Reĝisoro kaj pedagogo. Li esploras, kiel kunigi la internan travivadon de rolo kun scenejaj teknologioj.',
'Пишет пьесы и создаёт музыкальное оформление спектаклей.':'Verkas teatraĵojn kaj kreas la muzikan aranĝon de spektakloj.',
'Экспериментирует с аналоговым звуком, транзисторными магнитофонами и ламповыми предусилителями.':'Eksperimentas kun analoga sono, transistoraj magnetofonoj kaj tubaj antaŭamplifiloj.',
'Актёры, которые работали с нами ↗':'Aktoroj, kiuj kunlaboris kun ni ↗','Сегодня на сцене':'Nun sur la scenejo','Актёрский состав':'Aktoraro',
'Юлия':'Julija','Масохина':'Masoĥina','Александр':'Aleksandr','Алабин':'Alabin','Михаил':'Miĥail','Никитин':'Nikitin','Елена':'Jelena','Бакал':'Bakal','Варвара':'Varvara','Гусак':'Gusak','Марина':'Marina','Кононова':'Kononova','Дарья':'Darja','Гуринова':'Gurinova',
'Юлия Масохина':'Julija Masoĥina','Александр Алабин':'Aleksandr Alabin','Михаил Никитин':'Miĥail Nikitin','Елена Бакал':'Jelena Bakal','Варвара Гусак':'Varvara Gusak','Марина Кононова':'Marina Kononova','Дарья Гуринова':'Darja Gurinova',
'Барбара Мунк':'Barbara Munk','Теодор Вайс':'Teodor Vajs','Изекиль':'Izekiel','Илма':'Ilma','Агнет, Тени':'Agnet, Ombroj','Густав':'Gustav',
'Женщина с биноклем, Диктор':'Virino kun binoklo, Anoncisto','Попутчик 2, Толя':'Kunvojaĝanto 2, Tolja','Попутчик 1, Мужчина 1, Бомж':'Kunvojaĝanto 1, Viro 1, Senhejmulo','Официант, Мужчина 2, Нина':'Kelnero, Viro 2, Nina','Девушка мотоциклиста':'La koramikino de la motorciklisto',
'Голосование зрителей':'Voĉdono de la publiko','Что поставим дальше?':'Kion ni surscenigu poste?','Выберите историю, которую хотите увидеть на сцене.':'Elektu la historion, kiun vi volas vidi sur la scenejo.',
'Китайская народная сказка':'Ĉina popolfabelo','Россумские универсальные роботы':'La universalaj robotoj de Rossum','У врат царства':'Ĉe la pordegoj de la regno','Калигула':'Kaligulo','Любовь земная':'Tera amo','Алый берег':'La skarlata bordo',
'Какую из древних историй Китая перенести на сцену? Сказку для постановки ещё выбираем.':'Kiun el la antikvaj ĉinaj rakontoj ni portu sur la scenejon? Ni ankoraŭ elektas la fabelon.',
'Хотим заново поставить пьесу Карела Чапека. Что останется человеку, если всю работу возьмут на себя искусственные люди?':'Ni volas denove surscenigi la teatraĵon de Karel Čapek. Kio restos al la homo, se artefaritaj homoj transprenos ĉiun laboron?',
'Чем готов пожертвовать философ ради своих идей? Первая пьеса Кнута Гамсуна об Иваре Карено.':'Kion filozofo pretas oferi por siaj ideoj? La unua teatraĵo de Knut Hamsun pri Ivar Kareno.',
'Император требует луну и решает проверить, где кончается его свобода. Философская драма Альбера Камю.':'La imperiestro postulas la lunon kaj provas la limojn de sia libereco. Filozofia dramo de Albert Camus.',
'На Марсе люди живут и работают. Чтобы ненадолго включить чувства, приходится возвращаться на Землю. Фантастическая драма Арсения Сааведры.':'Sur Marso homoj vivas kaj laboras. Por mallonge reaktivigi siajn sentojn, ili devas reveni al la Tero. Fantasta dramo de Arsenij Saavedra.',
'Германия, 1940 год. История сопротивления, которую Тами Айрис пишет по этюдам актёрской лаборатории.':'Germanio, 1940. Historio pri rezisto, kiun Tami Ajris verkas surbaze de etudoj de la aktora laboratorio.',
'Голосовать':'Voĉdoni','Голосовать за проект':'Voĉdoni por la projekto','Голос учтён ✓':'Voĉo registrita ✓','Демо · Голос останется только на этой странице.':'Demonstro · La voĉo restos nur sur ĉi tiu paĝo.',
'Присоединиться к театру':'Aliĝi al la teatro','Хотите выйти на сцену LIBERTAD?':'Ĉu vi volas sursceniĝi ĉe LIBERTAD?','Расскажите о себе в анкете для актёров.':'Rakontu pri vi en la aktora aliĝilo.','Заполнить анкету ↗':'Plenigi la aliĝilon ↗',
'Партнёры театра':'Partneroj de la teatro','Библиотека №90 им. Неверова':'Biblioteko n-ro 90, nomita laŭ Neverov','Партнёр-площадка':'Partnero pri sceneja spaco','Школа визуальных искусств Bratec Lis School':'Lernejo de vidaj artoj Bratec Lis School','Информационный партнёр':'Informa partnero','Киношкола Свободное кино':'Kinolernejo Svobodnoje kino','Школа актёрской индивидуальности':'Lernejo de aktora individueco','Методологический партнёр':'Metodologia partnero','Стать партнёром театра':'Fariĝi partnero de la teatro',
'Где проходят спектакли':'Kie okazas la spektakloj','Москва, Выхино':'Moskvo, Viĥino','Улица Молдагуловой, 3Б':'Strato Moldagulova, 3B','Перед поездкой проверьте площадку и время в билете на выбранный спектакль.':'Antaŭ la vojaĝo kontrolu la lokon kaj horon sur via bileto.','Построить маршрут ↗':'Plani la vojon ↗','Связаться напрямую':'Kontakti rekte','Telegram руководителя ↗':'Telegram de la direktoro ↗','Следить за театром':'Sekvi la teatron','Telegram театра ↗':'Telegram de la teatro ↗','ВКонтакте ↗':'VKontakte ↗',
'Напишите нам':'Skribu al ni','Вопросы о спектаклях, сотрудничестве и аккредитации.':'Demandoj pri spektakloj, kunlaboro kaj akredito.','Ваше имя':'Via nomo','Ваш email':'Via retpoŝto','Тема':'Temo','Вопрос о спектакле':'Demando pri spektaklo','Сотрудничество':'Kunlaboro','Аккредитация':'Akredito','Другое':'Alia','Сообщение':'Mesaĝo','Кнопка откроет вашу почтовую программу с готовым письмом. Отправьте его оттуда на yes@libertad-theater.ru.':'La butono malfermos vian retpoŝtan programon kun preta letero. Sendu ĝin de tie al yes@libertad-theater.ru.','Подготовить письмо ↗':'Prepari leteron ↗','Партнёрам':'Por partneroj','Конфиденциальность':'Privateco'
}
let language=new URLSearchParams(location.search).get('lang')||'ru'
if(!['ru','eo'].includes(language))language='ru'
const original=new WeakMap(),originalAttributes=new WeakMap()
const observer=new MutationObserver(render)
function translate(value){
 const key=value.trim()
 if(dictionary[key])return value.replace(key,dictionary[key])
 const base=key.replace(/ [↗↑]$/,'')
 if(dictionary[base])return value.replace(base,dictionary[base])
 return value
}
function render(){
 observer.disconnect()
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
 let node
 while(node=walker.nextNode()){
  if(node.parentElement.closest('script,style,.languagePicker'))continue
  const old=original.get(node)
  const ru=old&&node.nodeValue===old.rendered?old.ru:node.nodeValue
  const rendered=language==='eo'?translate(ru):ru
  original.set(node,{ru,rendered})
  if(node.nodeValue!==rendered)node.nodeValue=rendered
 }
 document.querySelectorAll('[aria-label],[alt],[title]').forEach(element=>{
  const saved=originalAttributes.get(element)||{}
  for(const name of ['aria-label','alt','title']){
   if(!element.hasAttribute(name))continue
   const current=element.getAttribute(name),old=saved[name]
   const ru=old&&current===old.rendered?old.ru:current
   let rendered=ru
   if(language==='eo'){
    rendered=translate(ru)
    rendered=rendered.replace('Закрыть','Fermi').replace('LIBERTAD — театр-лаборатория','LIBERTAD — teatro-laboratorio').replace('Выбрать','Elekti').replace('Вращайте стрелками или перетаскиванием','Turnu per la sagoklavoj aŭ trenante').replace('Голосов —','Voĉoj —')
    for(const name of ['Каменное сердце','Комета','Бланш','Человек с Альтаира','Русалочка'])rendered=rendered.replace(name,dictionary[name])
   }
   saved[name]={ru,rendered}
   if(current!==rendered)element.setAttribute(name,rendered)
  }
  originalAttributes.set(element,saved)
 })
 document.documentElement.lang=language
 document.title=language==='eo'?'LIBERTAD — Teatro de viva eksperimentado':'LIBERTAD — театр живого эксперимента'
 document.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.language===language))
 observer.observe(document.body,{subtree:true,childList:true,characterData:true})
}
document.querySelectorAll('[data-language]').forEach(button=>button.onclick=()=>{
 language=button.dataset.language
 const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(null,'',url)
 render()
})
document.querySelector('#contactForm').addEventListener('submit',event=>{
 event.preventDefault();event.stopImmediatePropagation()
 const form=new FormData(event.target),eo=language==='eo'
 const body=(eo?'Nomo: ':'Имя: ')+form.get('sender')+'\nEmail: '+form.get('email')+'\n\n'+form.get('message')
 location.href='mailto:yes@libertad-theater.ru?subject='+encodeURIComponent('LIBERTAD · '+form.get('subject'))+'&body='+encodeURIComponent(body)
 document.querySelector('#mailStatus').textContent=eo?'La letero estas preta. Sendu ĝin per via retpoŝta programo.':'Письмо подготовлено. Отправьте его из почтовой программы.'
},true)
render()
})()
