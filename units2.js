/* Додаткові теми курсу: граматичні прогалини та фразові дієслова. Вставляються у COURSE.UNITS після відповідних наявних тем. */
(function(){
const C=(q,o,a,e,tr)=>({t:'c',q,o,a,e,tr});
const W=(q,a,e,tr)=>({t:'w',q,a:[].concat(a),e,tr});
const O=(u,s,e)=>({t:'o',u,s,e});
const T=(h,r)=>`<div class="wide"><table class="lt"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r.map(row=>`<tr>${row.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const H=t=>`<p class="lh">${t}</p>`;
const E=a=>`<div class="err">${a.map(([w,r,n])=>`<p>✗ <i>${w}</i> → ✓ <i>${r}</i>${n?' — '+n:''}</p>`).join('')}</div>`;
const K=a=>`<div class="tip">${a.map(x=>`<p>${x}</p>`).join('')}</div>`;
const P=a=>'<div class="expl"><p class="lh">Як це працює</p>'+a.map(x=>'<p>'+x+'</p>').join('')+'</div>';
const COURSE=window.COURSE;
window.TR=window.TR||{};window.LESSON_X=window.LESSON_X||{};
const last={};
function U(after,id,lv,t,tu,en,uk,items,paras,tbl,err,tip){
  const tr={};
  const its=items.map((it,i)=>{const o=Object.assign({},it);if(o.tr){tr[i]=o.tr;}delete o.tr;return o;});
  const u={id,lv,t,tu,uk,items:its};if(en)u.en=en;
  const pos=COURSE.UNITS.findIndex(x=>x.id===(last[after]||after));
  if(pos<0)throw new Error('anchor '+after);
  COURSE.UNITS.splice(pos+1,0,u);last[after]=id;
  if(Object.keys(tr).length)window.TR[id]=tr;
  window.LESSON_X[id]=P(paras)+(tbl||'')+(err?H('Типові помилки')+E(err):'')+(tip?K(tip):'');
}
/* ===== A2 ===== */
U('a2-pron2','a2-other','A2','Another, other, others, each other','Another, other, others, each other',null,
`<p><b>another</b> (= an + other) — «ще один, інший» перед <b>однині</b>: <i>another cup, another day</i>.</p>
<p><b>other</b> — «інші» перед <b>множиною</b>: <i>other students</i>. <b>the other</b> — «той другий» (єдиний, що залишився): <i>One is red, the other is blue.</i></p>
<p><b>others</b> — «інші» без іменника: <i>Some like tea, others like coffee.</i> <b>the others</b> — «решта»: <i>Two came, the others stayed.</i></p>
<p><b>each other</b> — «одне одного»: <i>They know each other.</i></p>`,
[
C("Can I have ___ cup of coffee, please?",["another","other","others"],0,"another + іменник в однині: another cup.","Можна мені ще чашку кави?"),
C("Some students like maps; ___ prefer data.",["others","another","each other"],0,"others = «інші» без іменника.","Одним студентам подобаються карти, іншим — дані."),
C("I have two brothers. One is a doctor and ___ is an engineer.",["the other","another","others"],0,"the other — другий із двох відомих.","У мене два брати. Один лікар, а другий інженер."),
C("Anna and Tom write to ___ every week.",["each other","other","another"],0,"each other = одне одному.","Анна й Том пишуть одне одному щотижня."),
C("Do you have any ___ questions?",["other","others","another"],0,"other + множина: other questions.","У вас є ще якісь запитання?"),
C("This book is boring. Show me ___ one.",["another","others","each other"],0,"another one = ще один, інший.","Ця книжка нудна. Покажіть мені іншу."),
C("Three students came. One was late. ___ were on time.",["The others","Others","Another"],0,"the others = решта з відомої групи.","Прийшли троє студентів. Один запізнився. Решта прийшли вчасно."),
C("There are two roads. One goes to Kyiv. ___ goes to Lviv.",["The other","Other","Others"],0,"the other — другий із двох.","Є дві дороги. Одна веде до Києва, друга — до Львова."),
W("Some people like winter. ___ like summer.",["others","Others"],"others без іменника: Others like summer.","Деяким людям подобається зима. Іншим — літо."),
W("I don't like this shirt. Do you have ___ one?",["another"],"another one — ще одна, інша.","Мені не подобається ця сорочка. У вас є інша?"),
O("Вони допомагають одне одному.","They help each other.","each other = одне одному."),
O("Можна мені ще одну чашку чаю?","Can I have another cup of tea?","another + однина.")
],
[ 'В англійській є кілька слів, що означають «інший», і вони не взаємозамінні. Вибір залежить від двох питань: <b>іменник у множині чи в однині</b> і <b>чи ми говоримо про всю групу</b> (залишок) чи про невизначену кількість інших.',
  '<b>Another</b> = <i>an + other</i>, тому ставиться лише перед однині: <i>another cup, another idea</i>. Воно означає «ще один» або «інший, а не цей». <b>Other</b> іде перед множиною: <i>other students</i>. Без артикля воно означає «якісь інші», а з <b>the</b> — «всі решта»: <i>the other students</i>.',
  'Коли іменника в реченні нема, слова набувають форми <b>-s</b>: <i>others</i> (інші, без іменника) і <i>the others</i> (решта). Якщо залишився лише один предмет — <i>the other</i>: <i>One is red, the other is blue</i>. А <b>each other</b> показує взаємну дію: <i>They help each other</i> — вони допомагають одне одному.'],
T(['Слово','Значення','Приклад'],[['another + однина','ще один; інший','another cup'],['other + множина','інші','other students'],['the other','другий із двох','one … the other'],['others','інші (без іменника)','some … others'],['the others','решта','the others stayed'],['each other','одне одного','They know each other.']]),
[['another books','other books / another book','another лише з однині'],['the others students','the other students','з іменником — other без -s'],['They know themselves.','They know each other.','themselves — кожен знає себе']],
['Запам\'ятайте формулу «<i>one … the other</i>» для двох предметів і «<i>some … others</i>» для багатьох.']);

U('a2-qtense','a2-whichwhat','A2','What, which, who, whose','What, which, who, whose',null,
`<p><b>What</b> — відкритий вибір, багато можливих відповідей: <i>What is your name? What time is it?</i></p>
<p><b>Which</b> — вибір з відомого, обмеженого набору: <i>Which do you prefer, tea or coffee? Which bus goes to the centre?</i></p>
<p><b>Who</b> — про людину: <i>Who is that man?</i> <b>Whose</b> — чий: <i>Whose bag is this?</i></p>
<p><b>What kind of…?</b> — який тип: <i>What kind of music do you like?</i> <b>What … like?</b> — яке воно, яка людина: <i>What is she like?</i> (не <i>How is she?</i>).</p>`,
[
C("___ is your name?",["What","Who","Whose"],0,"What — запитуємо про відкриту інформацію.","Як вас звати?"),
C("There are two buses, 12 and 15. ___ goes to the centre?",["Which","What","Whose"],0,"Which — вибір із двох відомих варіантів.","Є два автобуси, 12 і 15. Котрий їде до центру?"),
C("___ is this bag? — It's Anna's.",["Whose","Who","What"],0,"Whose запитує про належність.","Чия це сумка? — Анни."),
C("___ kind of music do you like?",["What", "Whose", "Who"],0,"What kind of … — питаємо про тип.","Яку музику ви любите?"),
C("___ is your new teacher like? — She's friendly and funny.",["What","How","Who"],0,"What … like? просить описати людину.","Який ваш новий вчитель? — Вона привітна й смішна."),
C("___ do you want, the red one or the blue one?",["Which","What","Whose"],0,"Which — вибір з двох.","Який ви хочете, червоний чи синій?"),
C("___ is that man? — He's my uncle.",["Who","What","Whose"],0,"Who — питання про людину.","Хто той чоловік? — Мій дядько."),
C("___ time is it?",["What","Which","Whose"],0,"What time is it? — стале питання.","Котра година?"),
W("___ of these two pens is yours?",["Which","which"],"Which of the two — вибір із двох.","Яка з цих двох ручок ваша?"),
W("What is the weather ___ today?",["like"],"What is … like? — питання про те, який хтось або щось.","Яка сьогодні погода?"),
O("Чия це книга?","Whose book is this?","Whose + іменник."),
O("Який у вас улюблений предмет?","What is your favourite subject?","What is your favourite … ?")
],
[ 'Питальних слів <i>what</i> і <i>which</i> українською відповідає здебільшого «що / який / котрий», тому вибір видається довільним. Правило таке: <b>what</b> — коли варіантів безліч, <b>which</b> — коли вибір обмежений і відомий мовцеві та співрозмовнику.',
  'Порівняйте: <i>What music do you like?</i> (будь-яка) і <i>Which song do you like best on this album?</i> (з конкретного альбому). Так само: <i>What is your phone number?</i>, але <i>Which of these two numbers is yours?</i> Після <i>which</i> часто йде <i>of</i> + множина.',
  'Два корисні шаблони. <b>What kind (sort) of</b> + іменник — «який вид, тип»: <i>What kind of soil is it?</i> <b>What is … like?</b> — «який він?» (зовнішність, характер, враження): <i>What is Kyiv like?</i> Питання <i>How is she?</i> означає «як її здоров\'я?», а не «яка вона».'],
T(['Слово','Коли','Приклад'],[['what','відкритий вибір','What is your job?'],['which','вибір з відомих','Which one do you want?'],['who','людина','Who is she?'],['whose','належність','Whose pen is it?'],['what kind of','тип, вид','What kind of map?'],['what … like?','яка людина / річ','What is he like?']]),
[['How is your teacher? (хочемо описати)','What is your teacher like?','How is… про самопочуття'],['Which is your name?','What is your name?','імен безліч — what'],['Who bag is this?','Whose bag is this?','належність — whose']],
['З <i>which</i> можна вживати іменник: <i>Which map do you need?</i> З <i>who</i> — ні.']);

U('a2-compounds','a2-negs','A2','Negatives: no, none, nobody, nothing, never','Заперечення: no, none, nobody, nothing, never',null,
`<p>В англійській <b>одне заперечення на речення</b>. Українське «Я нікого не знаю» не можна передати подвійним запереченням.</p>
<p><b>not … any = no</b>: <i>I don't have any time = I have no time.</i></p>
<p><b>nobody / nothing / nowhere / never</b> уже несуть заперечення: <i>Nobody knows. I never drink coffee.</i> Дієслово після них — у ствердній формі.</p>
<p><b>none</b> — «жоден» без іменника: <i>How many maps? — None.</i> <b>none of the</b> + множина: <i>None of the students was late.</i></p>`,
[
C("I have ___ time today. (= I don't have any time)",["no","none","not"],0,"no + іменник замінює not … any.","У мене сьогодні немає часу."),
C("I don't know ___ about this.",["anything","nothing","none"],0,"Після don't — anything (одне заперечення).","Я нічого не знаю про це."),
C("___ of the students was late.",["None","No","Nobody"],0,"none of the + множина = жоден із.","Жоден зі студентів не запізнився."),
C("There is ___ in the box. It's empty.",["nothing","anything","none"],0,"nothing = нічого.","У коробці нічого немає. Вона порожня."),
C("She never ___ coffee in the evening.",["drinks","doesn't drink","not drinks"],0,"never уже заперечення — don't не потрібне.","Вона ніколи не п'є каву ввечері."),
C("Nobody ___ the answer.",["knows","doesn't know","know"],0,"Після nobody — дієслово в ствердній формі, 3-я особа.","Ніхто не знає відповіді."),
C("How many maps do you have? — ___ .",["None","Nothing","No one"],0,"none = жодної (про злічуване).","Скільки у вас карт? — Жодної."),
C("I didn't see ___ in the park.",["anybody","nobody","none"],0,"Після didn't — anybody.","Я нікого не бачив у парку."),
W("He hasn't got ___ friends here.",["any"],"not … any = no.","У нього тут немає друзів."),
W("She said ___ . She was silent.",["nothing"],"nothing = нічого.","Вона нічого не сказала. Вона мовчала."),
O("Я нікого не знаю.","I don't know anyone.","не … anyone."),
O("У нас немає часу.","We have no time.","no + іменник.")
],
[ 'Українська мова любить кілька заперечень разом: «Я <b>ніколи</b> <b>нікому</b> <b>нічого</b> <b>не</b> казав». В англійській це неможливо: у реченні лише <b>одне</b> заперечне слово. Інакше два заперечення «скасовують» одне одного, і зміст змінюється на протилежний.',
  'Є два способи висловити заперечення. <b>1.</b> <i>not</i> + слово з <i>any-</i>: <i>I don\'t know anyone. I haven\'t got any money.</i> <b>2.</b> Заперечне слово без <i>not</i>: <i>I know no one. I have no money. Nobody came.</i> Перший спосіб природніший у розмові, другий звучить сильніше.',
  '<b>None</b> відповідає на питання «скільки?» і замінює іменник: <i>How many errors? — None.</i> З <i>of the</i> воно показує «жоден із групи»: <i>None of the samples was damaged.</i> Дієслово може бути в однині (формально) або множині (розмовно).'],
T(['Слово','Приклад'],[['no + іменник','I have no time.'],['nobody / no one','Nobody called.'],['nothing','There is nothing here.'],['nowhere','He went nowhere.'],['never','She never smokes.'],['none (of)','None of them knew.']]),
[['I don\'t know nobody.','I don\'t know anybody. / I know nobody.','одне заперечення'],['She doesn\'t never come.','She never comes.','never уже заперечення'],['Nobody doesn\'t know.','Nobody knows.','після nobody — ствердна форма']],
['Перевірка: порахуйте заперечення в англійському реченні. Якщо їх два — це помилка (крім навмисного <i>not unusual</i>).']);

U('b1-sosuch','b1-degree','B1','Adverbs of degree: quite, rather, fairly, a bit','Прислівники міри: quite, rather, fairly, a bit',
`<p><b>fairly</b> and <b>quite</b> = moderately: <i>a fairly good map, quite interesting</i>. <b>rather</b> = more than expected, often negative: <i>rather expensive</i>. <b>a bit</b> = slightly: <i>a bit tired</i>; also with comparatives: <i>a bit better</i>.</p>
<p><b>very</b> and <b>extremely</b> go with gradable adjectives; <b>absolutely, totally, completely</b> go with extreme ones: <i>absolutely fantastic</i>, not <i>very fantastic</i>. Word order: <i>quite a good idea, rather a difficult task</i>.</p>`,
`<p><b>fairly, quite</b> — «досить», <b>rather</b> — «досить, більше, ніж очікувалося» (часто негативно), <b>a bit</b> — «трохи». <b>very, extremely</b> — з градуйованими прикметниками; <b>absolutely, totally</b> — з крайніми (<i>fantastic, impossible</i>).</p>
<p>Порядок слів: <i>quite a good idea</i>, а не <i>a quite good idea</i>.</p>`,
[
C("This is a good book, but not great. It's ___ good.",["fairly","extremely","absolutely"],0,"Fairly = moderately. — fairly = досить, помірно.","Це хороша книжка, але не чудова. Вона досить гарна."),
C("It was ___ idea.",["quite a good","a quite good","good quite a"],0,"quite + a + adjective + noun. — quite a good idea.","Це була досить непогана ідея."),
C("The view was ___ fantastic.",["absolutely","very","a bit"],0,"Extreme adjectives take absolutely, not very. — fantastic крайній, тому absolutely.","Вид був просто фантастичним."),
C("It's ___ hot to work. Let's wait.",["too","very","quite"],0,"too = more than is good. — too = занадто.","Занадто спекотно, щоб працювати. Зачекаймо."),
C("The new map is ___ better.",["a bit","very","quite"],0,"a bit / much + comparative; not very + comparative. — a bit better.","Нова карта трохи краща."),
C("It was ___ a difficult task.",["rather","very","too"],0,"rather + a + adjective + noun. — rather a difficult task.","Це було доволі складне завдання."),
C("The hotel wasn't ___ expensive.",["very","absolutely","a bit of"],0,"not very + adjective. — not very expensive.","Готель був не дуже дорогий."),
C("She was ___ delighted with the results.",["absolutely", "a bit of", "fairly"],0,"Delighted is an extreme adjective. — delighted крайній, тому absolutely.","Вона була в захваті від результатів."),
W("The film was ___ amazing! (absolutely / totally)",["absolutely","totally","completely"],"Extreme adjective + absolutely. — amazing крайній.","Фільм був просто неймовірний!"),
W("I'm too tired ___ study. (to)",["to"],"too + adjective + to + verb. — too tired to study.","Я надто втомлений, щоб вчитися."),
O("Це досить цікава ідея.","It is quite an interesting idea.","quite + an + adjective + noun."),
O("Було занадто холодно.","It was too cold.","too + adjective.")
],
[ 'Прислівники міри допомагають сказати <b>наскільки</b> сильною є якість. В українській достатньо кількох слів («дуже, досить, трохи»), а в англійській існує тонка шкала, і слова відрізняються не лише силою, а й <b>оцінкою</b>: <i>fairly</i> звучить нейтрально-позитивно, <i>rather</i> часто виражає здивування або легке невдоволення.',
  'Спочатку про <b>градуйовані</b> і <b>крайні</b> прикметники. Градуйовані (<i>good, cold, important</i>) мають ступені, тому з ними вживаємо <i>very, extremely, quite, fairly, a bit</i>. Крайні (<i>fantastic, freezing, essential, impossible</i>) уже означають «найвищу міру», тому з ними — <i>absolutely, totally, completely</i>. Не кажіть <i>very fantastic</i> або <i>absolutely good</i>.',
  'Порядок слів. Перед <i>a / an + прикметник + іменник</i> слова <i>quite, rather</i> стоять <b>перед</b> артиклем: <i>quite a good idea, rather an unusual result</i>. Слова <i>very, fairly</i> — після нього: <i>a very good idea, a fairly good idea</i>. Для порівняльного ступеня доречні <i>much, a bit, far, slightly</i>, але не <i>very</i>.'],
T(['Слово','Значення','Приклад'],[['fairly','досить, помірно','a fairly good result'],['quite','досить (BrE); зовсім (з крайніми)','quite interesting'],['rather','доволі, більше ніж очікували','rather expensive'],['a bit','трохи','a bit tired'],['absolutely','абсолютно (крайні)','absolutely essential']]),
[['a quite good idea','quite a good idea','quite перед артиклем'],['very fantastic','absolutely fantastic','крайній прикметник'],['very better','much / a bit better','порівняльний ступінь без very']],
['Для м\'якої критики вживайте <i>a bit</i> або <i>rather</i>: <i>The report is a bit long.</i> звучить ввічливіше, ніж <i>too long</i>.']);

U('b1-causobj','b1-percep','B1','Verbs of perception: see, hear, watch + verb','Дієслова сприйняття: see, hear, watch + дієслово',
`<p>After <b>see, hear, watch, notice, feel, smell</b> + object we use the <b>bare infinitive</b> for a complete action and <b>-ing</b> for an action in progress: <i>I saw him cross the road</i> (all of it). <i>I saw him crossing the road</i> (in the middle of it).</p>
<p>In the passive the infinitive takes <b>to</b>: <i>He was seen to leave the building.</i></p>`,
`<p>Після <b>see, hear, watch, notice, feel, smell</b> + об'єкт: <b>інфінітив без to</b> — дія відбулася повністю (<i>I saw him cross the road</i>); <b>-ing</b> — дія була в процесі (<i>I saw him crossing the road</i>). У пасиві інфінітив із to: <i>He was seen to leave.</i></p>`,
[
C("I heard someone ___ the door. (the complete action: it opened and closed)",["slam","to slam","slamming"],0,"Complete action → bare infinitive. — повна дія: інфінітив без to.","Я почув, як хтось грюкнув дверима."),
C("When I came in, I saw Tom ___ at his desk. (he was in the middle of working)",["working","work","to work"],0,"Action in progress → -ing. — дія в процесі: -ing.","Коли я зайшов, я побачив, що Том працює за столом."),
C("We watched the sun ___ down. (the whole process)",["go","to go","going"],0,"The whole action → bare infinitive. — повний процес: інфінітив.","Ми спостерігали, як сонце заходить."),
C("I didn't hear you ___ in.",["come","to come","came"],0,"hear + object + bare infinitive. — без to.","Я не чув, як ви зайшли."),
C("She felt the ground ___ . (it was moving at that moment)",["shaking","shake","to shake"],0,"Action in progress → -ing. — дія в процесі.","Вона відчула, що земля трясеться."),
C("Did you notice anyone ___ the lab?",["leave","to leave","left"],0,"notice + object + bare infinitive. — без to.","Ви помітили, щоб хтось виходив із лабораторії?"),
C("He was seen ___ the building at midnight.",["to leave","leave","left"],0,"Passive: the infinitive takes to. — у пасиві з to.","Його бачили, як він вийшов із будівлі опівночі."),
C("I can hear the birds ___ outside.",["singing","to sing","sung"],0,"Ongoing sound → -ing. — звук триває: -ing.","Я чую, як надворі співають птахи."),
W("I saw the surveyor ___ the tripod. (set up — the whole action)",["set up"],"see + object + bare infinitive. — повна дія.","Я бачив, як геодезист установив штатив."),
W("We could smell something ___ in the kitchen. (burn — in progress)",["burning"],"Process → -ing. — процес.","Ми відчували, що на кухні щось горить."),
O("Ми почули, як хтось закричав.","We heard someone shout.","hear + object + bare infinitive."),
O("Вона відчула, що хтось на неї дивиться.","She felt someone looking at her.","feel + object + -ing: дія в процесі.")
],
[ 'Дієслова сприйняття (<i>see, hear, watch, notice, feel, smell</i>) можуть мати після себе <b>не іменник, а цілу ситуацію</b>: «Я бачив, як вона йшла». В англійській для цього використовують <b>об\'єкт + дієслово</b> без сполучників: <i>I saw her walk / walking</i>. Тут немає ані <i>that</i>, ані <i>to</i>.',
  'Різниця між двома формами — у <b>перспективі</b>. Інфінітив без to показує <b>повну дію</b>, від початку до кінця: <i>I saw her cross the road</i> (вона перейшла дорогу). <b>-ing</b> показує <b>дію, яку ми бачили в процесі</b>: <i>I saw her crossing the road</i> (вона була посеред дороги, але чи закінчила — невідомо).',
  'Для звуків і запахів, що тривають, природніше -ing: <i>I can hear birds singing. I smelt something burning.</i> У пасиві інфінітив отримує <b>to</b>: <i>He was seen to leave</i>, а <i>-ing</i> лишається без змін: <i>He was seen leaving.</i>'],
T(['Структура','Значення','Приклад'],[['see + obj + V','повна дія','I saw him fall.'],['see + obj + V-ing','дія в процесі','I saw him falling.'],['hear + obj + V','повна подія','I heard her scream.'],['hear + obj + V-ing','процес','I heard them talking.'],['passive: be seen to V','пасив','He was seen to leave.']]),
[['I saw him to cross the road.','I saw him cross the road.','без to в активі'],['I heard that she sings.','I heard her sing.','для процесу — об\'єкт + дієслово'],['She was seen leave.','She was seen to leave.','у пасиві — to']],
['Стативні дієслова (<i>know, like, want</i>) тут не вживаються: <i>I saw him know</i> не існує.']);

U('b1-quant','b1-allevery','B1','All, whole, every, each, both','All, whole, every, each, both',
`<p><b>all</b> + plural / uncountable: <i>all the students, all the water</i>; <b>all day</b>, <b>all my life</b>. <b>whole</b> = complete, comes after <i>the / my / a</i>: <i>the whole report</i>.</p>
<p><b>every</b> + singular noun (all members seen as a group): <i>every student</i>. <b>each</b> = every one separately: <i>Each of the samples was labelled.</i> <b>both</b> = two together: <i>both of them</i>.</p>`,
`<p><b>all</b> + множина / незлічуване: <i>all the students, all day</i>. <b>whole</b> — «цілий», після артикля: <i>the whole report</i>. <b>every</b> + однина (група в цілому): <i>every student</i>. <b>each</b> — кожен окремо: <i>Each of the samples</i>. <b>both</b> — обидва: <i>both of them</i>.</p>`,
[
C("I worked ___ day yesterday.",["all","every","each"],0,"all day = весь день.","Вчора я працював цілий день."),
C("The ___ report was full of mistakes.",["whole","all","every"],0,"the whole + singular noun. — the whole report = весь звіт.","Увесь звіт був повний помилок."),
C("___ student must submit an abstract.",["Every","All","Whole"],0,"every + singular noun. — кожен студент.","Кожен студент має подати анотацію."),
C("There are two options. ___ has advantages.",["Each","Every","All"],0,"Each = кожен окремо. — для двох: each / both.","Є два варіанти. Кожен має переваги."),
C("Tom and Anna are geologists. ___ of them work in Kyiv.",["Both","Every","Whole"],0,"both of them = обидва.","Том і Анна — геологи. Обоє працюють у Києві."),
C("I know ___ the answers.",["all","every","whole"],0,"all + the + plural. — all the answers.","Я знаю всі відповіді."),
C("___ my friends live in Kyiv.",["All","Every","Each"],0,"All + plural noun. — all my friends.","Усі мої друзі живуть у Києві."),
C("I read the ___ book in one night.",["whole","all","every"],0,"the whole book = цілу книжку.","Я прочитав цілу книжку за одну ніч."),
W("___ day I walk to work.",["Every","every"],"every + singular noun. — кожного дня.","Щодня я йду на роботу пішки."),
W("She spent ___ the money on books.",["all"],"all + the + uncountable. — всі гроші.","Вона витратила всі гроші на книжки."),
O("Кожен студент отримав сертифікат.","Every student received a certificate.","every + однина."),
O("Ми працювали весь вечір.","We worked all evening.","all evening = весь вечір.")
],
[ 'Українські «весь, увесь, кожен, обидва» мають в англійській чотири різні слова, і вони відрізняються <b>формою, яка йде далі</b>. Це найважливіше правило: <b>all</b> — множина або незлічуване (<i>all the samples, all the data</i>), <b>every</b> і <b>each</b> — однина (<i>every sample, each sample</i>), <b>both</b> — завжди два предмети.',
  '<b>All</b> і <b>whole</b> мають близьке значення, але різну позицію. <i>All the report</i> — не звучить; кажемо <i>the whole report</i> («цілий звіт») або <i>all of the report</i>. <b>Whole</b> стоїть після артикля чи присвійного: <i>the whole day, my whole life</i>. Але вираз <i>all day</i> — без артикля.',
  '<b>Every</b> дивиться на групу в цілому (<i>every student must submit</i> — це правило для всіх), <b>each</b> — на кожного окремо (<i>each student has a different topic</i>). Із двох предметів кажемо <i>each</i> або <i>both</i>, а <i>every</i> тут не підходить. Після <i>each of</i> і <i>every one of</i> дієслово в однині.'],
T(['Слово','Далі йде','Приклад'],[['all','множина / незлічуване','all the students'],['whole','іменник в однині','the whole report'],['every','іменник в однині','every day'],['each','однина; each of + множина','each of the samples'],['both','множина (два)','both of them']]),
[['All the report','The whole report','whole — для цілого предмета в однині'],['Every students','Every student','every + однина'],['Both of the three maps','All three maps','both — лише два']],
['<i>Every day</i> («щодня») і <i>everyday</i> («щоденний») — різні слова: <i>everyday English</i>, але <i>I study every day</i>.']);

U('b1-cmp','b1-likeas','B1','Like and as','Like and as',
`<p><b>like</b> = similar to (+ noun): <i>She works like a machine. This looks like a desert.</i> <b>as</b> = in the role of: <i>She works as a surveyor.</i></p>
<p><b>as if / as though</b> + clause: <i>You look as if you haven't slept.</i> <b>What is it like?</b> asks for a description. <b>as</b> + clause = in the way that: <i>Do it as I showed you.</i></p>`,
`<p><b>like</b> = «схожий на, як» (+ іменник): <i>She works like a machine.</i> <b>as</b> = «у ролі»: <i>She works as a surveyor.</i> <b>as if / as though</b> + речення — «наче»: <i>You look as if you haven't slept.</i></p>`,
[
C("She works ___ a surveyor. (it's her job)",["as","like","than"],0,"as = in the role of. — as = у ролі.","Вона працює геодезистом."),
C("He runs ___ a rocket. (very fast)",["like","as","as if"],0,"like = similar to. — like = схожий на.","Він біжить, як ракета."),
C("This area looks ___ a desert.",["like","as","than"],0,"look like + noun. — look like.","Ця місцевість схожа на пустелю."),
C("You look ___ you haven't slept.",["as if","like of","as for"],0,"as if + clause. — as if + речення.","Ви виглядаєте так, наче не спали."),
C("What's your new flat ___?",["like","as","alike"],0,"What is … like? asks for a description. — What is … like?","Яка ваша нова квартира?"),
C("Use the drone ___ a backup device. (in the role of)",["as","like","such"],0,"as = in the role of. — у ролі.","Використовуйте дрон як резервний пристрій."),
C("Do it ___ I showed you.",["as","like of","as like"],0,"as + clause = in the way that. — як я показав.","Зробіть це так, як я вам показав."),
C("He talks ___ he knows everything.",["as though","like though","as of"],0,"as though / as if + clause. — наче.","Він говорить так, наче знає все."),
W("My brother is ___ me — we both love maps. (like)",["like"],"like + pronoun = similar to. — схожий на.","Мій брат схожий на мене — ми обоє любимо карти."),
W("He worked ___ a guide for two summers. (as)",["as"],"as = in the role of. — у ролі.","Він працював гідом два літа."),
O("Вона говорить як професор.","She speaks like a professor.","like + noun = схожий на."),
O("Він працює вчителем.","He works as a teacher.","as = у ролі.")
],
[ 'Українське «як» передається двома словами: <b>like</b> (схоже на, порівняння) і <b>as</b> (у ролі, у спосіб). Вони часто плутаються навіть у досвідчених студентів, але правило просте: <b>like — порівнюємо, as — ототожнюємо</b>.',
  'Порівняйте: <i>He works as a guide</i> (він і є гід — його професія), <i>He works like a guide</i> (він працює так, ніби він гід, але насправді ні). Той самий контраст: <i>As your supervisor, I advise you…</i> (я справді керівник), <i>Like your supervisor, I think…</i> (я схожий на нього в поглядах).',
  'Після <b>like</b> іде іменник або займенник (<i>like me, like a rocket</i>), а після <b>as</b> може йти і речення: <i>Do it as I showed you</i>. Для порівняння з реченням вживаємо <b>as if / as though</b>: <i>He talks as if he knows everything</i>. Окремо — питання <b>What is it like?</b>: воно просить описати предмет.'],
T(['Слово','Значення','Приклад'],[['like + noun','схожий на','It looks like rain.'],['as + noun','у ролі','He works as a guide.'],['as + clause','так, як','Do it as I said.'],['as if / as though','наче','as if he knew'],['What … like?','який саме','What is it like?']]),
[['He works like a teacher. (він учитель)','He works as a teacher.','професія — as'],['Do it like I said.','Do it as I said.','у формальному стилі — as + речення'],['It looks as a desert.','It looks like a desert.','схожість — like']],
['Вираз <i>such as</i> («як-от») вводить приклади: <i>countries such as Poland and Romania</i>.']);

U('b1-linkers','b1-sentence','B1','Sentence structure: simple, compound, complex','Структура речення: просте, складносурядне, складнопідрядне',
`<p>A <b>simple</b> sentence has one clause: <i>We stayed inside.</i> A <b>compound</b> sentence joins two equal clauses with <i>and, but, or, so</i> (comma before): <i>It was cold, so we stayed inside.</i> A <b>complex</b> sentence has a main clause and a dependent clause: <i>Because it was cold, we stayed inside.</i></p>
<p>Avoid errors: a <b>fragment</b> (<i>Because it was cold.</i>) and a <b>comma splice</b> (<i>It was cold, we stayed inside.</i>).</p>`,
`<p><b>Просте</b> речення — одна частина. <b>Складносурядне</b> — дві рівноправні частини через <i>and, but, or, so</i> (з комою). <b>Складнопідрядне</b> — головна й залежна частини (<i>because, although, when, who</i>). Помилки: <b>фрагмент</b> (залежна частина без головної) і <b>comma splice</b> (два речення, з'єднані лише комою).</p>`,
[
C("Which sentence is a compound sentence?",["It was cold, so we stayed inside.","Because it was cold, we stayed inside.","We stayed inside."],0,"Two equal clauses joined by so. — дві рівноправні частини з so.","Було холодно, тому ми залишилися всередині."),
C("Which sentence is complex?",["Although it was cold, we worked.","It was cold and we worked.","We worked."],0,"Although introduces a dependent clause. — although вводить підрядну частину.","Хоча було холодно, ми працювали."),
C("The data were noisy ___ the trend was still clear.",[", but",", because",", which"],0,"but joins two contrasting clauses. — but протиставляє.","Дані були зашумлені, але тренд усе одно був чітким."),
C("Which is a fragment (not a complete sentence)?",["Because the road was closed.","The road was closed.","We took another road."],0,"A dependent clause cannot stand alone. — підрядна частина сама не є реченням.","Бо дорогу було закрито."),
C("Which sentence has a comma splice (error)?",["The map is old, it needs updating.","The map is old, so it needs updating.","The map is old; it needs updating."],0,"Two sentences joined only by a comma. — два речення лише через кому.","Карта стара, її треба оновити."),
C("___ the project started late, it finished on time.",["Although","Despite","But"],0,"Although + clause. — although + речення.","Хоча проєкт почався пізно, він завершився вчасно."),
C("She is the researcher ___ wrote the report.",["who","which","whose"],0,"who for people. — who про людину.","Вона дослідниця, яка написала звіт."),
C("We collected the samples, ___ we analysed them.",["and then","because","although"],0,"and then shows sequence. — послідовність дій.","Ми зібрали зразки, а потім проаналізували їх."),
W("He was tired, ___ he kept working. (but / yet)",["but","yet"],"but / yet show contrast. — протиставлення.","Він був утомлений, але продовжував працювати."),
W("I stayed home ___ it was raining. (because)",["because"],"because introduces a reason. — причина.","Я залишився вдома, бо йшов дощ."),
O("Було холодно, тому ми залишилися вдома.","It was cold, so we stayed home.","so вводить наслідок, перед ним кома."),
O("Хоча було пізно, вона продовжувала працювати.","Although it was late, she kept working.","although + речення, потім кома.")
],
[ 'Усі речення в англійській можна розділити за кількістю й типом <b>частин</b> (clauses). Частина — це група слів, де є підмет і дієслово. <b>Просте</b> речення — одна частина: <i>The data are noisy.</i> <b>Складне</b> — кілька частин, і вони поєднуються двома способами.',
  '<b>Складносурядне</b> речення поєднує частини <b>рівної ваги</b> сурядними сполучниками <i>and, but, or, so</i> (а також <i>yet, for</i>). Перед сполучником ставимо кому: <i>The data were noisy, but the trend was clear.</i> <b>Складнопідрядне</b> — одна частина головна, а друга <b>залежна</b> від неї і починається з підрядного слова: <i>because, although, when, if, who, which</i>. Залежна частина сама по собі не речення.',
  'Звідси дві типові помилки. <b>Фрагмент</b>: залежна частина, написана окремо: <i>Because the road was closed.</i> <b>Comma splice</b>: два повних речення, з\'єднані лише комою: <i>The road was closed, we took another.</i> Українською кома тут допустима, англійською — ні; потрібен сполучник, крапка з комою або крапка.'],
T(['Тип','Схема','Приклад'],[['Просте','1 частина','We stayed inside.'],['Складносурядне','частина + , and / but / so + частина','It was cold, so we stayed.'],['Складнопідрядне','підрядна + головна','Because it was cold, we stayed.'],['Фрагмент (помилка)','лише підрядна','Because it was cold.'],['Comma splice (помилка)','частина , частина','It was cold, we stayed.']]),
[['Because it was cold.','Because it was cold, we stayed inside.','фрагмент'],['It was cold, we stayed inside.','It was cold, so we stayed inside.','comma splice'],['Although it was cold, but we worked.','Although it was cold, we worked.','although і but разом не вживаємо']],
['Якщо підрядна частина стоїть на початку, після неї — кома; якщо наприкінці — коми немає: <i>We stayed inside because it was cold.</i>']);

U('b1-vp2','b1-get','B1','Get: meanings and patterns','Get: значення й структури',
`<p><b>get</b> is the most flexible English verb. <b>get + adjective</b> = become: <i>It's getting dark.</i> <b>get + past participle</b>: <i>We got lost. They got married.</i> <b>get + object + V3</b> = have something done: <i>I need to get this report done.</i> <b>get to + verb</b> = begin to / have the chance: <i>How did you get to know him?</i> <b>get to + place</b> = arrive: <i>When do you get to the office?</i></p>
<p>Common phrasal verbs: <i>get up, get on (with), get along (with), get over, get through</i>.</p>`,
`<p><b>get</b> — найгнучкіше дієслово. <b>get + прикметник</b> = ставати (<i>getting dark</i>); <b>get + V3</b> (<i>get lost, get married</i>); <b>get + об'єкт + V3</b> = «зробити, щоб було зроблено» (<i>get it done</i>); <b>get to know</b> = познайомитися ближче; <b>get to + місце</b> = добратися. Фразові: <i>get on / along with, get over, get up</i>.</p>`,
[
C("It's getting ___ in the evenings.",["dark","darkly","darkness"],0,"get + adjective = become. — get + прикметник = ставати.","Вечорами стає темно."),
C("We got ___ in the mountains.",["lost","lose","losing"],0,"get + V3: got lost. — get + третя форма.","Ми заблукали в горах."),
C("I need to get this report ___ by Friday.",["done","do","doing"],0,"get + object + V3 = have it done. — get + об'єкт + V3.","Мені треба закінчити цей звіт до п'ятниці."),
C("How did you get ___ know him?",["to","for","at"],0,"get to know = become acquainted. — get to know.","Як ви з ним познайомилися?"),
C("She got a letter from the university. (get = ___)",["received","became","arrived"],0,"get + noun = receive. — get + іменник = отримати.","Вона отримала листа з університету."),
C("When do you get ___ the office?",["to","for","on"],0,"get to + place = arrive. — get to + місце.","О котрій ви доїжджаєте до офісу?"),
C("I can't get ___ with my new colleague.",["along","over","in"],0,"get along with = have a good relationship. — get along with.","Я не можу порозумітися з новим колегою."),
C("He got ___ the flu quickly.",["over","off","out"],0,"get over = recover from. — get over = одужати.","Він швидко одужав від грипу."),
W("I'm getting ___. Let's take a break. (tired)",["tired"],"get + adjective. — get + прикметник.","Я втомлююся. Давайте зробимо перерву."),
W("They got ___ last year. (married)",["married"],"get married is a fixed phrase. — get married.","Вони одружилися минулого року."),
O("Це стає складніше.","It is getting harder.","get + порівняльний ступінь."),
O("Ми приїхали о шостій.","We got there at six.","get there = дістатися.")
],
[ '<b>Get</b> — одне з найпоширеніших і найгнучкіших дієслів англійської, і його значення залежить від того, що стоїть після нього. Українською його часто передають різними словами («ставати, отримувати, добиратися, встигати»), тому кожну модель варто вчити окремо.',
  '<b>Get + прикметник</b> означає зміну стану: <i>get tired, get dark, get better</i>. <b>Get + третя форма</b> — пасив у розмовному стилі, особливо з подіями, що відбуваються з нами: <i>get lost, get married, get hurt, get stuck</i>. <b>Get + об\'єкт + V3</b> — «організувати, щоб було зроблено»: <i>I got my car repaired</i>. <b>Get + іменник</b> = «отримати»: <i>get a letter, get a job</i>.',
  'Дієслово також є основою для багатьох фразових конструкцій. <b>Get to + місце</b> = «дістатися» (<i>get to the station</i>, а <i>get home</i> — без to). <b>Get along / on with</b> = «ладнати з кимось», <b>get over</b> = «пережити, одужати», <b>get up</b> = «вставати». У науковому письмі <i>get</i> замінюють формальними <i>obtain, become, receive</i>.'],
T(['Модель','Значення','Приклад'],[['get + adj','ставати','get cold'],['get + V3','потрапити в ситуацію','get lost'],['get + obj + V3','зробити так, щоб зробили','get it done'],['get + noun','отримати','get a letter'],['get to + place','дістатися','get to work'],['get along with','ладнати','get along with Tom']]),
[['I became lost.','I got lost.','розмовне — got'],['He went to home.','He got home.','home без to'],['I get my report to be done.','I get my report done.','get + об\'єкт + V3, без to be']],
['У формальному тексті: <i>get</i> → <i>obtain / become / receive</i>.']);

U('b2-gi2','b2-gersubj','B2','Gerund: fixed expressions and as subject','Герундій: сталі вирази й підмет',
`<p>The gerund (<b>-ing</b>) can be the subject: <i>Working in the field is hard work.</i> It follows many fixed expressions: <b>it's no use / it's no good</b>, <b>there's no point in</b>, <b>be worth</b>, <b>can't help</b>, <b>be busy</b>, <b>spend / waste time</b>, <b>have difficulty / trouble</b>, <b>look forward to</b>, <b>insist on</b>, <b>be used to</b>.</p>
<p>After a preposition we always use -ing: <i>There's no point in checking the data again. They insisted on repeating the survey.</i></p>`,
`<p>Герундій (<b>-ing</b>) може бути підметом (<i>Working in the field is hard</i>) і стоїть у сталих виразах: <i>it's no use, there's no point in, be worth, can't help, be busy, spend time, have difficulty, look forward to, insist on</i>. Після прийменника — завжди -ing.</p>`,
[
C("___ in the field is hard work.",["Working","To working","Work being"],0,"A gerund can be the subject. — герундій як підмет.","Працювати в полі — це важка праця."),
C("It's no use ___ about it now.",["worrying","to worry","worry"],0,"It's no use + -ing. — it's no use + герундій.","Немає сенсу хвилюватися про це зараз."),
C("The site is worth ___ .",["visiting","to visit","visit"],0,"be worth + -ing. — be worth + герундій.","Це місце варто відвідати."),
C("There's no point in ___ the data again.",["checking","to check","check"],0,"There's no point in + -ing. — після прийменника герундій.","Немає сенсу ще раз перевіряти дані."),
C("She spent two hours ___ the map.",["drawing","to draw","draw"],0,"spend time + -ing. — spend time + герундій.","Вона витратила дві години на малювання карти."),
C("I can't help ___ when I see the results.",["smiling","to smile","smile"],0,"can't help + -ing = can't stop myself. — can't help + герундій.","Я не можу не всміхатися, коли бачу результати."),
C("We had difficulty ___ the signal.",["finding","to find","find"],0,"have difficulty + -ing. — have difficulty + герундій.","Нам було важко знайти сигнал."),
C("He is busy ___ his thesis.",["writing","to write","write"],0,"be busy + -ing. — be busy + герундій.","Він зайнятий написанням дисертації."),
C("They insisted on ___ the survey again.",["repeating","to repeat","repeat"],0,"insist on + -ing. — після прийменника герундій.","Вони наполягли на повторній зйомці."),
W("It's not worth ___ the old method. (use)",["using"],"be worth + -ing. — be worth + герундій.","Не варто використовувати старий метод."),
O("Немає сенсу чекати.","There is no point in waiting.","there is no point in + -ing."),
O("Я проводжу багато часу, працюючи з картами.","I spend a lot of time working with maps.","spend time + -ing.")
],
[ 'Герундій — це форма дієслова на <b>-ing</b>, яка працює як іменник. Тому він може бути <b>підметом</b> речення (<i>Working in the field is hard</i>), стояти після прийменників і в багатьох сталих виразах. Це відрізняє його від інфінітива, який виражає мету чи намір.',
  'Найкорисніші вирази варто вивчити «шматками»: <i>it\'s no use / it\'s no good + -ing</i> (немає сенсу), <i>there\'s no point in + -ing</i>, <i>be worth + -ing</i> (варто), <i>can\'t help + -ing</i> (не можу не), <i>be busy + -ing</i> (бути зайнятим), <i>spend / waste time + -ing</i>, <i>have difficulty / trouble + -ing</i>. Українською після них зазвичай стоїть інфінітив, тому українці схильні помилково вживати <i>to</i>.',
  'Правило без винятків: <b>після будь-якого прийменника — тільки -ing</b>. <i>Insist on repeating, be interested in studying, instead of waiting, without leaving</i>. Особливо підступне <b>to</b> як прийменник: <i>look forward to meeting you, be used to working, object to changing</i>. Перевірка: якщо після to можна поставити іменник (<i>look forward to the meeting</i>), то й герундій допустимий.'],
T(['Вираз','Приклад'],[['it\'s no use / no good','It\'s no use waiting.'],['there\'s no point in','There\'s no point in asking.'],['be worth','It\'s worth trying.'],['can\'t help','I can\'t help laughing.'],['spend / waste time','We spent hours checking.'],['have difficulty','He had difficulty reading it.'],['look forward to','I look forward to hearing.']]),
[['It\'s no use to worry.','It\'s no use worrying.','герундій після it\'s no use'],['I look forward to meet you.','I look forward to meeting you.','to — прийменник, потрібен -ing'],['She spent time to draw.','She spent time drawing.','spend time + -ing']],
['Герундій у запереченні — <i>not</i> перед ним: <i>Not knowing the answer is no excuse.</i>']);
/* ===== Phrasal verbs ===== */
U('b1-phr2','b1-phr3','B1','Phrasal verbs: travel and daily life','Фразові дієслова: подорожі й побут',
`<p><i>get up</i> (leave bed), <i>wake up</i>, <i>set off / set out</i> (start a journey), <i>check in / check out</i> (a hotel), <i>take off</i> (a plane leaves the ground), <i>pick up</i> (collect), <i>drop off</i> (leave somewhere), <i>turn up</i> (arrive), <i>get on / off</i> (a bus, a train), <i>eat out</i> (in a restaurant), <i>go out</i>, <i>stay in</i>, <i>sleep in</i>.</p>`,
`<p><i>set off</i> — вирушити, <i>check in / out</i> — зареєструватися / виписатися, <i>take off</i> — злетіти, <i>pick up</i> — забрати, <i>drop off</i> — підвезти, <i>turn up</i> — з'явитися, <i>get on / off</i> — сісти / вийти (з транспорту), <i>eat out</i> — їсти поза домом, <i>sleep in</i> — довше поспати.</p>`,
[
C("We ___ at six to avoid traffic. (began the journey)",["set off","set down","set at"],0,"set off = start a journey. — set off = вирушити.","Ми вирушили о шостій, щоб уникнути заторів."),
C("Please ___ at the hotel desk by 3 pm. (register on arrival)",["check in","check up","check out"],0,"check in = register at a hotel or airport. — check in = зареєструватися.","Зареєструйтеся на ресепшні до 15:00."),
C("The plane ___ ten minutes late.",["took off","took up","took out"],0,"take off = leave the ground. — take off = злетіти.","Літак злетів із десятихвилинним запізненням."),
C("Can you ___ me at the airport at eight? (collect)",["pick up","pick out","pick on"],0,"pick up = collect someone. — pick up = забрати когось.","Ви можете забрати мене в аеропорту о восьмій?"),
C("He didn't ___ for the meeting. (arrive)",["turn up","turn off","turn down"],0,"turn up = arrive, appear. — turn up = з'явитися.","Він не з'явився на зустріч."),
C("We ___ the bus at the museum. (left the bus)",["got off","got away","got over"],0,"get off = leave a bus or train. — get off = вийти з транспорту.","Ми вийшли з автобуса біля музею."),
C("I ___ late on Sundays. (stay in bed longer)",["sleep in","sleep on","sleep over"],0,"sleep in = sleep later than usual. — sleep in = довше поспати.","У неділю я сплю довше."),
C("We often ___ on Fridays. (dine at a restaurant)",["eat out","eat off","eat away"],0,"eat out = eat at a restaurant. — eat out = їсти в ресторані.","По п'ятницях ми часто вечеряємо в ресторані."),
W("Let's ___ off early tomorrow. (set)",["set"],"set off = start a journey. — set off.","Давайте завтра вирушимо рано."),
W("Please ___ out of your room by noon. (check)",["check"],"check out = leave a hotel. — check out.","Будь ласка, виселіться з номера до полудня."),
O("Ми вийшли з потяга в Києві.","We got off the train in Kyiv.","get off the train = вийти з потяга."),
O("Вона не з'явилася на зустрічі.","She didn't turn up at the meeting.","turn up = з'явитися.")
],
[ 'Фразові дієслова мають «двоскладне» значення: часто воно не випливає з окремих слів, тому вивчають їх у <b>тематичних групах</b>, у реченнях. Група «подорожі й побут» — найкорисніша для початку, бо ці дієслова щодня трапляються на вокзалі, в аеропорту, в готелі й у розмовах про день.',
  'Помітьте закономірності. Частка <b>off</b> часто означає початок руху чи відокремлення (<i>set off, take off, drop off</i>), <b>up</b> — завершення чи підйом (<i>wake up, pick up</i>), <b>out</b> — вихід (<i>check out, eat out</i>), <b>in</b> — вхід (<i>check in, sleep in</i>). Такі «підказки» допомагають вгадувати значення нових дієслів.',
  'Роздільність. <i>Pick up</i> і <i>drop off</i> — роздільні (<i>pick me up, drop her off</i>, займенник усередині), а <i>get on / off, turn up, set off, check in / out</i> — нероздільні й не мають додатка в центрі.'],
T(['Дієслово','Значення','Приклад'],[['set off','вирушити','We set off at six.'],['check in / out','зареєструватися / виселитися','Check in at 3 pm.'],['take off','злетіти','The plane took off.'],['pick up','забрати','Pick me up at eight.'],['drop off','підвезти, висадити','Drop her off at the station.'],['turn up','з\'явитися','He didn\'t turn up.'],['get on / off','сісти / вийти','Get off at the museum.'],['eat out','їсти в ресторані','We eat out on Fridays.']]),
[['I picked up it.','I picked it up.','займенник — всередині'],['We got out the bus.','We got off the bus.','автобус, потяг — get on / off'],['He didn\'t turn up to the meeting.','He didn\'t turn up for the meeting.','turn up for']],
['Get on / off — великий транспорт (автобус, потяг), get in / out of — маленький (авто, таксі).']);

U('b1-phr3','b1-phr4','B1','Phrasal verbs: study and work','Фразові дієслова: навчання й робота',
`<p><i>hand in</i> (submit), <i>hand out</i> (distribute), <i>fill in / fill out</i> (a form), <i>go over</i> (review), <i>sum up</i>, <i>catch up</i> (do what you missed), <i>drop out</i> (leave a course), <i>sign up</i> (register), <i>look through</i> (read quickly), <i>back up</i> (save a copy), <i>print out</i>, <i>cross out</i>.</p>`,
`<p><i>hand in</i> — здати, <i>hand out</i> — роздати, <i>fill in</i> — заповнити, <i>go over</i> — повторити, <i>sum up</i> — підсумувати, <i>catch up</i> — надолужити, <i>drop out</i> — кинути навчання, <i>sign up</i> — записатися, <i>back up</i> — зробити резервну копію, <i>print out</i> — роздрукувати.</p>`,
[
C("Please ___ your reports by Friday. (give to the teacher)",["hand in","hand off","hand on"],0,"hand in = submit. — hand in = здати.","Будь ласка, здайте звіти до п'ятниці."),
C("Could you ___ this form? (complete)",["fill in","fill off","fill away"],0,"fill in = complete a form. — fill in = заповнити.","Чи не могли б ви заповнити цю форму?"),
C("Let's ___ the main points before the exam. (review)",["go over","go off","go by"],0,"go over = review. — go over = повторити.","Давайте повторимо головні пункти перед іспитом."),
C("I missed two lectures and I must ___ . (do the missed work)",["catch up","catch out","catch off"],0,"catch up = do missed work. — catch up = надолужити.","Я пропустив дві лекції й маю надолужити."),
C("He ___ of university after the first year. (left without finishing)",["dropped out","dropped off","dropped in"],0,"drop out = leave a course. — drop out = кинути навчання.","Він кинув університет після першого курсу."),
C("I ___ for the English course yesterday. (registered)",["signed up","signed off","signed out"],0,"sign up = register. — sign up = записатися.","Вчора я записався на курс англійської."),
C("Don't forget to ___ your files before updating. (save a copy)",["back up","back off","back out"],0,"back up = save a copy. — back up = зробити копію.","Не забудьте зробити резервну копію файлів перед оновленням."),
C("The teacher ___ the handouts. (distributed)",["handed out","handed in","handed over"],0,"hand out = distribute. — hand out = роздати.","Викладач роздав матеріали."),
W("To ___ up: we found three main causes. (sum)",["sum"],"sum up = summarise. — sum up = підсумувати.","Підсумовуючи: ми знайшли три основні причини."),
W("Please ___ out the wrong answer and write the correct one. (cross)",["cross"],"cross out = draw a line through. — cross out = викреслити.","Викресліть неправильну відповідь і напишіть правильну."),
O("Вона записалася на курс.","She signed up for the course.","sign up for = записатися на."),
O("Я роздрукував статтю.","I printed out the article.","print out = роздрукувати.")
],
[ 'Для навчання й роботи англійською потрібен словник фразових дієслів, адже саме вони заповнюють повсякденні розмови: <i>Have you handed in your report? Let\'s go over the plan. I need to catch up.</i> Їх легко вивчити, групуючи за темою — тоді вони запам\'ятовуються разом із ситуацією.',
  'Типові моделі. <b>Hand</b>: <i>hand in</i> (від себе — до іншого, наприклад викладачеві), <i>hand out</i> (від себе — до багатьох), <i>hand over</i> (передати). <b>Fill</b>: <i>fill in / out</i> (форму), <i>fill up</i> (повністю наповнити). <b>Back up</b> означає «зробити копію» або «підтримати аргумент»: <i>The data back up our theory.</i>',
  'Усі ці дієслова <b>роздільні</b>, тож займенник стоїть усередині: <i>hand it in, fill it in, print it out, back them up</i>. Виняток — <i>drop out, catch up, sign up</i>: вони не мають додатка в центрі, а додаток вводиться прийменником: <i>drop out of university, catch up with the group, sign up for a course</i>.'],
T(['Дієслово','Значення','Приклад'],[['hand in','здати','Hand in your report.'],['hand out','роздати','She handed out copies.'],['fill in','заповнити','Fill in the form.'],['go over','переглянути','Let\'s go over it.'],['catch up (with)','надолужити, наздогнати','I must catch up with the class.'],['drop out (of)','кинути навчання','He dropped out of university.'],['sign up (for)','записатися','Sign up for a course.'],['back up','зробити копію','Back up your files.']]),
[['I handed in it.','I handed it in.','займенник усередині'],['He dropped out the course.','He dropped out of the course.','drop out of'],['I signed up the course.','I signed up for the course.','sign up for']],
['У листі краще формальніші <i>submit</i> замість <i>hand in</i>, <i>complete</i> замість <i>fill in</i>.']);

U('b1-phr4','b1-phr5','B1','Phrasal verbs: people and communication','Фразові дієслова: люди й спілкування',
`<p><i>get on / along with</i> (have a good relationship), <i>fall out (with)</i> (quarrel), <i>break up</i> (end a relationship), <i>call back</i> (phone again), <i>cheer up</i>, <i>look up to</i> (admire), <i>let down</i> (disappoint), <i>show off</i> (try to impress), <i>bring up</i> (raise a child; mention a topic), <i>open up</i>, <i>talk over</i> (discuss).</p>`,
`<p><i>get on with</i> — ладнати, <i>fall out</i> — посваритися, <i>break up</i> — розійтися, <i>call back</i> — передзвонити, <i>cheer up</i> — розвеселити, <i>look up to</i> — поважати, <i>let down</i> — підвести, <i>show off</i> — вихвалятися, <i>bring up</i> — виховати; порушити тему, <i>talk over</i> — обговорити.</p>`,
[
C("I ___ well with my supervisor. (have a good relationship)",["get on","get over","get off"],0,"get on with = have a good relationship. — get on with = ладнати.","Я добре ладнаю зі своїм керівником."),
C("They ___ last year after five years together. (ended the relationship)",["broke up","broke in","broke out"],0,"break up = end a relationship. — break up = розійтися.","Вони розійшлися минулого року після п'яти років разом."),
C("Can you ___ me in an hour? (phone again)",["call back","call off","call out"],0,"call back = phone again. — call back = передзвонити.","Ви можете передзвонити мені за годину?"),
C("He bought flowers to ___ her up. (make happier)",["cheer","clear","bring"],0,"cheer up = make happier. — cheer up = розвеселити.","Він купив квіти, щоб її розвеселити."),
C("I really ___ my professor. (admire)",["look up to","look down on","look out for"],0,"look up to = admire. — look up to = поважати.","Я дуже поважаю свого професора."),
C("Don't ___ me down — I'm counting on you. (disappoint)",["let","get","take"],0,"let down = disappoint. — let down = підвести.","Не підведіть мене — я розраховую на вас."),
C("He always ___ in front of the guests. (shows his skills to impress)",["shows off","shows up","shows in"],0,"show off = try to impress. — show off = вихвалятися.","Він завжди хизується перед гостями."),
C("I was ___ up in a small town. (raised)",["brought","taken","put"],0,"be brought up = be raised. — be brought up = бути вихованим.","Я виріс у невеликому місті."),
W("They fell ___ over money and stopped talking. (out)",["out"],"fall out = quarrel. — fall out = посваритися.","Вони посварилися через гроші й перестали розмовляти."),
W("Let's talk it ___ before we decide. (over)",["over"],"talk over = discuss. — talk over = обговорити.","Давайте обговоримо це, перш ніж вирішувати."),
O("Мій брат дуже поважає свого вчителя.","My brother looks up to his teacher.","look up to = поважати."),
O("Я передзвонив йому.","I called him back.","call back = передзвонити.")
],
[ 'Фразові дієслова особливо часті в розмовах про людей і стосунки, бо вони передають емоції та дії у стислій формі. Для академічного спілкування (конференції, співбесіди, зустрічі з керівником) їх треба розуміти на слух, навіть якщо в письмі вживати формальніші відповідники.',
  'Корисно запам\'ятати пари з протилежним значенням: <i>get on with — fall out with</i> (ладнати — сваритися), <i>look up to — look down on</i> (поважати — зневажати), <i>cheer up — let down</i> (підбадьорити — підвести). Дієслова з частками <i>with, to, on</i> — трискладові (<i>get on with, look up to, look down on</i>), і додаток іде після <b>останньої</b> частки.',
  'Зверніть увагу на деякі значення: <i>bring up</i> — і «виховувати» (<i>She was brought up in Lviv</i>), і «порушити тему» (<i>Don\'t bring up the budget</i>). <i>Show off</i> має негативний відтінок, а <i>open up</i> означає «стати відвертим».'],
T(['Дієслово','Значення','Приклад'],[['get on with','ладнати з','I get on with him.'],['fall out (with)','посваритися','They fell out.'],['break up','розійтися','They broke up.'],['call back','передзвонити','Call me back.'],['look up to','поважати','I look up to her.'],['let down','підвести','Don\'t let me down.'],['bring up','виховати; порушити тему','He was brought up in Lviv.'],['talk over','обговорити','Let\'s talk it over.']]),
[['I get on him well.','I get on with him well.','get on with'],['She looks up him.','She looks up to him.','look up to'],['They fell out themselves.','They fell out with each other.','fall out with']],
['У розмові з незнайомими й у листах використовуйте формальні відповідники: <i>disappoint</i> замість <i>let down</i>, <i>quarrel</i> замість <i>fall out</i>.']);

U('b2-phr2','b2-phr3','B2','Phrasal verbs for research and fieldwork','Фразові дієслова для дослідження й польових робіт',
`<p><i>set out (to)</i> (aim; state), <i>map out</i> (plan), <i>narrow down</i> (reduce the options), <i>draw on</i> (use as a source), <i>build on</i> (develop from), <i>break down</i> (divide into parts), <i>bring about</i> (cause), <i>factor in</i> (include), <i>point to</i> (indicate), <i>filter out</i>, <i>write up</i> (a report), <i>follow up</i>, <i>scale up</i>.</p>`,
`<p><i>set out to</i> — ставити за мету, <i>map out</i> — спланувати, <i>narrow down</i> — звузити, <i>draw on</i> — спиратися на, <i>build on</i> — розвивати, <i>break down</i> — розкласти на частини, <i>bring about</i> — спричинити, <i>factor in</i> — врахувати, <i>point to</i> — вказувати на, <i>filter out</i> — відфільтрувати, <i>write up</i> — оформити.</p>`,
[
C("The report ___ to explain why erosion has increased. (aims)",["sets out","sets off","sets up"],0,"set out to + verb = aim to. — set out to = ставити за мету.","Звіт має на меті пояснити, чому зросла ерозія."),
C("We need to ___ the options to three. (reduce)",["narrow down","narrow in","narrow off"],0,"narrow down = reduce. — narrow down = звузити.","Нам треба звузити варіанти до трьох."),
C("The authors ___ data from fifteen years of satellite imagery. (use)",["draw on","draw up","draw out"],0,"draw on = use as a source. — draw on = спиратися на.","Автори спираються на дані за п'ятнадцять років супутникових знімків."),
C("This research ___ the earlier findings. (extends them)",["builds on","builds up","builds in"],0,"build on = develop from. — build on = розвивати.","Це дослідження розвиває попередні висновки."),
C("The analysis ___ the variance into three components. (divides)",["breaks down","breaks up","breaks off"],0,"break down = divide into parts. — break down = розкласти.","Аналіз розкладає дисперсію на три складові."),
C("Changes in land use ___ the increase in flooding. (caused)",["brought about","brought up","brought out"],0,"bring about = cause. — bring about = спричинити.","Зміни у землекористуванні спричинили зростання кількості повеней."),
C("We must ___ the cost of transport when planning the survey. (include in the calculation)",["factor in","factor out","factor on"],0,"factor in = include in the calculation. — factor in = врахувати.","Ми маємо врахувати вартість транспорту, плануючи зйомку."),
C("The results ___ a strong link between mining and soil acidity. (indicate)",["point to","point out","point off"],0,"point to = indicate. — point to = вказувати на.","Результати вказують на тісний зв'язок між видобутком і кислотністю ґрунтів."),
W("Cloud cover can ___ out weak signals. (filter)",["filter"],"filter out = remove. — filter out = відфільтрувати.","Хмарність може відфільтрувати слабкі сигнали."),
W("The team will ___ up the results next week. (write)",["write"],"write up = prepare a written report. — write up = оформити.","Команда оформить результати наступного тижня."),
O("Ми складемо план дослідження.","We will map out the research plan.","map out = спланувати."),
O("Ця робота спирається на попередні дослідження.","This work builds on previous studies.","build on = розвивати.")
],
[ 'У науковому письмі багато хто уникає фразових дієслів, вважаючи їх розмовними. Насправді деякі з них стали <b>стандартною академічною лексикою</b>: <i>carry out, point out, rule out, set out, draw on, build on</i>. Вони короткі, виразні й зрозумілі, тож їх можна сміливо вживати у статтях та доповідях.',
  'Це дієслова, які описують <b>процес дослідження</b>: початок (<i>set out, map out</i>), відбір (<i>narrow down, filter out</i>), аналіз (<i>break down, factor in, draw on</i>), висновок (<i>point to, bring about</i>), оформлення (<i>write up, follow up</i>). Знаючи їх, ви легко описуєте методологію у вступі до дисертації.',
  'Формальні синоніми: <i>narrow down → reduce, draw on → use, build on → extend, bring about → cause, point to → indicate, set out → state</i>. У письмі обирайте за стилем видання. У виступі краще фразові — вони звучать природніше.'],
T(['Дієслово','Значення','Формальний синонім'],[['set out to','ставити за мету','aim to'],['narrow down','звузити','reduce'],['draw on','спиратися на','use'],['build on','розвивати','extend'],['break down','розкласти','divide'],['bring about','спричинити','cause'],['factor in','врахувати','include'],['point to','вказувати на','indicate']]),
[['The study draws in previous data.','The study draws on previous data.','draw on'],['We set out the method to the report.','We set out the method in the report.','set out = викласти'],['This pointed at a link.','This points to a link.','point to']],
['<i>Write up</i> — іменник <i>write-up</i> (звіт); <i>breakdown</i> — розподіл, розкладання.']);

U('b2-phr3','b2-phr4','B2','Three-part phrasal verbs','Фразові дієслова з двома частками',
`<p>Three-part phrasal verbs have <b>a verb + two particles</b>. The object always comes at the end; they are <b>inseparable</b>: <i>look forward to, put up with, get on with, come up with, run out of, catch up with, keep up with, cut down on, face up to, get away with, look down on, make up for, stand up for</i>.</p>
<p>When the last particle is <b>to</b>, it is a preposition: <i>I look forward to meeting you</i> (-ing, not an infinitive).</p>`,
`<p>Дієслова з двома частками <b>нероздільні</b>, додаток — в кінці: <i>look forward to, put up with, come up with, run out of, catch up with, keep up with, cut down on, make up for, stand up for</i>. Якщо остання частка <b>to</b> — це прийменник, тож далі <b>-ing</b>: <i>I look forward to meeting you.</i></p>`,
[
C("I'm looking forward ___ meeting you.",["to","at","for"],0,"look forward to + -ing. — look forward to.","Я з нетерпінням чекаю нашої зустрічі."),
C("She can't put up ___ the noise.",["with","to","for"],0,"put up with = tolerate. — put up with = терпіти.","Вона не може терпіти цей шум."),
C("We came up ___ a new method.",["with","to","for"],0,"come up with = think of. — come up with = придумати.","Ми придумали новий метод."),
C("We have run out ___ time.",["of","from","off"],0,"run out of = have no more. — run out of = вичерпати.","У нас закінчився час."),
C("I need to catch up ___ the others.",["with","to","of"],0,"catch up with = reach the same level. — catch up with = наздогнати.","Мені треба наздогнати інших."),
C("It's hard to keep up ___ all the new research.",["with","to","on"],0,"keep up with = stay informed. — keep up with = встигати.","Важко встигати за всіма новими дослідженнями."),
C("We should cut down ___ paper use.",["on","at","to"],0,"cut down on = reduce. — cut down on = скоротити.","Нам варто скоротити використання паперу."),
C("You can't get away ___ it. (escape punishment)",["with","from","on"],0,"get away with = avoid punishment. — get away with = уникнути покарання.","Вам це так просто не минеться."),
C("The new data make up ___ the gaps in earlier records.",["for","to","of"],0,"make up for = compensate. — make up for = компенсувати.","Нові дані компенсують прогалини в попередніх записах."),
W("You must stand ___ for your ideas. (up)",["up"],"stand up for = defend. — stand up for = обстоювати.","Ви маєте відстоювати свої ідеї."),
W("We look ___ to the conference. (forward)",["forward"],"look forward to = anticipate with pleasure. — look forward to.","Ми з нетерпінням чекаємо конференції."),
O("Я не можу це терпіти.","I cannot put up with it.","put up with = терпіти.")
],
[ 'Фразові дієслова з двома частками часто лякають, але вони підпорядковуються простому правилу: <b>вони не розділяються</b>, а додаток іде в самому кінці. Тому не можна «роз\'єднати» <i>run out of time</i> або <i>put up with it</i>.',
  'Найважливіше: остання частка в більшості з них — прийменник, і тому далі стоїть <b>іменник або -ing</b>. Це особливо стосується <b>to</b>: <i>I look forward to <u>meeting</u> you, he objects to <u>paying</u></i>. Помилка <i>look forward to meet</i> дуже поширена, адже здається, що <i>to</i> — це частка інфінітива.',
  'Цю групу варто запам\'ятати за значеннями: <b>терпіти</b> (<i>put up with</i>), <b>придумати</b> (<i>come up with</i>), <b>вичерпати</b> (<i>run out of</i>), <b>наздогнати, встигати</b> (<i>catch up with, keep up with</i>), <b>скоротити</b> (<i>cut down on</i>), <b>компенсувати</b> (<i>make up for</i>), <b>відстоювати</b> (<i>stand up for</i>), <b>змиритися</b> (<i>face up to</i>).'],
T(['Дієслово','Значення','Приклад'],[['look forward to','з нетерпінням чекати','I look forward to hearing.'],['put up with','терпіти','I can\'t put up with it.'],['come up with','придумати','We came up with a plan.'],['run out of','вичерпати','We ran out of time.'],['catch up with','наздогнати','Catch up with the group.'],['keep up with','встигати за','Keep up with research.'],['cut down on','скоротити','Cut down on costs.'],['make up for','компенсувати','Make up for the delay.']]),
[['I look forward to meet you.','I look forward to meeting you.','to — прийменник, потрібен -ing'],['We ran out time.','We ran out of time.','run out of'],['She put it up with.','She put up with it.','нероздільні']],
['Займенник стоїть після останньої частки: <i>put up with it</i>, <i>run out of them</i>.']);

U('c1-genres','c1-phr','C1','Phrasal verbs with several meanings','Фразові дієслова з кількома значеннями',
`<p>Many phrasal verbs have <b>several meanings</b>. <i>take up</i>: start a hobby; occupy space or time. <i>pick up</i>: collect; learn informally; improve. <i>turn out</i>: prove to be; be produced. <i>work out</i>: solve; calculate; succeed; exercise. <i>come across</i>: find by chance; give an impression. <i>hold up</i>: delay; support; rob. <i>make out</i>: see or understand with difficulty. <i>pull off</i>: succeed in a difficult task.</p>`,
`<p>Багато фразових дієслів мають <b>кілька значень</b>: <i>take up</i> (почати займатися; займати місце), <i>pick up</i> (забрати; підхопити; покращитися), <i>turn out</i> (виявитися), <i>work out</i> (розв'язати; вдатися), <i>come across</i> (натрапити), <i>hold up</i> (затримати), <i>make out</i> (розібрати), <i>pull off</i> (вдало впоратися).</p>`,
[
C("She took ___ geology at the age of 25. (started studying)",["up","off","out"],0,"take up = start a new activity. — take up = почати займатися.","Вона почала займатися геологією у 25 років."),
C("The table takes ___ too much space. (occupies)",["up","in","on"],0,"take up = occupy. — take up = займати.","Стіл займає надто багато місця."),
C("He picked ___ English quickly. (learned informally)",["up","off","at"],0,"pick up = learn without formal study. — pick up = підхопити.","Він швидко підхопив англійську."),
C("The experiment turned ___ to be a success. (proved)",["out","off","up"],0,"turn out to be = prove to be. — turn out to be = виявитися.","Експеримент виявився успішним."),
C("The plan didn't work ___ . (succeed)",["out","off","over"],0,"work out = succeed, end well. — work out = вдатися.","План не спрацював."),
C("I came ___ an old map in the archive. (found by chance)",["across","over","along"],0,"come across = find by chance. — come across = натрапити.","Я натрапив на стару карту в архіві."),
C("The traffic held us ___ for an hour. (delayed)",["up","out","on"],0,"hold up = delay. — hold up = затримати.","Затор затримав нас на годину."),
C("I can't make ___ what the sign says. (read)",["out","up","off"],0,"make out = see or understand with difficulty. — make out = розібрати.","Я не можу розібрати, що написано на знаку."),
C("The team pulled ___ the impossible deadline. (succeeded in)",["off","out","up"],0,"pull off = succeed in a difficult task. — pull off = вдало впоратися.","Команда вклалася в неможливий дедлайн."),
W("We need to work ___ the budget by Monday. (calculate)",["out"],"work out = calculate. — work out = розрахувати.","Нам треба розрахувати бюджет до понеділка."),
W("The new data turned ___ some surprising results. (produced)",["up"],"turn up = find, appear. — turn up = виявити.","Нові дані виявили несподівані результати."),
O("Вона підхопила кілька слів англійською.","She picked up a few English words.","pick up = підхопити.")
],
[ 'На рівні C1 важливо знати не лише основні значення фразових дієслів, а й <b>контекст</b>, у якому вони вживаються. Те саме дієслово може бути і розмовним, і майже академічним: <i>work out</i> значить і «розрахувати», і «вдатися», і «займатися спортом».',
  'Щоб не заплутатися, звертайте увагу на <b>об\'єкт</b> і <b>контекст</b>. <i>Pick up</i> з людиною або річчю — «забрати», з мовою чи звичкою — «підхопити», з ситуацією — «покращитися» (<i>sales picked up</i>). <i>Take up</i> з хобі — «почати займатися», з місцем чи часом — «займати». <i>Turn out</i> зазвичай із <i>to be</i> («виявитися») або з іменником («виробляти»).',
  'У письмі багато з них замінюють формальними словами: <i>turn out → prove</i>, <i>work out → calculate</i>, <i>come across → encounter</i>, <i>hold up → delay</i>, <i>make out → discern</i>, <i>pull off → achieve</i>. Знати обидва варіанти — ознака впевненого рівня.'],
T(['Дієслово','Значення','Формально'],[['take up','почати; займати','begin; occupy'],['pick up','забрати; підхопити','collect; acquire'],['turn out','виявитися','prove'],['work out','розрахувати; вдатися','calculate; succeed'],['come across','натрапити','encounter'],['hold up','затримати','delay'],['make out','розібрати','discern'],['pull off','успішно виконати','achieve']]),
[['It was turned out good.','It turned out to be good.','turn out не вживається в пасиві'],['I came across with an article.','I came across an article.','без with'],['She picked up it.','She picked it up.','займенник усередині']],
['Для кожного дієслова складіть по два речення з різним значенням — це найкраща вправа.']);
})();
