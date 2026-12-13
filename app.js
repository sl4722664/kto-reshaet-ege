const app = document.querySelector('#app');
const letters = 'АБВГДЕ';
const names = {pres:'Президент РФ',gov:'Правительство РФ',duma:'Государственная Дума',sf:'Совет Федерации',ks:'Конституционный Суд РФ',vs:'Верховный Суд РФ'};
const highlights = /амнисти[а-яё]*|помиловани[а-яё]*|назначени[а-яё]*|утверждени[а-яё]*|разработ[а-яё]*|исполнени[а-яё]*|принима[а-яё]*|приняти[а-яё]*|конституци[а-яё]*|компетенци[а-яё]*|надзор[а-яё]*/gi;
const mark = text => text.replace(highlights,'<mark>$&</mark>');
const wishes = [
 'Желаем Вам уверенности! Обращайте внимание на действие в формулировке и переходите к следующему заданию.',
 'Пусть похожие формулировки становятся понятнее с каждой попыткой. Удачи в следующем задании!',
 'Желаем Вам внимательности и высокого балла на ЕГЭ. Продолжайте тренировку!',
 'Пусть практика помогает Вам спокойно и точно выбирать ответы на экзамене!'
];
function wish(index){return '<p class="wish">'+wishes[index % wishes.length]+'</p>';}
const finalWish = '<div class="paper final-wish"><h3>Тренировка завершена!</h3><p>Желаем Вам уверенности на экзамене и желаемого балла! Пусть знакомые формулировки помогают быстро узнавать полномочия, а внимательность сохраняется до последнего задания.</p></div>';
const institutions = [
 ['Президент РФ','Глава государства','Определяет направления внутренней и внешней политики, представляет страну, руководит внешней политикой. Назначает Председателя Правительства и федеральных министров по установленной процедуре, утверждает военную доктрину, назначает высшее командование. Решает вопросы гражданства, политического убежища и помилования. Издаёт указы и распоряжения.','80, 83, 86, 89, 90'],
 ['Правительство РФ','Исполнительная власть','Разрабатывает и представляет Думе бюджет, обеспечивает его исполнение и отчитывается о нём. Управляет федеральной собственностью. Обеспечивает проведение единой финансовой, кредитной и денежной политики и государственной политики в социальных сферах. Осуществляет меры по обеспечению обороны, государственной безопасности, законности и правопорядка. Издаёт постановления и распоряжения.','110, 114, 115'],
 ['Государственная Дума','Палата парламента','Принимает федеральные законы, объявляет амнистию. Утверждает кандидатуру Председателя Правительства по представлению Президента, решает вопрос о доверии Правительству. Назначает и освобождает Председателя ЦБ и Уполномоченного по правам человека. Утверждает кандидатуры заместителей Председателя Правительства и большинства федеральных министров.','103, 105'],
 ['Совет Федерации','Палата парламента','Назначает выборы Президента. Утверждает изменение границ между субъектами и указы Президента о военном и чрезвычайном положении. Решает вопрос об использовании Вооружённых Сил за пределами РФ. По представлению Президента назначает судей Конституционного и Верховного судов. Заслушивает ежегодные доклады Генерального прокурора.','102'],
 ['Конституционный Суд РФ','Конституционный контроль','Проверяет соответствие актов Конституции РФ, разрешает споры о компетенции между органами власти, даёт толкование Конституции РФ.','125'],
 ['Верховный Суд РФ','Высший судебный орган','Является высшим судебным органом по гражданским делам, экономическим спорам, уголовным, административным и иным делам в пределах его компетенции. Осуществляет судебный надзор и даёт разъяснения по вопросам судебной практики.','126']
];
const distinctions = [
 ['Амнистия и помилование','Амнистия','Государственная Дума','Помилование','Президент РФ','Амнистия касается определённой категории лиц, помилование применяется индивидуально.'],
 ['Бюджет','Разрабатывает и исполняет','Правительство РФ','Закон о бюджете принимает','Государственная Дума','Правительство представляет бюджет в Думу. Совет Федерации обязательно рассматривает принятый закон о федеральном бюджете.'],
 ['Председатель Правительства','Утверждает кандидатуру','Государственная Дума','Назначает на должность','Президент РФ','Кандидатуру в Думу представляет Президент. Внимательно различайте утверждение кандидатуры и назначение.'],
 ['Выборы','Назначает выборы Президента','Совет Федерации','Назначает выборы Думы','Президент РФ','Назначение выборов и избрание на должность являются разными действиями. Президента избирают граждане.'],
 ['Оборона','Утверждает военную доктрину','Президент РФ','Осуществляет меры по обеспечению обороны','Правительство РФ','Вопрос о возможности использования Вооружённых Сил за пределами РФ решает Совет Федерации.'],
 ['Суды','Назначает судей КС и ВС','Совет Федерации','Представляет их кандидатуры','Президент РФ','Споры о компетенции решает Конституционный Суд, разъяснения судебной практики даёт Верховный Суд.']
];
const associations = [
 {
  key:'duma',person:'Бузова',institution:'Государственная Дума',asset:'buzova',
  story:'Думать и считать.',
  links:[
   ['Считает','Принимает закон о бюджете, назначает Председателя Центрального банка.'],
   ['Обдумывает','Принимает федеральные законы.'],
   ['Прощает многих','Объявляет амнистию.']
  ]
 },
 {
  key:'sf',person:'Халк',institution:'Совет Федерации',asset:'hulk',
  story:'Сила, границы, утверждение решений и судьи.',
  links:[
   ['Сила','Решает вопрос об использовании Вооружённых Сил за пределами РФ.'],
   ['Границы','Утверждает изменение границ между субъектами.'],
   ['Утверждение','Утверждает указы о военном и чрезвычайном положении.'],
   ['Судьи','Назначает судей Верховного и Конституционного судов РФ по представлению Президента.']
  ]
 },
 {
  key:'pres',person:'Путин',institution:'Президент',asset:'putin',
  story:'Определяет курс и формирует команду.',
  links:[
   ['Курс','Определяет основные направления внутренней и внешней политики.'],
   ['Команда','Назначает Председателя Правительства и министров по установленной Конституцией процедуре.'],
   ['Личное решение','Осуществляет помилование.']
  ]
 },
 {
  key:'gov',person:'Мишустин и мишки',institution:'Правительство и министры',asset:'mishustin',
  story:'Расходы, хозяйство, работа команды.',
  links:[
   ['Расходы','Разрабатывает и исполняет федеральный бюджет.'],
   ['Хозяйство','Управляет федеральной собственностью.'],
   ['Команда','Министры входят в состав Правительства и работают по своим направлениям.']
  ]
 }
];
function associationImages(item){
 const photo='<img class="portrait" src="'+item.asset+'.webp" alt="'+(item.key==='gov'?'Мишустин':item.person)+'" loading="lazy">';
 const people=item.key==='gov' ? '<span class="team-person">'+photo+'</span><span class="minister-bears bear-avatar bear-left" role="img" aria-label="Мишка-министр"></span><span class="minister-bears bear-avatar bear-right" role="img" aria-label="Мишка-министр"></span>' : photo;
 return '<div class="association-visual '+(item.key==='gov'?'with-bears':'')+'">'+people+'</div>';
}
function associationCard(item){
 return '<article class="association memory-card" id="memory-'+item.key+'"><header class="memory-head">'+associationImages(item)+'<div><p class="memory-institution">'+item.institution+'</p><h3>'+item.person+'</h3><p class="memory-story">'+item.story+'</p></div></header><dl>'+item.links.map(([image,power])=>'<div><dt>'+image+'</dt><dd>'+mark(power)+'</dd></div>').join('')+'</dl></article>';
}
const associationHints={warm:new Map(),exam:new Map()};
const associationCadence={warm:{answered:0,interval:5},exam:{answered:0,interval:5}};
try{
 const stored=JSON.parse(localStorage.getItem('ege-organs-association-cadence-v1')||'{}');
 for(const mode of ['warm','exam']){
  const value=stored?.[mode];
  if(value&&Number.isInteger(value.answered)&&[5,6].includes(value.interval)){
   associationCadence[mode]={answered:Math.max(0,Math.min(value.answered,6)),interval:value.interval};
  }
 }
}catch{}
function takeAssociation(mode,targets){
 const cadence=associationCadence[mode];
 cadence.answered=Math.min(cadence.answered+1,6);
 const key=targets.find(target=>associations.some(item=>item.key===target));
 const show=cadence.answered>=cadence.interval&&Boolean(key);
 if(show){
  cadence.answered=0;
  cadence.interval=cadence.interval===5?6:5;
 }
 try{localStorage.setItem('ege-organs-association-cadence-v1',JSON.stringify(associationCadence));}catch{}
 return show ? key : '';
}
const associationCues={
 duma:[
  [/амнисти/i,'Прощает многих. Амнистия относится к Государственной Думе.'],
  [/бюджет|Центрального банка/i,'Считает деньги. Вспоминаем Думу, закон о бюджете и Председателя Центрального банка.'],
  [/доверии|кандидатур/i,'Решает, кому доверять. Дума рассматривает вопрос о доверии Правительству и утверждает кандидатуру его Председателя.'],
  [/закон/i,'«Думать» помогает вспомнить Думу и принятие федеральных законов.']
 ],
 sf:[
  [/судей (Верховного|Конституционного)/i,'Судьи высших судов. Совет Федерации назначает их по представлению Президента.'],
  [/границ/i,'Границы. Совет Федерации утверждает их изменение между субъектами РФ.'],
  [/выбор/i,'Даёт старт выборам Президента. Это полномочие Совета Федерации.'],
  [/военного|чрезвычайного/i,'Утверждает готовый указ. Вспоминаем Совет Федерации и указы о военном и чрезвычайном положении.'],
  [/использования Вооруж/i,'Сила за пределами страны. Совет Федерации решает вопрос об использовании Вооружённых Сил за пределами РФ.']
 ],
 pres:[
  [/помилован/i,'Личное решение об одном человеке. Помилование относится к Президенту.'],
  [/министр/i,'Формирует команду. Президент назначает министров по установленной Конституцией процедуре.'],
  [/гражданств|убежищ/i,'Решает вопросы гражданства и политического убежища. Вспоминаем Президента.'],
  [/доктрин|командован/i,'Определяет курс и назначает командование. Это полномочия Президента.'],
  [/выбор.*Дум/i,'Назначает выборы Думы. Вспоминаем Президента.']
 ],
 gov:[
  [/бюджет/i,'Планирует расходы и выполняет план. Правительство разрабатывает и исполняет бюджет.'],
  [/собственност/i,'Следит за хозяйством. Управление федеральной собственностью относится к Правительству.']
 ]
};
function associationHint(hint){
 if(!hint)return '';
 const item=associations.find(item=>item.key===hint.key);
 const cue=associationCues[item.key].find(([pattern])=>pattern.test(hint.power));
 const text=cue ? cue[1] : item.story;
 return '<aside class="association-hint">'+associationImages(item)+'<div><p class="memory-institution">'+(hint.label?hint.label+' · ':'')+item.institution+'</p><h3>'+item.person+'</h3><p>'+text+'</p><a href="#memory-'+item.key+'">Вспомнить полномочия</a></div></aside>';
}
function theory(){
 app.innerHTML=`<section class="hero"><div class="herocopy"><p class="subject">ЕГЭ · Обществознание</p><h1>Кто решает?</h1><p>Полномочия высших органов власти. Разберитесь в формулировках, пройдите разминку и закрепите материал в заданиях.</p><div class="start-actions"><a class="btn start-warm" href="#warm">Начать разминку</a><a class="btn start-exam" href="#exam">Начать задания</a></div></div><aside class="hero-guide"><div><span>Обратите внимание на глаголы</span><h2>Утверждает.<br>Назначает.<br>Обеспечивает.</h2><p>Один вопрос может объединять несколько органов власти. Ответ зависит от конкретного действия.</p></div></aside></section>

 <section class="block"><div class="intro"><h2>Кто за что отвечает</h2></div><div class="pairgrid">${institutions.map(([name,role,note,ref],i)=>`<article class="paper org-card org-${i}"><span class="sticker">${role}</span><h3>${name}</h3><p>${mark(note)}</p><p class="muted">${ref.includes(',') ? 'Статьи' : 'Статья'} ${ref} Конституции РФ</p></article>`).join('')}</div></section>
 <section class="block"><div class="intro"><h2>Легко перепутать</h2></div><div class="pairgrid">${distinctions.map(([topic,a,x,b,y,note])=>`<article class="paper"><h3>${topic}</h3><div class="vs"><p><strong>${x}</strong>${mark(a)}</p><p><strong>${y}</strong>${mark(b)}</p></div><p class="muted">${note}</p></article>`).join('')}</div></section>
 <section class="paper block"><h3>Федеральное Собрание</h3><p>Парламент РФ состоит из Государственной Думы и Совета Федерации. Если в ответах названы палаты, выбирайте конкретную палату. Если дано Федеральное Собрание в целом, учитывайте полномочия входящих в него палат.</p></section>
 <section class="paper block"><h3>Министры и Правительство</h3><p>Министры входят в состав Правительства. Кандидатуры большинства федеральных министров утверждает Дума, назначает министров Президент. Руководителей органов, ведающих обороной, безопасностью, внутренними делами, юстицией, иностранными делами и рядом других вопросов, Президент назначает после консультаций с Советом Федерации.</p></section>

 <section class="block" id="associations"><div class="intro"><h2>Ассоциации для запоминания</h2></div><div class="association-grid memory-grid">${associations.map(associationCard).join('')}</div></section>
 <div class="start-actions start-bottom"><a class="btn start-warm" href="#warm">Начать разминку</a><a class="btn start-exam" href="#exam">Начать задания</a></div>`;
}
const warmPatterns = [/объявление амнистии/,/осуществление помилования/,/разработка федерального бюджета/,/управление федеральной собственностью/,/назначение выборов Президента РФ/,/утверждение изменения границ между субъектами РФ/,/решение вопроса о доверии/,/утверждение кандидатуры/,/назначение на должность федеральных министров/,/Председателя Центрального/,/Уполномоченного по правам/,/утверждение военной доктрины/,/назначение высшего командования/,/возможности использования Вооруж/,/гражданства РФ/,/предоставления политического убежища/,/рассмотрение дел о соответствии/,/споров о компетенции/,/толкование Основного/,/разъяснения по вопросам судебной/,/надзор за деятельностью судов/,/издаёт указы/,/мер по обеспечению обороны/,/поддержке добровольческой/];
const warmCards=warmPatterns.map(pattern=>{
 for(const q of BANK){
  const i=q.items.findIndex(s=>pattern.test(s));
  if(i>=0)return [q.items[i],q.targets[i],q.notes[i][1],'Статья '+q.articles[i]];
 }
 throw new Error('Не найдена карточка '+pattern);
});
let drill={index:0,correct:0,picked:'',misses:[],deck:warmCards};
function warm(moveFocus=false){
 const {index,correct,picked,misses,deck}=drill;
 const card=deck[index];
 app.innerHTML=`<section class="game"><header class="quiz-head"><div><h2 tabindex="-1">Разминка</h2><p class="muted">Выберите орган, который осуществляет полномочие.</p></div></header>${card?`<p class="muted">Карточка ${index+1} из ${deck.length} · Верно ${correct}</p><progress class="progress" value="${index+Number(Boolean(picked))}" max="${deck.length}" aria-label="Прогресс разминки"></progress><article class="paper"><p class="question">${mark(card[0])}</p><div class="choices">${Object.entries(names).map(([key,name])=>`<button class="btn secondary" data-pick="${key}" ${picked?'disabled':''}>${name}</button>`).join('')}</div>${picked?`<div class="feedback ${picked===card[1]?'':'bad'}" tabindex="-1"><b>${picked===card[1]?'Верно.':'Правильный ответ.'} ${names[card[1]]}.</b> ${card[2]} <small>${card[3]} Конституции РФ.</small></div>${associationHint(associationHints.warm.get(card))}${wish(index)}<button class="btn next" data-act="next-warm">${index+1===deck.length?'Показать результат':'Следующая карточка'}</button>`:''}</article>`:`<article class="paper"><p class="question">Разминка пройдена. ${correct} из ${deck.length}</p>${wish(0)}<div class="actions"><a class="btn" href="#exam">К заданиям ЕГЭ</a>${misses.length?'<button class="btn secondary" data-act="redo-warm">Повторить ошибки</button>':''}<button class="btn secondary" data-act="reset-warm">Пройти всю разминку ещё раз</button></div></article>`}<div class="actions finish-actions">${finishButton('warm')}</div></section>`;
 if(moveFocus)app.querySelector(picked?'.feedback':'h2').focus({preventScroll:true});
}

