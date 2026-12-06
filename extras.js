(function(){
const U={};window.COURSE.UNITS.forEach(u=>{U[u.id]=u;});
window.TR=window.TR||{};
const c=(q,ok,b1,b2,e,tr)=>({t:'c',q,o:[ok,b1,b2],a:0,e,tr});
const w=(q,a,e,tr)=>({t:'w',q,a:[].concat(a),e,tr});
const o=(u,s,e)=>({t:'o',u,s,e});
function X(id,items){
  const u=U[id];if(!u)throw new Error('no unit '+id);
  const tr=(window.TR[id]=window.TR[id]||{});
  items.forEach(it=>{const i=u.items.length;if(it.tr)tr[i]=it.tr;const x=Object.assign({},it);delete x.tr;u.items.push(x);});
}
function R(id,i,it){const u=U[id];if(!u)throw new Error('no unit '+id);const tr=(window.TR[id]=window.TR[id]||{});if(it.tr)tr[i]=it.tr;const x=Object.assign({},it);delete x.tr;u.items[i]=x;}
/* ===== A1 ===== */
X('a1-alpha',[
c("How do you say the letter W?","double-u","double-v","wee","W називається double-u, тобто «дабл-ю».","Як називається літера W?"),
w("Spell the word: B - O - O - ___ (you read it)","K","B-O-O-K — book, книжка.","Допишіть слово: B-O-O-… (її читають)."),
c("Which word is written correctly?","Ukraine","ukraine","ukRaine","Назви країн пишемо з великої літери: Ukraine.","Яке слово написано правильно?"),
o("Мене звати Олена.","My name is Olena.","Ім'я пишемо з великої літери.")
]);
X('a1-be',[
c("Tom and Anna ___ at university.","are","is","am","Tom and Anna = they → are.","Том і Анна в університеті."),
w("I ___ not tired. (to be)","am","З I: I am not. Скорочено: I'm not.","Я не втомлений."),
c("___ he from Poland? — No, he isn't.","Is","Are","Am","З he питання починаємо з Is.","Він із Польщі? — Ні."),
o("Вони не студенти.","They are not students.","They are not = They aren't.")
]);
X('a1-art',[
c("I live in ___ small town.","a","an","many","Small починається з приголосного звуку: a small town.","Я живу в маленькому місті."),
w("She has ___ umbrella. (a / an)","an","Umbrella починається з голосного звуку: an.","У неї є парасолька."),
c("___ Earth goes round the Sun.","The","A","An","Земля й Сонце одні в світі, тому the.","Земля обертається навколо Сонця."),
o("Це мапа міста.","This is a map of the city.","Перша згадка: a map; the city — конкретне місто.")
]);
X('a1-plural',[
c("one leaf → two ___","leaves","leafs","leafes","Leaf → leaves: f змінюється на ves.","один листок → два листки"),
w("one man → two ___","men","Man — неправильний множинний: men.","один чоловік → двоє чоловіків"),
c("___ is my pen. (близько)","This","These","Those","Один предмет поруч: this.","Це моя ручка."),
o("Ті будинки старі.","Those houses are old.","Those + множина (далеко).")
]);
X('a1-ps',[
c("My father ___ in a bank.","works","work","working","З he/she/it додаємо -s: works.","Мій тато працює в банку."),
w("Ivan ___ (go) to school by bus.","goes","go → goes (після o додаємо -es).","Іван їздить до школи автобусом."),
w("They ___ (play) football on Sundays.","play","З they без -s.","Вони грають у футбол по неділях."),
o("Вона любить каву.","She likes coffee.","З she: likes.")
]);
X('a1-psnq',[
c("___ they live in Lviv?","Do","Does","Are","З they: Do.","Вони живуть у Львові?"),
w("He ___ not like tea. (do / does)","does","З he: does not.","Він не любить чай."),
c("What time ___ the shop open?","does","do","is","Shop = it: does.","О котрій відкривається магазин?"),
o("Ви працюєте тут?","Do you work here?","Питання: Do + підмет + дієслово.")
]);
X('a1-pron',[
c("My sister is ill. I call ___ every day.","her","she","hers","Після дієслова — додаток: her.","Моя сестра хвора. Я телефоную їй щодня."),
w("Tom and I are friends. ___ study together. (ми)",["We","we"],"Підмет «ми» — we.","Ми з Томом друзі. Ми вчимося разом."),
c("I love music. It makes ___ happy.","me","I","my","Після make — додаток: me.","Я люблю музику. Вона робить мене щасливим."),
o("Вони бачать нас.","They see us.","us = нас.")
]);
X('a1-wh',[
c("___ is the lesson? — At ten o'clock.","What time","How","Who","Питання про час: What time.","Коли урок? — О десятій."),
w("___ old are you? (скільки)",["How","how"],"How old = скільки років.","Скільки вам років?"),
c("___ is your teacher? — Mr Bondar.","Who","Where","When","Питання про особу: Who.","Хто ваш викладач? — Пан Бондар."),
o("Де ви живете?","Where do you live?","Where + do + you + live.")
]);
X('a1-there',[
c("___ there a lift in the building?","Is","Are","Do","Lift — однина: Is there.","У будівлі є ліфт?"),
w("There ___ two cafes near the station. (is / are)","are","Two cafes — множина: are.","Біля вокзалу два кафе."),
c("There ___ a book on the table.","is","are","have","Книжка одна: is.","На столі книжка."),
o("У кімнаті немає вікна.","There is no window in the room.","There is no + іменник.")
]);
X('a1-adj',[
c("The weather is ___ today.","nice","nicely","a nice","Після be — прикметник без артикля: nice.","Сьогодні гарна погода."),
w("The opposite of hot is ___.","cold","hot ↔ cold.","Протилежне до «гарячий» — «холодний»."),
c("She has ___ eyes.","blue","blues","a blue","Прикметник не має множини: blue eyes.","У неї блакитні очі."),
o("Це новий автомобіль.","It is a new car.","a + прикметник + іменник.")
]);
X('a1-someany',[
c("Is there ___ sugar in the tea?","any","a","many","У питаннях зазвичай any.","У чаї є цукор?"),
w("I have ___ friends in London. (some / any)","some","Ствердження: some.","У мене є друзі в Лондоні."),
c("Can I have ___ water, please?","some","an","many","У проханні вживаємо some.","Можна мені води, будь ласка?"),
o("У нас немає часу.","We don't have any time.","Заперечення: any.")
]);
X('a1-want',[
c("I want ___ English.","to learn","learn","learning","want + to + дієслово.","Я хочу вчити англійську."),
w("She enjoys ___ (cook) for her family.","cooking","enjoy + -ing.","Їй подобається готувати для сім'ї."),
c("___ you like to come with us?","Would","Does","Are","Пропозиція: Would you like…?","Хочете піти з нами?"),
o("Я хочу відпочити.","I want to rest.","want to + дієслово.")
]);
X('a1-can',[
c("She ___ drive a car.","can","cans","can to","Після can — дієслово без to.","Вона вміє водити авто."),
w("I ___ speak Chinese. It is too difficult. (can / can't)","can't","Не вмію: can't.","Я не вмію говорити китайською. Це надто складно."),
c("___ you swim?","Can","Does","Are","Питання: Can + підмет.","Ти вмієш плавати?"),
o("Вона може допомогти.","She can help.","can + дієслово без to.")
]);
X('a1-imp',[
c("___ your homework, please.","Do","Does","Doing","Наказ — дієслово без змін.","Зробіть домашнє завдання, будь ласка."),
w("___ (be) quiet, please.",["Be","be"],"Be quiet! — наказ від to be.","Будьте тихо, будь ласка."),
c("___ start the lesson!","Let's","Let","Lets","Let's = Let us: давайте.","Почнімо урок!"),
o("Не запізнюйся.","Don't be late.","Заборона: Don't + дієслово.")
]);
X('a1-hg',[
c("They ___ got a big house.","have","has","are","They → have got.","У них великий будинок."),
w("She ___ (not / have got) a car.",["hasn't got","has not got"],"has not got = hasn't got.","У неї немає машини."),
c("___ he got a brother?","Has","Have","Is","He → Has.","У нього є брат?"),
o("У нас є час.","We have got time.","We have got.")
]);
X('a1-conj',[
c("I am hungry ___ I want to eat.","and","but","or","Додаємо інформацію: and.","Я голодний і хочу їсти."),
w("He is rich, ___ he isn't happy. (but / and)","but","Контраст: but.","Він багатий, але нещасливий."),
c("Is it a pen ___ a pencil?","or","and","because","Вибір: or.","Це ручка чи олівець?"),
o("Я не йду, бо хворий.","I am not going because I am ill.","because = бо.")
]);
X('a1-prep',[
c("I get up ___ seven o'clock.","at","in","on","Точний час: at.","Я встаю о сьомій."),
c("We have a party ___ Saturday.","on","in","at","Дні тижня: on.","У нас вечірка в суботу."),
w("My birthday is ___ June. (in / on / at)","in","Місяць: in.","Мій день народження в червні."),
o("Книжка на столі.","The book is on the table.","on the table.")
]);
X('a1-place',[
c("The library is ___ the park. (навпроти)","opposite","between","behind","opposite = навпроти.","Бібліотека навпроти парку."),
w("The shop is ___ the bank and the school. (між)","between","Між двома об'єктами: between.","Магазин між банком і школою."),
c("Go ___ and turn right.","straight on","straight in","straight at","Go straight on = ідіть прямо.","Ідіть прямо і поверніть праворуч."),
o("Поверніть праворуч.","Turn right.","Turn right = поверніть праворуч.")
]);
X('a1-poss',[
c("This is my uncle. ___ name is Petro.","His","Her","Its","Uncle — чоловік: His.","Це мій дядько. Його звати Петро."),
w("The cat is on ___ bed. (it)","its","its = його/її (про тварину).","Кіт на своєму ліжку."),
c("These are the ___ toys.","children's","childrens","childrens'","Children — неправильний множинний: children's.","Це іграшки дітей."),
o("Це машина моєї сестри.","This is my sister's car.","'s показує належність.")
]);
X('a1-num',[
c("What is the date today? — It's the ___ of March.","third","three","threeth","3rd = third.","Яке сьогодні число? — Третє березня."),
w("15 = ___","fifteen","fifteen = 15.","15 = п'ятнадцять"),
c("It's 7:15. It's a ___ past seven.","quarter","half","twenty","7:15 = чверть по сьомій.","Зараз 7:15."),
o("Зараз десята година.","It is ten o'clock.","o'clock — рівна година.")
]);
X('a1-pc',[
c("What ___ you doing?","are","do","is","З you: are + V-ing.","Що ти робиш?"),
w("She ___ (not / work) today.",["isn't working","is not working"],"is not working.","Вона сьогодні не працює."),
c("The children ___ in the garden now.","are playing","plays","is playing","Children — множина: are playing.","Діти зараз грають у саду."),
o("Я зараз їм.","I am eating now.","am + V-ing.")
]);
X('a1-psvc',[
c("He ___ English now.","is studying","studies","study","now → Present Continuous.","Він зараз вчить англійську."),
w("I always ___ (drink) tea in the morning.","drink","always → Present Simple.","Я завжди п'ю чай уранці."),
c("Birds ___ south every autumn.","fly","are flying","flies","every autumn → Present Simple.","Птахи щоосені летять на південь."),
o("Вона зараз дивиться фільм.","She is watching a film now.","now → Present Continuous.")
]);
/* ===== A2 ===== */
X('a2-spell',[
c("She is ___ a letter now. (write)","writing","writeing","writting","write: відкидаємо e перед -ing.","Вона зараз пише листа."),
w("He ___ (carry) the box every day.","carries","Приголосна + y → -ies: carries.","Він щодня носить цю коробку."),
c("Last year she ___ in Kyiv.","lived","livd","liveed","Закінчення на e: додаємо лише -d.","Торік вона жила в Києві."),
o("Він плаче.","He is crying.","cry + ing = crying: y лишається.")
]);
X('a2-past',[
c("We ___ very tired after the trip.","were","was","are","We → were.","Ми були дуже втомлені після поїздки."),
w("He ___ (open) the window and looked out.","opened","open + -ed.","Він відчинив вікно й визирнув."),
w("The students ___ (arrive) at nine o'clock.","arrived","Закінчення на e: лише -d.","Студенти прибули о дев'ятій."),
o("Вона була вдома вчора.","She was at home yesterday.","З she — was.")
]);
X('a2-irreg',[
c("He ___ me a book for my birthday.","gave","gived","given","give → gave.","Він подарував мені книжку на день народження."),
w("We ___ (see) a rainbow after the rain.","saw","see → saw.","Ми побачили веселку після дощу."),
c("She ___ a new phone last week.","bought","buyed","boughten","buy → bought.","Минулого тижня вона купила новий телефон."),
o("Вони поїхали до Львова.","They went to Lviv.","go → went.")
]);
X('a2-pastnq',[
c("He ___ come to the lecture.","didn't","wasn't","doesn't","Заперечення в Past Simple: didn't + V1.","Він не прийшов на лекцію."),
w("___ you see the film? (Did / Do)",["Did","did"],"Питання про минуле: Did.","Ви бачили цей фільм?"),
c("They ___ not at the meeting yesterday.","were","did","was","Дієслово be: were not.","Вони не були на зборах учора."),
o("Коли ти приїхав?","When did you arrive?","When + did + підмет + V1.")
]);
X('a2-pastc',[
c("What ___ she doing at nine?","was","were","did","З she — was.","Що вона робила о дев'ятій?"),
w("I ___ (not / sleep) when you called.",["wasn't sleeping","was not sleeping"],"was not + V-ing.","Я не спав, коли ти зателефонував."),
c("At midnight the students ___ for the exam.","were studying","was studying","studied","Процес у певний момент: Past Continuous.","Опівночі студенти готувалися до іспиту."),
o("Він готував вечерю.","He was cooking dinner.","was + V-ing.")
]);
X('a2-pastvs',[
c("While she ___, he was reading.","was cooking","cooked","cooks","Дві одночасні дії: while + Past Continuous.","Поки вона готувала, він читав."),
w("When I ___ (arrive), the lesson was already beginning.","arrived","Коротка дія: Past Simple.","Коли я прийшов, урок уже починався."),
c("I ___ my keys while I was running.","lost","was losing","lose","Коротка дія: Past Simple.","Я загубив ключі, поки бігав."),
o("Вона читала, коли я зайшов.","She was reading when I came in.","was reading — процес; came in — коротка дія.")
]);
X('a2-docoll',[
c("Can you ___ me a favour?","do","make","take","do a favour = зробити послугу.","Ви можете зробити мені послугу?"),
w("I need to ___ a shower. (take / have)",["take","have"],"take / have a shower = прийняти душ.","Мені треба прийняти душ."),
c("He ___ a mistake in the report.","made","did","took","make a mistake = помилитися.","Він зробив помилку у звіті."),
o("Ми чудово провели час.","We had a great time.","have a great time = чудово провести час.")
]);
X('a2-excl',[
c("___ lovely flowers!","What","How","So","What + прикметник + іменник у множині.","Які гарні квіти!"),
w("How ___ it is! (спекотно)","hot","How + прикметник.","Як спекотно!"),
c("___ nice you are!","How","What","Which","How + прикметник без іменника.","Який ти милий!"),
o("Яка чудова погода!","What lovely weather!","Нечислювані іменники — без a.")
]);
X('a2-sounds',[
c("How is -s pronounced in boxes?","/ɪz/","/s/","/z/","Після x вимовляємо /ɪz/.","Як вимовляється -s у слові boxes?"),
c("How is -ed pronounced in cleaned?","/d/","/t/","/ɪd/","Після дзвінкого n — /d/.","Як вимовляється -ed у слові cleaned?"),
w("The word «stopped» has ___ syllable. (one / two)",["one","1"],"stopped /stɒpt/ — один склад.","Слово «stopped» має … склад."),
o("Вони відвідали музей.","They visited the museum.","visited: -ed після t = /ɪd/.")
]);
X('a2-count',[
c("How ___ people are there?","many","much","little","People — злічуване: many.","Скільки там людей?"),
w("I don't have ___ money. (much / many)","much","Money — незлічуване: much.","У мене немає багато грошей."),
c("We need ___ bread.","some","many","a few","Bread — незлічуване: some.","Нам потрібен хліб."),
o("У нас є трохи часу.","We have a little time.","a little + незлічуване.")
]);
X('a2-compounds',[
c("Is there ___ in the room? — No, it is empty.","anyone","everyone","each","У запитанні вживаємо any-: anyone.","У кімнаті хтось є? — Ні, вона порожня."),
w("I want to go ___ warm this winter. (в якесь місце)","somewhere","somewhere = кудись.","Цієї зими я хочу поїхати кудись у тепле місце."),
c("___ knows the answer. It is too difficult.","Nobody","Anybody","Somebody","Nobody = ніхто.","Ніхто не знає відповіді. Це надто складно."),
o("Усі тут.","Everyone is here.","everyone + is.")
]);
X('a2-pron2',[
c("These are not my keys. Are they ___?","yours","your","you","Без іменника — yours.","Це не мої ключі. Вони ваші?"),
w("She made the cake ___. (she)","herself","herself = сама.","Вона сама спекла торт."),
c("The book is ___. I bought it yesterday.","mine","my","me","Без іменника — mine.","Ця книжка моя. Я купив її вчора."),
o("Ми зробили це самі.","We did it ourselves.","ourselves = самі.")
]);
X('a2-comp',[
c("This bag is ___ than that one.","cheaper","cheap","cheapest","than → порівняльний ступінь: cheaper.","Ця сумка дешевша за ту."),
w("She is the ___ (tall) girl in the class.","tallest","the + найвищий ступінь: tallest.","Вона найвища дівчинка в класі."),
c("The Dnipro is ___ than the Irpin.","longer","more long","longest","Короткі прикметники: -er.","Дніпро довший за Ірпінь."),
o("Це найкращий варіант.","This is the best option.","good → best.")
]);
X('a2-move',[
c("The plane flew ___ the mountains.","over","during","except","over = над.","Літак летів над горами."),
w("The students walked ___ the bridge. (через)","across","across = через.","Студенти перейшли міст."),
c("She ran ___ the stairs.","up","through","since","up the stairs = сходами вгору.","Вона побігла сходами вгору."),
o("Він вийшов із кімнати.","He went out of the room.","out of = з.")
]);
X('a2-vp',[
c("She decided ___ a new job.","to find","finding","find","decide + to + дієслово.","Вона вирішила знайти нову роботу."),
w("We enjoy ___ (walk) in the forest.","walking","enjoy + -ing.","Нам подобається гуляти лісом."),
c("I can ___ a bike.","ride","to ride","riding","Після can — V1.","Я вмію їздити на велосипеді."),
o("Він сподівається отримати грант.","He hopes to get a grant.","hope + to + дієслово.")
]);
X('a2-conj',[
c("Wait here ___ I come back.","until","while","because","until = доки.","Зачекайте тут, доки я повернуся."),
w("I'll call you ___ I arrive. (when / while)","when","У часових реченнях про майбутнє: when + Present Simple.","Я зателефоную тобі, коли приїду."),
c("He was listening to music ___ he was working.","while","after","until","Одночасні дії: while.","Він слухав музику, поки працював."),
o("Перш ніж піти, вимкніть світло.","Before you leave, turn off the light.","before + Present Simple.")
]);
X('a2-future',[
c("I think it ___ rain tomorrow.","will","is going","does","Прогноз: will.","Думаю, завтра піде дощ."),
w("We ___ (go) to the sea next month. (квитки вже куплені)",["are going to go","are going"],"План: be going to.","Наступного місяця ми їдемо до моря."),
c("Don't worry. I ___ help you.","will","am going","are going to","Спонтанне рішення: will.","Не хвилюйтеся. Я вам допоможу."),
o("Він збирається вивчати геодезію.","He is going to study geodesy.","be going to + дієслово.")
]);
X('a2-cond1',[
c("If I ___ time, I will visit you.","have","will have","had","if + Present Simple.","Якщо матиму час, я тебе відвідаю."),
w("If it is sunny, we ___ (go) for a walk.",["will go","'ll go"],"will + V1.","Якщо буде сонячно, ми підемо гуляти."),
c("She will be late if she ___ the bus.","misses","will miss","missed","if + Present Simple.","Вона запізниться, якщо проґавить автобус."),
o("Якщо ти запитаєш, він допоможе.","If you ask, he will help.","If + Present, will + V1.")
]);
X('a2-pp',[
c("We ___ never seen snow.","have","has","are","З we — have.","Ми ніколи не бачили снігу."),
w("She has ___ (visit) three countries.","visited","has + V3.","Вона відвідала три країни."),
c("Have you ___ my message?","received","receive","receiving","have + V3.","Ви отримали моє повідомлення?"),
o("Він уже написав звіт.","He has already written the report.","has + V3.")
]);
X('a2-ppfs',[
c("My brother has studied here ___ two years.","for","since","ago","Період часу: for.","Мій брат навчається тут два роки."),
w("I have lived here ___ 2018. (for / since)","since","Точка відліку: since.","Я живу тут із 2018 року."),
c("Has he called you ___?","yet","ago","since","У питаннях — yet.","Він уже тобі телефонував?"),
o("Вони ще не приїхали.","They haven't arrived yet.","yet — у запереченні та питанні.")
]);
X('a2-qtense',[
c("___ he working now?","Is","Does","Did","Present Continuous: Is he working?","Він зараз працює?"),
w("___ they visit the museum last week? (Did / Do)",["Did","did"],"Past Simple: Did.","Вони відвідали музей минулого тижня?"),
c("What ___ you going to do tomorrow?","are","do","will","be going to: are.","Що ти збираєшся робити завтра?"),
o("Скільки ви тут працюєте?","How long have you worked here?","Present Perfect: How long have you + V3?")
]);
X('a2-tid',[
c("Який це час? — She has lived here for ten years.","Present Perfect","Past Simple","Present Simple","have/has + V3 → Present Perfect.","Який це час? — Вона живе тут десять років."),
c("Який це час? — They are going to travel.","Future","Past Simple","Present Perfect","be going to виражає майбутнє.","Який це час? — Вони збираються подорожувати."),
w("Який це час? — I am studying now. Present ___ (одне слово)",["Continuous","continuous"],"am + V-ing → Present Continuous.","Який це час? — Я зараз вчуся."),
o("Вона працювала вчора.","She worked yesterday.","Past Simple: V-ed.")
]);
X('a2-modal',[
c("You ___ smoke here. It is dangerous.","mustn't","don't have to","should","Заборона: mustn't.","Тут не можна курити. Це небезпечно."),
w("I ___ get up early tomorrow. (have to)","have to","З I: have to.","Мені завтра треба вставати рано."),
c("You ___ see a doctor. You look ill.","should","mustn't","have","Порада: should.","Тобі слід піти до лікаря. Ти виглядаєш хворим."),
o("Мені треба йти.","I have to go.","have to + дієслово.")
]);
X('a2-request',[
c("___ I borrow your pen?","Can","Shall","Would","Просимо дозволу: Can / May.","Можна позичити вашу ручку?"),
w("Would you ___ some coffee? (like)","like","Would you like…? — пропозиція.","Чи хотіли б ви кави?"),
c("Let's ___ a taxi.","take","taking","to take","Let's + V1.","Візьмімо таксі."),
o("Давайте почнемо.","Let's start.","Let's + дієслово.")
]);
X('a2-adv',[
c("He runs ___ than me.","faster","fast","fastest","Порівняння: faster.","Він бігає швидше за мене."),
w("She sings ___. (beautiful)","beautifully","Прислівник: beautiful → beautifully.","Вона гарно співає."),
c("This soup is ___ hot to eat.","too","enough","very","too hot = занадто гарячий.","Цей суп занадто гарячий, щоб його їсти."),
o("Вона говорить занадто швидко.","She speaks too fast.","too + прислівник.")
]);
X('a2-freq',[
c("I ___ go to the cinema on Fridays. (usually)","usually","usual","am usually","Usually стоїть перед дієсловом.","Я зазвичай ходжу в кіно по п'ятницях."),
w("They are ___ at home on Sunday. (always)","always","always після be.","По неділях вони завжди вдома."),
c("He ___ eats breakfast.","rarely","rare","is rarely","rarely стоїть перед дієсловом.","Він рідко снідає."),
o("Він часто буває тут.","He is often here.","often стоїть після be.")
]);

/* replace duplicates */
R('a2-spell',1,c("My friend ___ to school by train.","goes","gos","goies","go → goes: після o додаємо -es.","Мій друг їздить до школи потягом."));
R('a2-count',1,c("There aren't ___ students today.","many","much","little","Students — злічуване: many.","Сьогодні мало студентів."));
R('a2-count',4,c("I have ___ questions about the task. (кілька)","a few","a little","much","Злічуване у ствердженні: a few.","У мене кілька запитань щодо завдання."));
R('a2-request',2,c("___ you like to sit down?","Would","Shall","Could","Ввічлива пропозиція: Would you like…?","Чи хотіли б ви сісти?"));
/* ===== B1 ===== */
X('b1-ppps',[
c("She ___ her keys, so she can't get in.","has lost","was losing","has losing","Present Perfect: a result now. — результат зараз.","Вона загубила ключі, тому не може зайти."),
c("We ___ to the lab last Monday.","went","have gone","have been going","Finished time (last Monday) → Past Simple. — завершений час.","Минулого понеділка ми ходили до лабораторії."),
w("I ___ (never / see) such a big glacier.",["have never seen","haven't ever seen"],"Life experience → Present Perfect. — досвід.","Я ніколи не бачив такого великого льодовика."),
o("Ми вже закінчили звіт.","We have already finished the report.","Present Perfect + already.")
]);
X('b1-ppc',[
c("Her eyes are red. She ___.","has been crying","will cry","is cry","Present Perfect Continuous: a visible result. — видимий результат.","У неї червоні очі. Вона плакала."),
c("We ___ on this project since March.","have been working","are working","worked","since + Present Perfect Continuous. — з березня.","Ми працюємо над цим проєктом із березня."),
w("It ___ (snow) all day. Look at the road!","has been snowing","An activity up to now. — дія до цього часу.","Цілий день іде сніг. Подивіться на дорогу!"),
o("Я вчуся тут уже два роки.","I have been studying here for two years.","for + період.")
]);
X('b1-pcps',[
c("I ___ the office at six and went home.","left","was leaving","have left","A short finished action → Past Simple. — коротка завершена дія.","Я вийшов з офісу о шостій і пішов додому."),
c("They ___ the data when the system crashed.","were processing","processed","process","A longer action interrupted → Past Continuous. — довша дія перервана.","Вони обробляли дані, коли система впала."),
w("He ___ (walk) home when it started to rain.","was walking","Longer action in progress. — тривала дія.","Він ішов додому, коли почався дощ."),
o("Вона готувала, коли я зайшов.","She was cooking when I came in.","was cooking — процес; came in — коротка дія.")
]);
X('b1-pastperf',[
c("When I got to the station, the train ___.","had already left","has already left","is already leaving","The earlier action → Past Perfect. — раніша дія.","Коли я прийшов на вокзал, потяг уже поїхав."),
c("She was upset because she ___ the exam.","had failed","has failed","is failing","The reason came before the feeling. — причина раніша.","Вона засмутилася, бо провалила іспит."),
w("They ___ (not / finish) the survey before the rain began.",["had not finished","hadn't finished"],"before + Past Perfect. — раніше за інше.","Вони не закінчили зйомку до початку дощу."),
o("Він сказав, що вже бачив цей фільм.","He said he had already seen the film.","Past Perfect у непрямій мові.")
]);
X('b1-fut',[
c("Look at the sky! It ___ rain.","is going to","would","is","Evidence now → going to. — є ознаки зараз.","Подивіться на небо! Піде дощ."),
c("We ___ dinner with the Kovalenkos on Saturday. We've booked a table.","are having","had","will having","An arrangement → Present Continuous. — домовленість.","У суботу ми вечеряємо з Коваленками. Ми забронювали столик."),
w("The conference ___ (start) at nine tomorrow. (timetable)","starts","A timetable → Present Simple. — розклад.","Конференція починається завтра о дев'ятій."),
o("Я збираюся купити новий ноутбук.","I am going to buy a new laptop.","be going to — намір.")
]);
X('b1-modals',[
c("You ___ park here. It's not allowed.","can't","don't have to","needn't","Prohibition → can't / mustn't. — заборона.","Тут не можна паркуватися."),
c("She ___ be at work. I saw her car outside.","must","can't","needn't","Strong deduction → must. — упевнене припущення.","Вона, мабуть, на роботі. Я бачив її авто надворі."),
w("You ___ see a doctor about that cough. (порада)","should","Advice → should. — порада.","Тобі слід піти до лікаря через цей кашель."),
o("Вони, можливо, вже вдома.","They might be at home already.","might + be = можливо.")
]);
X('b1-able',[
c("I ___ open the door. It was locked.","couldn't","can't","didn't can","Past inability → couldn't. — минула нездатність.","Я не зміг відчинити двері. Вони були замкнені."),
c("She ___ finish the report by Friday. She worked all night.","was able to","could","can","One specific success → was able to. — один конкретний успіх.","Вона змогла закінчити звіт до п'ятниці. Вона працювала всю ніч."),
w("We ___ (be able to) see the mountains yesterday.","were able to","Past + be able to.","Учора ми змогли побачити гори."),
o("Ти зможеш прийти завтра?","Will you be able to come tomorrow?","will be able to — майбутнє.")
]);
X('b1-used',[
c("He ___ live in Odesa, but now he lives in Kyiv.","used to","is used to","would used","Past habit/state → used to. — минула звичка.","Він жив в Одесі, але тепер живе в Києві."),
c("I am not used ___ early.","to getting up","to get up","getting up","be used to + -ing. — звикнути.","Я не звик вставати рано."),
w("We ___ (use) to go to the lake every Sunday.","used","used to + V1.","Ми щонеділі їздили на озеро."),
o("Вона звикла працювати вночі.","She is used to working at night.","be used to + -ing.")
]);
X('b1-cond',[
c("If you ___ the button, the light turns on.","press","will press","pressed","Zero conditional: if + Present, Present. — загальна істина.","Якщо натиснути кнопку, світло вмикається."),
c("If I were you, I ___ the offer.","would accept","will accept","accepted","Second conditional: would + V1. — нереальна умова.","На твоєму місці я б прийняв пропозицію."),
w("If she ___ (have) more money, she would buy a car.","had","Second conditional: if + Past. — нереальна умова.","Якби в неї було більше грошей, вона купила б машину."),
o("Якщо будете поспішати, ви встигнете.","If you hurry, you will make it.","First conditional: if + Present, will + V1.")
]);
R('b1-cond',0,c("If I ___ more time, I would travel more.","had","have","will have","Second conditional: if + Past Simple. — нереальна умова.","Якби в мене було більше часу, я б більше подорожував."));
X('b1-passive',[
c("The house ___ in 1900.","was built","is built","built","Past passive: was + V3. — пасив минулого.","Будинок побудували в 1900 році."),
c("Ukrainian ___ in this region.","is spoken","speaks","is speaking","Present passive: is + V3. — пасив теперішнього.","У цьому регіоні розмовляють українською."),
w("The letters ___ (send) yesterday.","were sent","were + V3.","Листи надіслали вчора."),
o("Ці дані зібрали студенти.","These data were collected by students.","Passive: were + V3 + by.")
]);
X('b1-pass2',[
c("The bridge is going to ___ next year.","be repaired","repaired","being repaired","be going to + be + V3. — майбутній пасив.","Міст відремонтують наступного року."),
c("The data have ___ checked twice.","been","be","being","have been + V3. — пасив Perfect.","Дані перевірили двічі."),
w("The samples ___ (must / analyse) in the lab.",["must be analysed","must be analyzed"],"modal + be + V3. — модальний пасив.","Зразки мають бути проаналізовані в лабораторії."),
o("Цю помилку потрібно виправити.","This mistake must be corrected.","must be + V3.")
]);
X('b1-rel',[
c("The man ___ phoned you is waiting.","who","which","where","who for people. — who для людей.","Чоловік, який вам телефонував, чекає."),
c("The map ___ you need is in my bag.","that","who","whose","that for things. — that для речей.","Мапа, яка вам потрібна, у моїй сумці."),
w("That is the student ___ project won the prize. (чий)","whose","whose = чий.","Це студент, чий проєкт здобув приз."),
o("Це місто, де я народився.","This is the city where I was born.","where — для місця.")
]);
X('b1-nrel',[
c("The lecture, ___ lasted two hours, was very interesting.","which","that","who","Non-defining clauses use which, not that. — не that.","Лекція, яка тривала дві години, була цікавою."),
c("Dr Ivanenko, ___ I met yesterday, is a geologist.","whom","which","whose","whom = якого (відносно людини).","Доктор Іваненко, з яким я познайомився вчора, — геолог."),
w("My laptop, ___ is two years old, still works. (який)","which","Non-defining about a thing: which. — про річ.","Мій ноутбук, якому два роки, досі працює."),
o("Київ, який є столицею, дуже великий.","Kyiv, which is the capital, is very big.","Коми з обох боків.")
]);
X('b1-gi',[
c("She avoided ___ the question.","answering","to answer","answer","avoid + -ing. — уникати.","Вона уникала відповіді на це питання."),
c("We agreed ___ the data tomorrow.","to check","checking","check","agree + to. — погодитися.","Ми погодилися перевірити дані завтра."),
w("He promised ___ (help) us.","to help","promise + to + V1. — пообіцяти.","Він пообіцяв нам допомогти."),
o("Вона відмовилася допомагати.","She refused to help.","refuse + to + V1.")
]);
X('b1-causobj',[
c("My boss made me ___ overtime.","work","to work","working","make + object + V1. — змусити.","Начальник змусив мене працювати понаднормово."),
c("They allowed me ___ the lab.","to use","use","using","allow + object + to. — дозволити.","Мені дозволили користуватися лабораторією."),
w("She asked me ___ (wait) outside.","to wait","ask + object + to.","Вона попросила мене зачекати надворі."),
o("Він змусив нас переписати текст.","He made us rewrite the text.","make + obj + V1.")
]);
X('b1-vp2',[
c("She is interested ___ remote sensing.","in","on","at","interested in. — цікавитися.","Вона цікавиться дистанційним зондуванням."),
c("We insisted ___ checking the data.","on","in","for","insist on + -ing. — наполягати.","Ми наполягли на перевірці даних."),
w("He is afraid ___ flying. (of)","of","afraid of. — боятися.","Він боїться літати."),
o("Вона запропонувала піти раніше.","She suggested leaving early.","suggest + -ing.")
]);
X('b1-rep',[
c("“I live in Lviv,” he said. → He said he ___ in Lviv.","lived","will live","has lived","Backshift: Present → Past. — зсув часу.","Він сказав, що живе у Львові."),
c("“Did you see it?” → She asked if I ___ it.","had seen","would see","am seeing","Past Simple → Past Perfect. — зсув часу.","Вона запитала, чи я це бачив."),
w("“I am working.” → He said he ___ working.","was","am → was.","Він сказав, що працює."),
o("Він сказав, що зателефонує наступного дня.","He said he would call the next day.","will → would; tomorrow → the next day.")
]);
X('b1-repcmd',[
c("“Sit down.” → He told me ___.","to sit down","sit down","that sit down","tell + object + to + V1.","Він сказав мені сісти."),
c("“Don't touch it.” → She told us ___ it.","not to touch","to not touch","don't touch","not to + V1. — заборона.","Вона сказала нам не торкатися цього."),
w("“Could you wait?” → She asked me ___ (wait).","to wait","ask + object + to.","Вона попросила мене зачекати."),
o("Він порадив мені відпочити.","He advised me to rest.","advise + object + to.")
]);
X('b1-embq',[
c("Do you know when ___?","the lecture starts","does the lecture start","starts the lecture","Indirect question: normal word order. — прямий порядок слів.","Ви знаєте, коли починається лекція?"),
c("I wonder what ___.","he wants","does he want","wants he","No do/does in an indirect question. — без do/does.","Цікаво, чого він хоче."),
w("Can you tell me ___ the library is? (де)","where","where + прямий порядок.","Ви можете сказати, де бібліотека?"),
o("Я не знаю, скільки це коштує.","I don't know how much it costs.","how much it costs — прямий порядок.")
]);
X('b1-prepq',[
c("Who ___ the window? (Someone opened it.)","opened","did open","has opening","Subject question: no did. — питання до підмета.","Хто відчинив вікно?"),
c("Who did you give the book ___?","to","at","for","The preposition stays at the end. — прийменник наприкінці.","Кому ви дали цю книжку?"),
w("What are you looking ___? (на що)","at","look at.","На що ви дивитеся?"),
o("Про що ви думаєте?","What are you thinking about?","Прийменник наприкінці.")
]);
X('b1-tags',[
c("She lives in Kyiv, ___?","doesn't she","isn't she","does she","Positive → negative tag. — ствердження → заперечний хвіст.","Вона живе в Києві, чи не так?"),
c("You haven't seen it, ___?","have you","haven't you","do you","Negative → positive tag. — заперечення → ствердний хвіст.","Ви цього не бачили, так?"),
w("They are late, ___ they? (aren't)","aren't","Positive → negative: aren't they.","Вони запізнилися, чи не так?"),
o("Ви ж студент, правда?","You are a student, aren't you?","Tag: aren't you.")
]);
X('b1-partadj',[
c("I was ___ because the film was so long.","bored","boring","bore","Feeling → -ed. — почуття → -ed.","Мені було нудно, бо фільм був дуже довгий."),
c("It was a very ___ experience.","interesting","interested","interest","Thing → -ing. — річ → -ing.","Це був дуже цікавий досвід."),
w("We were ___ (shock) by the news.","shocked","A feeling → -ed.","Ми були шоковані новиною."),
o("Вона була розчарована результатом.","She was disappointed by the result.","Feeling → -ed.")
]);
X('b1-sosuch',[
c("It was ___ a long journey that we were exhausted.","such","so","too","such + a + adj + noun.","Це була така довга подорож, що ми були виснажені."),
c("The lecture was ___ boring that I fell asleep.","so","such","too","so + adjective.","Лекція була така нудна, що я заснув."),
w("The box is ___ heavy to carry. (занадто)","too","too = занадто.","Ця коробка занадто важка, щоб її нести."),
o("Він говорить досить чітко.","He speaks clearly enough.","adverb + enough.")
]);
X('b1-rather',[
c("I'd rather ___ tea than coffee.","drink","to drink","drinking","would rather + V1. — краще б.","Я б краще випив чаю, ніж кави."),
c("You'd better ___ the instructions.","read","to read","reading","had better + V1. — краще б.","Тобі краще прочитати інструкції."),
w("I prefer tea ___ coffee. (to)","to","prefer X to Y.","Я віддаю перевагу чаю, а не каві."),
o("Нам краще піти зараз.","We had better leave now.","had better + V1.")
]);
X('b1-agree',[
c("I have never been to Rome. — ___ have I.","Neither","So","Nor am","Negative agreement: Neither + auxiliary. — заперечна згода.","Я ніколи не був у Римі. — Я теж."),
c("She works hard. — So ___ he.","does","is","do","So + auxiliary + subject. — позитивна згода.","Вона наполегливо працює. — Він теж."),
w("I didn't enjoy it. — Neither ___ I. (did)","did","Neither + did + I.","Мені це не сподобалося. — Мені теж."),
o("Я теж не знаю.","Neither do I.","Neither + do + I.")
]);
X('b1-cmp',[
c("This lake is not ___ deep as that one.","as","more","so much","not as … as. — не такий… як.","Це озеро не таке глибоке, як те."),
c("The ___ the weather, the better the survey.","clearer","clear","clearest","the + comparative, the + comparative. — чим…, тим….","Чим ясніша погода, тим краща зйомка."),
w("This route is ___ (long) than the old one.","longer","comparative. — порівняльний ступінь.","Цей маршрут довший за старий."),
o("Це найдовша річка в країні.","It is the longest river in the country.","the + superlative.")
]);
X('b1-art2',[
c("He is ___ engineer.","an","a","the","Vowel sound → an. — голосний звук.","Він інженер."),
c("___ Carpathians are in the west of Ukraine.","The","A","An","Mountain ranges take the. — гірські хребти з the.","Карпати розташовані на заході України."),
w("She plays ___ guitar. (the)","the","play the + instrument.","Вона грає на гітарі."),
o("Я люблю музику.","I like music.","General idea: no article. — загальне поняття: без артикля.")
]);
X('b1-uncount',[
c("Could you give me ___ information?","some","an","many","Uncountable: some. — незлічуване.","Не могли б ви дати мені інформацію?"),
c("We have ___ furniture in the office.","little","few","many","Uncountable: little. — незлічуване.","В офісі мало меблів."),
w("Two ___ of paper, please. (аркуші)","sheets","sheets of paper.","Два аркуші паперу, будь ласка."),
o("Це корисна порада.","This is a useful piece of advice.","a piece of advice.")
]);
X('b1-quant',[
c("___ of my friends live in Kyiv. (the majority)","Most","Much","Every","Most + plural. — більшість.","Більшість моїх друзів живе в Києві."),
c("I know ___ people here. (almost nobody)","few","a few","little","few = майже немає.","Я знаю тут мало людей."),
w("___ of the students passed. (жоден)",["None","none"],"None of + plural.","Жоден зі студентів не склав."),
o("Обидві відповіді правильні.","Both answers are correct.","both + plural.")
]);
X('b1-phr1',[
c("The plane ___ at six.","took off","took out","took up","take off = злетіти.","Літак злетів о шостій."),
c("She ___ a new hobby last year.","took up","took in","took off","take up = почати займатися.","Торік вона почала нове хобі."),
w("Please fill ___ this form. (in)","in","fill in = заповнити.","Заповніть, будь ласка, цю форму."),
o("Вони відмовилися від ідеї.","They gave up the idea.","give up = відмовитися.")
]);
X('b1-phr2',[
c("Don't forget to ___ the form.","fill it in","fill in it","fill on it","Separable: the pronoun goes in the middle. — займенник усередині.","Не забудь його заповнити."),
c("I ran ___ an old friend in the street.","into","out","up","run into = випадково зустріти.","Я випадково зустрів старого друга на вулиці."),
w("The meeting was called ___. (cancelled) (off)","off","call off = скасувати.","Збори скасували."),
o("Вона підняла його.","She picked it up.","pick it up — займенник усередині.")
]);
R('b1-phr2',7,o("Він вимкнув світло.","He turned off the light.","turn off — роздільне дієслово."));
X('b1-stress',[
c("Where is the stress in photograph?","PHO-to-graph","pho-TO-graph","pho-to-GRAPH","photograph: stress on the first syllable. — наголос на першому складі.","Де наголос у слові photograph?"),
c("Which word has a silent h?","hour","house","hat","hour /ˈaʊə/ — h is silent. — h не читається.","У якому слові h не читається?"),
w("The silent letter in «island» is ___. (one letter)",["s","S"],"island /ˈaɪlənd/.","Німа літера в слові «island» — це …"),
o("Вона знає цю відповідь.","She knows the answer.","k у know не читається.")
]);
X('b1-wf1',[
c("She is a good ___. (teach)","teacher","teaching","taught","-er forms the person. — -er для людини.","Вона гарний вчитель."),
c("The result was ___. (opposite of expected)","unexpected","disexpected","inexpected","un- + adjective.","Результат був несподіваним."),
w("It is a ___ (use) tool.","useful","use + -ful.","Це корисний інструмент."),
o("Він дуже уважний.","He is very careful.","care + -ful.")
]);
X('b1-punct',[
c("Which sentence is correct?","I have a pen, a pencil and a ruler.","I have a pen a pencil, and a ruler.","I have, a pen a pencil and a ruler.","Items in a list are separated by commas. — перелік через коми.","Яке речення правильне?"),
c("Which sentence is correct?","It's a long road, but it's beautiful.","Its a long road but, it's beautiful.","It's a long road. but it's beautiful.","A comma goes before but; it's = it is. — кома перед but.","Яке речення правильне?"),
w("___ raining. (It is, short form)",["It's","it's"],"It's = it is.","Іде дощ."),
o("Це книжка Анни.","This is Anna's book.","Apostrophe + s.")
]);
X('b1-num',[
c("How do you read 2.75?","two point seven five","two comma seventy-five","two point seventy-five","After the point we read each digit. — після крапки кожна цифра окремо.","Як читається 2.75?"),
c("How do you say 1/2?","a half","one second","half one","1/2 = a half.","Як сказати 1/2?"),
w("30% = thirty ___ cent.","per","per cent = відсоток.","30% = тридцять відсотків."),
o("Площа становить п'ять гектарів.","The area is five hectares.","hectares — гектари.")
]);
X('b1-timeprep',[
c("We stayed there ___ three days.","for","during","while","for + період. — тривалість.","Ми пробули там три дні."),
c("I'll be back ___ five o'clock.","by","until","for","by = не пізніше. — до (терміну).","Я повернуся до п'ятої."),
w("She fell asleep ___ the film. (під час)","during","during + noun.","Вона заснула під час фільму."),
o("Ми прийшли вчасно.","We arrived on time.","on time = вчасно.")
]);
X('b1-linkers',[
c("___ he was tired, he finished the work.","Although","Despite","Because","Although + clause. — Although + речення.","Хоча він був утомлений, він закінчив роботу."),
c("We were late ___ the traffic.","because of","because","although","because of + noun. — через.","Ми запізнилися через затор."),
w("She is smart. ___, she is lazy. (одне слово)",["However","however"],"However = проте.","Вона розумна. Проте вона ледача."),
o("Він добре вчиться, але мало відпочиває.","He studies well, but he rests little.","but — контраст.")
]);
/* ===== B2 ===== */
X('b2-wish',[
c("I wish I ___ to the meeting yesterday. (I didn't go)","had gone","went","would go","A wish about the past → Past Perfect. — жаль про минуле.","Шкода, що я вчора не пішов на збори."),
c("She wishes he ___ so loudly. (it annoys her)","wouldn't talk","didn't talked","hasn't talked","wish + would for annoying habits. — роздратування.","Вона хоче, щоб він не розмовляв так голосно."),
w("If only I ___ (have) a drone now!","had","If only + Past Simple: a wish about now. — бажання щодо теперішнього.","Якби в мене зараз був дрон!"),
o("Шкода, що ми не прийшли раніше.","I wish we had come earlier.","wish + Past Perfect.")
]);
X('b2-perfect',[
c("By the time you arrive, we ___ the survey.","will have completed","completed","completing","by the time → Future Perfect. — Future Perfect.","Поки ви приїдете, ми завершимо зйомку."),
c("At noon tomorrow I ___ in the field.","will be working","worked","working","Future Continuous: in progress at a time. — дія в процесі.","Завтра опівдні я працюватиму в полі."),
w("She ___ (live) here for ten years by June.",["will have lived","will have been living"],"Future Perfect with a period. — Future Perfect.","До червня вона житиме тут десять років."),
o("Цього разу наступного тижня я буду летіти.","This time next week I will be flying.","Future Continuous.")
]);
X('b2-cond3',[
c("If I ___ the instructions, I wouldn't have made the mistake.","had read","read","would read","Third conditional: if + Past Perfect. — третя умова.","Якби я прочитав інструкцію, я б не зробив помилки."),
c("If he ___ earlier, he would be here now.","had left","left","would leave","Mixed conditional: past condition, present result. — мішана умова.","Якби він вийшов раніше, він був би тут зараз."),
w("They would have won if they ___ (play) better.","had played","if + Past Perfect.","Вони б виграли, якби грали краще."),
o("Якби вона запитала, ми б допомогли.","If she had asked, we would have helped.","Third conditional.")
]);
X('b2-passive2',[
c("It ___ that the dam will be repaired.","is reported","reports","is reporting","It is reported that… — impersonal passive. — безособовий пасив.","Повідомляється, що дамбу відремонтують."),
c("We ___ our flat painted last month.","had","made","did","have something done — causative. — каузатив.","Минулого місяця нам пофарбували квартиру."),
w("The map is believed ___ (draw) in 1850.","to have been drawn","to have been + V3. — перфектний пасивний інфінітив.","Вважається, що карту накреслили в 1850 році."),
o("Кажуть, що йому п'ятдесят років.","He is said to be fifty.","is said to + V1.")
]);
X('b2-passinf',[
c("The report needs ___ today.","to be finished","finishing to be","being finish","need + to be + V3. — потрібно виконати.","Звіт треба закінчити сьогодні."),
c("I remember ___ the answer by my teacher at school.","being told","to be told","telling","remember + being + V3. — пам'ятати, що тобі казали.","Я пам'ятаю, як мені казали відповідь у школі."),
w("The map seems ___ (update) recently.","to have been updated","to have been + V3.","Здається, мапу нещодавно оновили."),
o("Вони не люблять, коли їх перебивають.","They don't like being interrupted.","being + V3.")
]);
X('b2-ptc',[
c("___ the report, he sent it to the supervisor.","Having written","Writing","Written","Having + V3: an earlier action. — раніша дія.","Написавши звіт, він надіслав його керівникові."),
c("___ by drones, the images are very sharp.","Taken","Taking","Take","A passive participle. — пасивний дієприкметник.","Зроблені дронами, зображення дуже чіткі."),
w("___ (walk) in the forest, we saw a deer.","Walking","Active participle: same subject. — активний дієприкметник.","Гуляючи лісом, ми побачили оленя."),
o("Не знаючи шляху, вони зупинилися.","Not knowing the way, they stopped.","Not + -ing.")
]);
X('b2-rv',[
c("She admitted ___ the file.","deleting","to delete","delete","admit + -ing. — зізнатися.","Вона зізналася, що видалила файл."),
c("He threatened ___ the project.","to leave","leaving","leave","threaten + to. — пригрозити.","Він пригрозив залишити проєкт."),
w("She insisted ___ paying for dinner. (on)","on","insist on + -ing. — наполягати.","Вона наполягла на тому, щоб заплатити за вечерю."),
o("Вона запропонувала перевірити дані.","She suggested checking the data.","suggest + -ing.")
]);
X('b2-rel2',[
c("The report, ___ was published last year, is still relevant.","which","that","what","Non-defining: which. — не that.","Звіт, що вийшов торік, досі актуальний."),
c("The team ___ the survey is from Lviv. (who are conducting)","conducting","conducted","is conducting","Reduced active clause. — скорочений зворот.","Команда, що проводить зйомку, зі Львова."),
w("The reason ___ he left is unknown. (why)","why","the reason why.","Причина, чому він пішов, невідома."),
o("Це місто, з яким я пов'язаний.","This is the city with which I am connected.","Formal: preposition + which.")
]);
X('b2-link',[
c("The method is accurate. ___, it is expensive.","However","Therefore","Moreover","Contrast → however. — контраст.","Метод точний. Однак він дорогий."),
c("___ the fog, the flight went ahead.","In spite of","Because of","Due to","Contrast with a noun. — контраст з іменником.","Незважаючи на туман, політ відбувся."),
w("The results were clear; ___, we published them. (therefore)",["therefore","consequently","so"],"Result → therefore. — наслідок.","Результати були чіткі; тому ми їх опублікували."),
o("Крім того, метод швидкий.","Moreover, the method is fast.","Moreover — addition. — додавання.")
]);
X('b2-geo-art',[
c("___ Alps are popular for skiing.","The","A","An","Mountain ranges take the. — гірські хребти з the.","Альпи популярні для катання на лижах."),
c("She studied in ___ United States.","the","a","an","Names with United / Republic take the. — з the.","Вона навчалася в Сполучених Штатах."),
w("Everest is in ___ Himalayas. (the)","the","Mountain ranges take the.","Еверест розташований у Гімалаях."),
o("Дунай тече через Європу.","The Danube flows through Europe.","Rivers take the. — річки з the.")
]);
X('b2-modalperf',[
c("He ___ the exam. He didn't study at all.","can't have passed","mustn't pass","should pass","can't have + V3: impossible in the past. — неможливо в минулому.","Він не міг скласти іспит. Він зовсім не вчився."),
c("You ___ come with us, but you decided to stay.","could have","can have","must have","could have = a possibility not used. — можливість, яку не використали.","Ти міг піти з нами, але вирішив лишитися."),
w("We ___ (should / start) earlier. Now we are late.","should have started","should have + V3. — слід було.","Нам слід було почати раніше. Тепер ми запізнилися."),
o("Вони, мабуть, забули про зустріч.","They must have forgotten about the meeting.","must have + V3. — напевно.")
]);
X('b2-prob',[
c("She ___ be at home. Her car is gone.","can't","must","needn't","Her car is gone → logically she is not at home. — машини немає, отже вдома її нема.","Її не може бути вдома. Її машини немає."),
c("The signal ___ have been lost during the storm.","may","can","needn't","may have + V3 = possibly. — можливо.","Сигнал, можливо, втратився під час шторму."),
w("He ___ have forgotten. He never forgets. (can't)","can't","can't have + V3. — не міг.","Він не міг забути. Він ніколи не забуває."),
o("Вони, мабуть, уже приїхали.","They must have arrived already.","must have + V3.")
]);
X('b2-gi2',[
c("He could not stop and went on ___ about his research for an hour.","talking","to talk","talk","go on + -ing = continue. — продовжувати.","Він ще годину розповідав про своє дослідження."),
c("I forgot ___ the door, so it was open all night.","to lock","locking","lock","forget + to = not do. — забути зробити.","Я забув замкнути двері, тому вони були відчинені всю ніч."),
w("I will never forget ___ (see) the glacier.","seeing","forget + -ing = a memory. — пам'ятати.","Я ніколи не забуду, як бачив льодовик."),
o("Я пам'ятаю, як зустрічав його.","I remember meeting him.","remember + -ing.")
]);
X('b2-condalt',[
c("___ you finish by five, we cannot start tomorrow.","Unless","Provided","In case","Unless = if not. — якщо не.","Якщо ви не закінчите до п'ятої, ми не зможемо почати завтра."),
c("I'll lend you the book ___ you return it.","provided that","unless","so that","provided that = on condition that. — за умови.","Я позичу тобі книжку за умови, що ти її повернеш."),
w("Write it down ___ you forget it. (на випадок)","in case","in case = на випадок.","Запишіть це на випадок, якщо забудете."),
o("Він зробив копію, щоб не втратити дані.","He made a copy so that he wouldn't lose the data.","so that + would.")
]);
X('b2-comp2',[
c("This is ___ the most useful book on the topic.","by far","far more","very","by far + superlative. — безперечно.","Це безперечно найкорисніша книжка з теми."),
c("The new sensor is nowhere ___ as accurate as the old one.","near","far","like","nowhere near as … as. — далеко не такий.","Новий сенсор далеко не такий точний, як старий."),
w("Prices are ___ higher this year. (a lot)",["far", "much", "way", "considerably", "significantly", "substantially"],"far / much + comparative. — набагато.","Ціни цього року набагато вищі."),
o("Кількість студентів зростає.","The number of students is growing.","The number of + is.")
]);
X('b2-emph',[
c("It was the supervisor ___ suggested the change.","who","what","which","Cleft: It was … who. — виділення.","Саме керівник запропонував цю зміну."),
c("Never ___ seen such a clear signal.","have I","I have","did I","Negative adverbial → inversion. — інверсія.","Я ніколи не бачив такого чіткого сигналу."),
w("What I need ___ more data. (is)","is","What I need is… — виділення.","Мені потрібно більше даних."),
o("Саме дрон знайшов цю ділянку.","It was the drone that found this area.","It was … that.")
]);
X('b2-futpast',[
c("I ___ call you, but I forgot.","was going to","will","am going to","was going to = intended. — збирався.","Я збирався тобі зателефонувати, але забув."),
c("The train was ___ leave when we arrived.","about to","about","going","was about to = very soon. — ось-ось.","Потяг ось-ось мав рушити, коли ми прийшли."),
w("He said he ___ (help) us the next day.","would help","Future in the past: would. — майбутнє в минулому.","Він сказав, що допоможе нам наступного дня."),
o("Вона збиралася їхати, коли зателефонували.","She was about to leave when the phone rang.","was about to.")
]);
X('b2-subj',[
c("The professor insists that he ___ present.","be","been","being","Subjunctive: base form. — підрядний спосіб.","Професор наполягає, щоб він був присутній."),
c("It is essential that she ___ the form today.","submit","submitting","submitted","Subjunctive: base form. — основа дієслова.","Важливо, щоб вона подала форму сьогодні."),
w("I suggest that he ___ (go) to the lab.","go","Subjunctive: base form.","Я пропоную, щоб він пішов до лабораторії."),
o("Якби я був на вашому місці, я б погодився.","If I were in your place, I would agree.","were for all persons.")
]);
X('b2-there',[
c("___ seem to be several problems with the sensor.","There","It","This","There seem to be + множина (several problems): There seem to be several problems… — є кілька проблем.","Здається, є проблема з сенсором."),
c("___ is likely that the project will be delayed.","It","There","That","It is likely that… — імовірно.","Імовірно, проєкт затримається."),
w("There ___ be a flood next week. (may)","may","There may be… — може бути.","Наступного тижня може бути повінь."),
o("Є ймовірність дощу.","There is a chance of rain.","There is a chance of…")
]);
X('b2-sva',[
c("Statistics ___ a difficult subject.","is","are","were","A field of study is singular. — наука в однині.","Статистика — складний предмет."),
c("Each of the students ___ a laptop.","has","have","are","Each is singular. — each в однині.","Кожен зі студентів має ноутбук."),
w("The number of samples ___ increased. (has / have)","has","The number of → singular. — the number of в однині.","Кількість зразків зросла."),
o("Кілька студентів були відсутні.","A number of students were absent.","A number of → plural. — a number of у множині.")
]);
X('b2-compnoun',[
c("The ___ was poor.","water quality","quality water","waters quality","Compound noun: modifier + head. — модифікатор + основне слово.","Якість води була низькою."),
c("We drove along a ___ road.","ten-kilometre","ten-kilometres","ten kilometre's","Singular in compound modifiers. — однина.","Ми їхали десятикілометровою дорогою."),
w("A report about a survey is a survey ___. (report)","report","survey report.","Звіт про зйомку — це survey report."),
o("Це база даних про ґрунти.","This is a soil database.","Compound noun: soil database.")
]);
X('b2-adj',[
c("Choose the correct order of adjectives:","a small old brown wooden box","a wooden brown old small box","a brown small wooden old box","Order: size – age – colour – material. — розмір – вік – колір – матеріал.","Яка фраза має правильний порядок прикметників?"),
c("Which phrase has the correct order?","a beautiful old stone bridge","a stone old beautiful bridge","a beautiful stone old bridge","Opinion – age – material. — оцінка – вік – матеріал.","Яка фраза має правильний порядок?"),
w("a ___ wooden table (small)","small","Size comes before material. — розмір перед матеріалом.","маленький дерев'яний стіл"),
o("Це старий кам'яний міст.","It is an old stone bridge.","Age – material.")
]);
X('b2-depprep',[
c("She is familiar ___ this method.","with","to","of","familiar with.","Вона знайома з цим методом."),
c("We rely ___ satellite data.","on","of","at","rely on.","Ми покладаємося на супутникові дані."),
w("This is similar ___ our earlier results. (to)","to","similar to.","Це схоже на наші попередні результати."),
o("Він не згоден з нами.","He disagrees with us.","disagree with.")
]);
X('b2-units',[
c("A slope of 5% is read: five ___.","per cent","percents","percentage","per cent. — відсотків.","Ухил 5% читається: п'ять відсотків."),
c("The area is 2 km². We say: two ___ kilometres.","square","squared","square's","square kilometres. — квадратні кілометри.","Площа становить 2 км²."),
w("The scale is 1:500. We say: one to five ___. (hundred)","hundred","one to five hundred.","Масштаб 1:500."),
o("Висота становить сто двадцять метрів над рівнем моря.","The height is 120 metres above sea level.","above sea level.")
]);
X('b2-punct',[
c("Which sentence is correct?","The method, however, has limitations.","The method however has, limitations.","The method, however has limitations.","however in the middle: commas on both sides. — коми з обох боків.","Яке речення правильне?"),
c("Which phrase is correct?","a 10-metre pole","a 10-metres pole","a 10 metre's pole","Singular in compound modifier. — однина.","Яка фраза правильна?"),
w("We need three things: maps, tools ___ time. (and)","and","A list: and before the last item. — and перед останнім.","Нам потрібні три речі: мапи, інструменти й час."),
o("Дані, зібрані вчора, надійні.","The data collected yesterday are reliable.","Participle clause.")
]);
X('b2-phr2',[
c("The team has ___ a new method.","come up with","come up for","come up on","come up with = invent. — придумати.","Команда придумала новий метод."),
c("Researchers ___ the problem last year. (investigated)","looked into","looked up","looked after","look into = investigate. — вивчати.","Дослідники вивчали цю проблему торік."),
w("The author ___ up the main points. (sum)","sums","sum up = summarise. — підсумовувати.","Автор підсумовує основні пункти."),
o("Вони розробили метод.","They worked out a method.","work out = розробити.")
]);
X('b2-wf2',[
c("The ___ of the method was proved. (effective)","effectiveness","effectivity","effection","effective → effectiveness.","Ефективність методу була доведена."),
c("We need to ___ the data. (make simpler)","simplify","simplificate","simpl","-ify forms a verb. — -ify утворює дієслово.","Нам треба спростити дані."),
w("This task is ___ (possible). Nobody can do it.","impossible","im- + possible.","Це завдання неможливе. Ніхто не може його виконати."),
o("Це було неправильне розуміння.","It was a misunderstanding.","mis- + understanding.")
]);
X('b2-colloc',[
c("Which verb collocates with conclusion?","draw","do","say","draw a conclusion. — зробити висновок.","Яке дієслово поєднується зі словом conclusion?"),
c("Which verb collocates with decision?","make","do","say","make a decision. — ухвалити рішення.","Яке дієслово поєднується зі словом decision?"),
w("It is important to ___ attention to details. (pay)","pay","pay attention.","Важливо звертати увагу на деталі."),
o("Вони зробили висновок.","They drew a conclusion.","draw a conclusion.")
]);
/* ===== C1 ===== */
X('c1-ellipsis',[
c("Do you want the large map or the small ___?","one","it","that","one replaces a countable noun. — one замінює іменник.","Вам потрібна велика мапа чи мала?"),
c("She can join us, but he ___.","can't","doesn't","isn't","Ellipsis: repeat the auxiliary only. — лишаємо лише допоміжне.","Вона може приєднатися, але він не може."),
w("Will you come? — I'd love ___. (to)","to","Ellipsis after to. — еліпсис після to.","Ви прийдете? — З радістю."),
o("Я сподіваюся, що так.","I hope so.","so replaces a whole clause. — so замінює речення.")
]);
X('c1-hedge',[
c("The findings ___ a decline in soil quality.","point to","prove","show clearly","Hedged wording: point to. — обережне формулювання.","Висновки вказують на зниження якості ґрунтів."),
c("This ___ be due to sampling error.","may","does","is","A modal softens the claim. — модальне дієслово пом'якшує.","Це може бути пов'язано з похибкою вибірки."),
w("It ___ (appear) that the method is reliable.","appears","It appears that… — hedging.","Здається, метод надійний."),
o("Результати, схоже, підтверджують гіпотезу.","The results seem to support the hypothesis.","seem to — hedging.")
]);
X('c1-modalsadv',[
c("The project ___ to finish by June. (planned)","is due","is bound","is able","is due to = scheduled. — за планом.","Проєкт має завершитися до червня."),
c("He ___ have left already. His coat is gone.","must","needn't","can't","must have + V3 = deduction. — припущення.","Він, мабуть, уже пішов. Його пальта немає."),
w("The sensor ___ have failed; it was tested yesterday. (can't)","can't","can't have + V3 = impossible. — неможливо.","Сенсор не міг вийти з ладу: його перевіряли вчора."),
o("Це, мабуть, помилка.","This must be a mistake.","must + be.")
]);
X('c1-np',[
c("a ___ satellite image","high-resolution","high resolutions","high-resolutions","Compound modifier stays singular. — складний означник в однині.","знімок супутника високої роздільної здатності"),
c("the possibility ___ error","of","to","for","possibility of.","можливість помилки"),
w("the ability ___ detect change (to)","to","ability + to.","здатність виявляти зміни"),
o("Нестача даних ускладнила аналіз.","The lack of data complicated the analysis.","Noun phrase with of.")
]);
X('c1-nom',[
c("The ___ of the dam caused concern. (construct)","construction","constructing","construct","verb → noun. — дієслово → іменник.","Будівництво дамби викликало занепокоєння."),
c("Choose the more formal sentence:","The collapse of the bridge was investigated.","They investigated how the bridge collapsed.","Someone looked into why the bridge fell.","Nominalised = formal. — іменникова форма звучить формальніше.","Оберіть формальніше речення:"),
w("The ___ of data was slow. (collect)","collection","collect → collection.","Збір даних був повільним."),
o("Аналіз даних тривав місяць.","The analysis of the data took a month.","analyse → analysis.")
]);
X('c1-cond-adv',[
c("___ the storm, we would have finished.","But for","Because","Despite of","But for + noun = if it hadn't been for. — якби не.","Якби не шторм, ми б закінчили."),
c("___ the results be confirmed, the method would be adopted.","Should","Since","Unless","Inversion: Should + subject. — інверсія.","Якщо результати підтвердяться, метод буде прийнято."),
w("___ I known, I would have called. (Had)","Had","Inversion: Had + subject. — інверсія.","Якби я знав, я б зателефонував."),
o("Якби не ваша допомога, ми б не впоралися.","If it weren't for your help, we would not manage.","If it weren't for + noun.")
]);
X('c1-inv',[
c("Under no circumstances ___ the equipment be left unattended.","should","does","is","Negative adverbial → inversion. — заперечний прислівник → інверсія.","Ні за яких обставин не можна залишати обладнання без нагляду."),
c("Not until the data were checked ___ the error.","did we find","we found","found we","Not until → inversion. — інверсія.","Лише коли дані перевірили, ми знайшли помилку."),
w("Little ___ they know about the risk. (do)","do","Little + do + subject. — інверсія.","Вони майже не знають про ризик."),
o("Ніколи ще результати не були такими чіткими.","Never have the results been so clear.","Never + have + subject.")
]);
R('c1-inv',5,c("___ matters most is accuracy.","What","That","Which","Wh-cleft: What matters most is… — вираз «що найважливіше».","Найважливіша — це точність."));
X('c1-refverbs',[
c("The authors ___ that more research is needed. (a neutral verb)","note","claim","insist","A neutral reporting verb. — нейтральне дієслово.","Автори зазначають, що потрібні додаткові дослідження."),
c("Smith ___ that the model is flawed. (he argues that it is)","contends","denies","wonders","contend = argue. — стверджувати.","Сміт стверджує, що модель хибна."),
w("The study ___ (show) a clear trend.","shows","Present Simple for a source. — теперішній час для джерела.","Дослідження показує чітку тенденцію."),
o("Дослідники припускають, що причина — клімат.","The researchers suggest that the cause is climate.","suggest that.")
]);
X('c1-info',[
c("Equally significant ___ the costs of monitoring.","are","is","being","Fronting: the verb agrees with the subject after it. — дієслово узгоджується з підметом.","Не менш важливими є витрати на моніторинг."),
c("Which sentence is more natural?","We found a cave. The cave was dry.","We found the cave. A cave was dry.","A cave was dry. We found the cave.","Given → new: a first, the second. — спершу a, потім the.","Яке речення природніше?"),
w("Not least ___ the issue of funding. (be)","is","Not least + is.","Не в останню чергу — питання фінансування."),
o("Особливо цікавий вплив клімату.","Of particular interest is the effect of climate.","Of particular interest + is.")
]);
X('c1-cohesion',[
c("The method is cheap. ___, it is unreliable.","However","Furthermore","Therefore","Contrast. — контраст.","Метод дешевий. Проте він ненадійний."),
c("Two methods were tested. ___ was faster, but less accurate.","The former","Another","Both","the former = the first of two. — перший із двох.","Було перевірено два методи. Перший був швидший, але менш точний."),
w("As ___ above, the results are reliable. (mention)","mentioned","as mentioned above.","Як зазначено вище, результати надійні."),
o("У цьому відношенні метод кращий.","In this respect, the method is better.","In this respect.")
]);
X('c1-cleft',[
c("Erosion damaged the road. → It was erosion ___ damaged the road.","that","who","what","It-cleft: It was X that… — розщеплене речення.","Саме ерозія пошкодила дорогу."),
c("What the team needs ___ more time.","is","are","be","Wh-cleft + is. — What … is.","Команді потрібно більше часу."),
w("All we need ___ more data. (is)","is","All + is.","Усе, що нам потрібно, — більше даних."),
o("Саме дані показали зміни.","It was the data that showed the changes.","It-cleft.")
]);
X('c1-trends',[
c("The figure ___ from 20 to 35 per cent.","increased","rose by","went up by","from … to. — від … до.","Показник зріс із 20 до 35 відсотків."),
c("There was a slight decline ___ the second half of the year.","in","of","at","decline in + period. — зниження в періоді.","У другій половині року було невелике зниження."),
o("Показник стабілізувався.","The figure levelled off.","level off = стабілізуватися.")
]);
X('c1-concess',[
c("___ the weather, we will continue.","Whatever","Whenever","Whichever","whatever + noun. — яка б не.","Яка б не була погода, ми продовжимо."),
c("The method is useful, ___ expensive.","albeit","because","whereas","albeit = although. — хоча й.","Метод корисний, хоч і дорогий."),
w("No matter ___ hard we try, we cannot finish. (how)","how","no matter how.","Як би ми не старалися, ми не можемо закінчити."),
o("Яким би складним це не було, ми впораємося.","However difficult it is, we will manage.","However + adjective.")
]);
X('c1-adv',[
c("The study was repeated ___ the results could be verified.","so that","unless","whereas","Purpose: so that. — мета.","Дослідження повторили, щоб результати можна було перевірити."),
c("___ the river is shallow, it floods often.","Although","Because of","Unless","Concession: although. — поступка.","Хоч річка мілка, вона часто виходить з берегів."),
w("Take a copy ___ you lose the file. (in case)","in case","in case = на випадок.","Зробіть копію на випадок, якщо загубите файл."),
o("Поки йде дощ, ми чекаємо.","While it is raining, we are waiting.","while + Present Continuous.")
]);
X('c1-cause',[
c("The failure was ___ to human error.","attributed","caused","resulted","attribute to. — приписувати.","Невдачу пояснили людською помилкою."),
c("The drought ___ the crop failure.","led to","resulted from","due to","lead to = cause. — призвести до.","Посуха призвела до неврожаю."),
o("Це зумовлено недостатнім фінансуванням.","This is due to insufficient funding.","due to.")
]);
X('c1-conn',[
c("The map was incomplete. ___, we could not proceed.","Consequently","In contrast","Likewise","Result. — наслідок.","Мапа була неповною. Тому ми не могли продовжувати."),
c("The first site was dry. ___, the second was flooded.","In contrast","Moreover","Therefore","Contrast. — контраст.","Перша ділянка була сухою. Натомість друга була затоплена."),
w("The data are limited. ___, the trend is clear. (Nevertheless)",["Nevertheless","nevertheless","However"],"Concession. — поступка.","Дані обмежені. Проте тенденція чітка."),
o("Крім того, метод дешевий.","In addition, the method is cheap.","In addition — adding.")
]);
X('c1-nom2',[
c("Rocks weather. → The ___ of rocks produces soil.","weathering","weather","weathered","weather → weathering.","Вивітрювання гірських порід утворює ґрунт."),
w("Rivers deposit sediment. → The ___ of sediment forms deltas. (deposit)","deposition","deposit → deposition.","Відкладення осадів утворює дельти."),
w("Land subsides. → The ___ of land damages buildings. (subside)","subsidence","subside → subsidence.","Осідання землі пошкоджує будівлі."),
o("Ерозія ґрунтів прискорюється.","Soil erosion is accelerating.","Nominal subject.")
]);
X('c1-defs',[
c("The term «datum» ___ to a reference surface.","refers","describes","means","refer to = означати. — позначати.","Термін «datum» позначає опорну поверхню."),
c("A geoid is ___ as the equipotential surface.","defined","said","called to","be defined as.","Геоїд визначають як еквіпотенціальну поверхню."),
w("The report ___ of four chapters. (consist)","consists","consist of.","Звіт складається з чотирьох розділів."),
o("Цей термін означає опорну точку.","This term refers to a reference point.","refer to.")
]);
X('c1-plural',[
c("one criterion → two ___","criteria","criterions","criterias","Greek plural: criteria. — грецька множина.","один критерій → два критерії"),
c("one hypothesis → two ___","hypotheses","hypothesises","hypothesis","-is → -es. — -is → -es.","одна гіпотеза → дві гіпотези"),
w("one index → two ___ (Latin plural)",["indices","indexes"],"index → indices.","один індекс → два індекси"),
o("Ці явища дуже рідкісні.","These phenomena are very rare.","phenomena = plural.")
]);
X('c1-quant',[
c("A small ___ of the samples were contaminated.","number","amount","deal","number + countable. — number зі злічуваним.","Невелика кількість зразків була забруднена."),
c("Roughly ___ of the area is covered by forest.","a third","third","thirds","a third. — одна третина.","Приблизно третина території вкрита лісом."),
w("The ___ majority agreed. (vast)",["vast","great","overwhelming"],"vast majority.","Переважна більшість погодилася."),
o("Лише невелика частка даних була втрачена.","Only a small proportion of the data was lost.","proportion of + noun.")
]);
X('c1-geoart',[
c("___ Amazon flows through Brazil.","The","A","An","Rivers take the. — річки з the.","Амазонка тече через Бразилію."),
c("The expedition crossed ___ Alps.","the","a","an","Mountain ranges take the. — хребти з the.","Експедиція перетнула Альпи."),
w("They sailed across ___ Pacific. (the)","the","Oceans take the. — океани з the.","Вони пливли через Тихий океан."),
o("Вони піднялися на гору Еверест.","They climbed Mount Everest.","Single mountains: no article. — одиночні гори без артикля.")
]);
X('c1-metaphor',[
c("The new data ___ doubt on the theory.","cast","made","drew","cast doubt on. — поставити під сумнів.","Нові дані поставили під сумнів теорію."),
c("The findings open the ___ for further research.","door","room","hole","open the door to. — відкрити шлях.","Результати відкривають шлях для подальших досліджень."),
w("The study breaks new ___. (ground)","ground","break new ground. — прокладати нові шляхи.","Дослідження прокладає нові шляхи."),
o("Це ключовий чинник.","This is a key factor.","key factor.")
]);
X('c1-signpost',[
c("___ to the next slide, I want to show the map.","Turning","Turn","Turned","Turning to… — переходячи до.","Переходячи до наступного слайда, я хочу показати карту."),
c("Let me ___ briefly on this point.","comment","say","remark about","comment on. — прокоментувати.","Дозвольте коротко прокоментувати цей момент."),
w("I'd like to ___ with a summary. (conclude)","conclude","conclude.","Я хотів би завершити підсумком."),
o("Дозвольте почати з огляду.","Let me begin with an overview.","Signposting.")
]);
X('c1-abbr',[
c("The abbreviation 'e.g.' means ___.","for example","that is","and others","e.g. = for example. — наприклад.","Абревіатура e.g. означає…"),
c("'i.e.' means ___.","that is","for example","and so on","i.e. = that is. — тобто.","i.e. означає…"),
w("Smith et ___ (2019) found a decline. (al.)","al.","et al. = and others. — та ін.","Сміт та ін. (2019) виявили зниження."),
o("Ми використали різні датчики, наприклад LiDAR.","We used various sensors, e.g. LiDAR.","e.g. — for example.")
]);
X('c1-spell',[
c("Choose the American spelling:","center","centre","centr","American -er. — американське -er.","Оберіть американський правопис:"),
c("British spelling of 'organize':","organise","organice","orgenise","British -ise. — британське -ise.","Британський правопис слова organize:"),
w("American spelling of 'colour': ___","color","color.","Американський правопис слова colour:"),
o("Ми проаналізували дані.","We analysed the data.","British: analysed.")
]);
X('c1-register',[
c("Which is more formal?","The results indicate that…","The results tell us that…","The results say that…","indicate = formal. — формальніше.","Що формальніше?"),
c("A formal word for 'start':","commence","kick off","get going","commence = formal. — формальне.","Формальне слово для «почати»:"),
w("We ___ (ask for, formal) additional data.",["requested", "sought"],"request.","Ми запросили додаткові дані."),
o("Ми отримали дозвіл.","We obtained permission.","obtain = formal get.")
]);
X('c1-email',[
c("I would ___ it if you could reply by Friday. (= be grateful for it)","appreciate","be","hate","I would appreciate it if… — Я був би вдячний, якби.","Я був би вдячний, якби ви відповіли до п'ятниці."),
c("Thank you for your ___ reply.","prompt","promptly","prompting","prompt reply = swift. — оперативна відповідь.","Дякую за вашу швидку відповідь."),
w("Please do not hesitate ___ contact me. (to)","to","do not hesitate to.","Будь ласка, не вагайтеся зв'язатися зі мною."),
o("З повагою, Анна Коваль.","Yours sincerely, Anna Koval.","Closing with a name.")
]);
X('c1-genres',[
c("A five-minute talk with a few slides is called a ___.","lightning talk","keynote","panel discussion","lightning talk = short talk. — коротка доповідь.","П'ятихвилинна доповідь із кількома слайдами — це…"),
c("The formal defence of a PhD thesis is called a ___.","viva","keynote","poster","viva voce. — захист.","Офіційний захист дисертації PhD називається…"),
w("A panel discussion is led by a ___. (moderator)",["moderator", "chair", "chairperson", "facilitator", "host"],"moderator.","Панельну дискусію веде модератор."),
o("На завершення, дякую за увагу.","To conclude, thank you for your attention.","Closing a talk.")
]);
})();