let completed={};
try { completed=JSON.parse(localStorage.getItem('ege-organs-v1')||'{}')||{}; } catch {}
let selected=0;
const drafts={};
function exam(moveFocus=false){
 const task=BANK[selected], done=completed[task.n], draft=drafts[task.n]||[];
 const count=BANK.filter(x=>completed[x.n]).length;
 const exact=BANK.filter(x=>completed[x.n]===x.answer).length;
 app.innerHTML=`<section class="game"><header class="quiz-head"><div><h2 tabindex="-1">Задания ЕГЭ</h2><p class="muted">Пройдено ${count} из ${BANK.length} · Без ошибок ${exact}</p></div></header>
 <progress class="progress" value="${count}" max="${BANK.length}" aria-label="Прогресс заданий"></progress>
 <details class="paper" ${moveFocus?'':'open'}><summary>Выбрать задание</summary><div class="selector">${BANK.map((x,i)=>`<button ${i===selected?'aria-current="true"':''} class="${completed[x.n]?'done':''}" data-task="${i}" aria-label="Задание ${x.n}${completed[x.n]?', пройдено':''}">${x.n}</button>`).join('')}</div></details>
 
 <article class="paper"><span class="sticker">Задание №${task.n}</span><p class="question" tabindex="-1">Установите соответствие</p><p class="muted">Для каждого пункта выберите номер по списку. В разных заданиях порядок вариантов может меняться.</p>
 <div class="legend">${task.opts.map((s,i)=>`<p><b>${i+1}</b> · ${s}</p>`).join('')}</div>
 <form id="match">${task.items.map((s,i)=>`<div class="row"><p id="item${i}"><strong>${letters[i]})</strong> ${done?mark(s):s}</p><div class="numbers" role="group" aria-labelledby="item${i}">${task.opts.map((_,optionIndex)=>optionIndex+1).map(n=>`<label><input type="radio" name="p${i}" value="${n}" ${String(n)===(done?.[i]||draft[i])?'checked':''} ${done?'disabled':''}><span>${n}</span></label>`).join('')}</div>
 ${done?`<div class="review ${done[i]===task.answer[i]?'':'wrong'}"><b>${done[i]===task.answer[i]?'Верно':'Ошибка'}. Ответ ${task.answer[i]}, ст. ${task.articles[i]}.</b> ${task.notes[i][1]}</div>`:''}</div>`).join('')}
 ${done?`<div class="feedback ${done===task.answer?'':'bad'}" tabindex="-1"><b>${done===task.answer?'Код верный.':'Сверьте код ответа.'} ${task.answer}</b> · Верно ${[...done].filter((v,i)=>v===task.answer[i]).length} из ${task.items.length}</div>${associationHint(associationHints.exam.get(task.n))}${wish(selected)}`:''}
 <div class="actions">${done?'<button type="button" class="btn secondary" data-act="retry">Решить ещё раз</button>':'<button class="btn" type="submit">Проверить</button>'}${selected>0?'<button type="button" class="btn secondary" data-act="prev-exam">Назад</button>':''}${selected<BANK.length-1?`<button type="button" class="btn ${done?'':'secondary'}" data-act="next-exam">Следующее задание</button>`:''}${finishButton('exam')}</div>
 <p class="muted" role="status" id="status"></p></form></article>${count===BANK.length?`<div class="paper"><b>Все задания пройдены.</b> Полностью верно ${exact} из ${BANK.length}.</div>${finalWish}`:''}</section>`;
 if(moveFocus) app.querySelector('.question').focus({preventScroll:true});
}
let unfinishedAtFinish=false;
function finishButton(mode){
 return '<button type="button" class="btn secondary finish-button" data-act="finish-'+mode+'">Завершить</button>';
}
function resultStats(mode){
 if(mode==='warm'){
  const total=Math.min(drill.deck.length,drill.index+Number(Boolean(drill.picked)));
  return {total,correct:drill.correct,available:drill.deck.length};
 }
 const tasks=BANK.filter(task=>typeof completed[task.n]==='string'&&completed[task.n].length===task.items.length);
 const correct=tasks.filter(task=>completed[task.n]===task.answer).length;
 const positions=tasks.reduce((total,task)=>total+task.items.length,0);
 const rightPositions=tasks.reduce((total,task)=>total+[...completed[task.n]].filter((answer,i)=>answer===task.answer[i]).length,0);
 return {total:tasks.length,correct,available:BANK.length,positions,rightPositions};
}
function resultsScreen(mode){
 const stats=resultStats(mode);
 const warmMode=mode==='warm';
 const accuracy=stats.total?Math.round(stats.correct/stats.total*100):0;
 const label=warmMode?'карточек решено верно':'заданий полностью верно';
 const countLabel=warmMode?'Карточек пройдено':'Заданий выполнено';
 app.innerHTML='<section class="game result-screen"><div class="intro"><h2 tabindex="-1">Ваш результат</h2><p class="muted">'+(warmMode?'Разминка':'Задания ЕГЭ')+'</p></div><article class="paper result-card"><p class="result-number">'+stats.correct+' <span>из '+stats.total+'</span></p><p class="result-label">'+label+'</p><div class="result-metrics"><p><span>'+countLabel+'</span><strong>'+stats.total+' из '+stats.available+'</strong></p><p><span>Точность</span><strong>'+accuracy+'%</strong></p>'+(warmMode?'':'<p><span>Верных соответствий</span><strong>'+stats.rightPositions+' из '+stats.positions+'</strong></p>')+'</div>'+(stats.total?'':'<p class="muted">Пока нет завершённых ответов. Можно вернуться к тренировке и решить первые задания.</p>')+(!warmMode&&unfinishedAtFinish?'<p class="muted">Незавершённое задание в результат не включено. Можно вернуться и закончить его.</p>':'')+'<p class="wish">Пусть каждая тренировка приближает Вас к желаемому баллу. Желаем Вам уверенности на ЕГЭ!</p><div class="actions"><a class="btn" href="#'+mode+'">'+(warmMode?'Продолжить разминку':'Продолжить задания')+'</a><a class="btn secondary" href="#theory">К теории</a></div></article></section>';
 app.querySelector('h2').focus({preventScroll:true});
}
function finishExam(form){
 unfinishedAtFinish=false;
 const task=BANK[selected];
 if(form&&!completed[task.n]){
  const values=new FormData(form);
  const filled=task.items.filter((_,i)=>values.get('p'+i)).length;
  if(filled===task.items.length)recordTask(form);
  else unfinishedAtFinish=filled>0;
 }
 location.hash='#result-exam';
}

function route(){
 const hash=location.hash;
 const page=['#warm','#result-warm'].includes(hash)?'warm':['#exam','#result-exam'].includes(hash)?'exam':'theory';
 document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+page));
 if(hash==='#result-warm'||hash==='#result-exam'){
  resultsScreen(page);
  window.scrollTo(0,0);
  return;
 }
 ({theory,warm,exam})[page]();
 if(hash.startsWith('#memory-')) requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView());
 else window.scrollTo(0,0);
}
function recordTask(form){
 const task=BANK[selected], values=new FormData(form);
 const code=task.items.map((_,i)=>values.get('p'+i)||'').join('');
 if(code.length!==task.items.length){
  document.querySelector('#status').textContent='Выберите вариант для каждого пункта.';
  const i=task.items.findIndex((_,index)=>!values.get('p'+index));
  form.querySelector('input[name="p'+i+'"]').focus();
  return false;
 }
 const wrongTargets=task.targets.filter((_,i)=>code[i]!==task.answer[i]);
 associationHints.exam.delete(task.n);
 const key=takeAssociation('exam',wrongTargets);
 if(key){
  const itemIndex=task.targets.findIndex((target,i)=>target===key&&code[i]!==task.answer[i]);
  associationHints.exam.set(task.n,{key,power:task.items[itemIndex],label:'Пункт '+letters[itemIndex]});
 }
 completed[task.n]=code;
 delete drafts[task.n];
 save();
 return true;
}
function save(){try{localStorage.setItem('ege-organs-v1',JSON.stringify(completed));}catch{}}
app.addEventListener('change',event=>{
 const input=event.target;
 if(input.form?.id!=='match')return;
 const task=BANK[selected];
 (drafts[task.n]??=[])[Number(input.name.slice(1))]=input.value;
});
app.addEventListener('submit',event=>{
 if(event.target.id!=='match')return;
 event.preventDefault();
 if(!recordTask(event.target))return;
 exam();
 app.querySelector('.feedback').focus();
});
app.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button)return;
 if(button.dataset.pick){
  drill.picked=button.dataset.pick;
  const card=drill.deck[drill.index];
  associationHints.warm.delete(card);
  const correct=drill.picked===card[1];
  if(correct)drill.correct++;
  else drill.misses.push(card);
  const key=takeAssociation('warm',correct?[]:[card[1]]);
  if(key)associationHints.warm.set(card,{key,power:card[0]});
  warm(true);
  return;
 }
 if(button.dataset.task!==undefined){selected=Number(button.dataset.task);exam(true);return;}
 switch(button.dataset.act){
  case 'finish-warm': location.hash='#result-warm';break;
  case 'finish-exam': finishExam(button.form);break;
  case 'next-warm': drill.index++;drill.picked=0;warm(true);break;
  case 'redo-warm': drill={index:0,correct:0,picked:0,misses:[],deck:drill.misses};warm(true);break;
  case 'reset-warm': drill={index:0,correct:0,picked:0,misses:[],deck:warmCards};warm(true);break;
  case 'next-exam': selected++;exam(true);break;
  case 'prev-exam': selected--;exam(true);break;
  case 'retry': delete completed[BANK[selected].n];save();exam(true);break;
 }
});
window.addEventListener('hashchange',route);
route();
