(function(){
const TRS={};
let cur=null;
const C=(q,o,a,e,tr)=>({t:'c',q,o,a,e,tr});
const W=(q,a,e,tr)=>({t:'w',q,a:[].concat(a),e,tr});
const tp=(s)=>s;
const units=[];
function D(id,lv,t,tu,lines,items){
  const en=lines.map(l=>`<p><b>${l[0]}:</b> ${l[1]}</p>`).join('');
  const uk=lines.map(l=>`<p><b>${l[0]}:</b> ${l[2]}</p>`).join('');
  TRS[id]={};
  const its=items.map((it,i)=>{if(it.tr)TRS[id][i]=it.tr;const o=Object.assign({},it);delete o.tr;return o;});
  units.push({id,lv,t,tu,en,uk,items:its});
}
/* ---- A1 ---- */
D('dl-a1-meet','A1','Meeting a new colleague','Знайомство з колегою',[
['Olena','Hello! My name is Olena. What is your name?','Привіт! Мене звати Олена. А як вас звати?'],
['Max','Hi, Olena. I am Max. Nice to meet you.','Привіт, Олено. Я Макс. Приємно познайомитися.'],
['Olena','Nice to meet you too. Where are you from, Max?','Мені теж приємно. Звідки ви, Максе?'],
['Max','I am from Lviv. And you?','Я зі Львова. А ви?'],
['Olena','I am from Kharkiv, but I live in Kyiv now.','Я з Харкова, але тепер живу в Києві.'],
['Max','What do you do?','Чим ви займаєтеся?'],
['Olena','I am a surveyor. I work with maps and GNSS receivers.','Я геодезистка. Працюю з мапами та ГНСС-приймачами.'],
['Max','That sounds interesting! I am a student. I study geography.','Звучить цікаво! Я студент. Вивчаю географію.']
],[
C("Where is Max from?",["Lviv","Kharkiv","Kyiv"],0,"Max: I am from Lviv.","Звідки Макс?"),
C("Where does Olena live now?",["in Kyiv","in Lviv","in Kharkiv"],0,"Olena: I live in Kyiv now.","Де зараз живе Олена?"),
C("What is Olena's job?",["a surveyor","a student","a teacher"],0,"I am a surveyor.","Яка професія Олени?"),
C("True, False or Not given? «Max studies geography.»",["True","False","Not given"],0,"Max: I study geography.","Правда, неправда чи не сказано? «Макс вивчає географію.»"),
W("Nice to ___ you.",["meet", "see"],"The fixed phrase is Nice to meet you.","Приємно познайомитися."),
C("Which question asks about a person's job?",["What do you do?","Where are you from?","How are you?"],0,"What do you do? asks about work.","Яке запитання стосується роботи людини?")
]);
D('dl-a1-cafe','A1','At a cafe','У кафе',[
['Waiter','Good morning. What would you like?','Доброго ранку. Що б ви хотіли?'],
['Anna','Good morning. A cup of coffee, please.','Доброго ранку. Чашку кави, будь ласка.'],
['Waiter','Black or with milk?','Чорну чи з молоком?'],
['Anna','With milk, please. And a sandwich.','З молоком, будь ласка. І сендвіч.'],
['Waiter','Ham or cheese?','З шинкою чи з сиром?'],
['Anna','Cheese, please. How much is it?','З сиром, будь ласка. Скільки це коштує?'],
['Waiter','That is ninety hryvnias.','Це дев\'яносто гривень.'],
['Anna','Here you are. Thank you!','Прошу. Дякую!'],
['Waiter','Thank you. Enjoy your meal!','Дякую. Смачного!']
],[
C("What coffee does Anna order?",["with milk","black","with sugar"],0,"Anna: With milk, please.","Яку каву замовляє Анна?"),
C("What sandwich does she choose?",["cheese","ham","fish"],0,"Anna: Cheese, please.","Який сендвіч вона обирає?"),
C("How much is the order?",["90 hryvnias","19 hryvnias","60 hryvnias"],0,"That is ninety hryvnias.","Скільки коштує замовлення?"),
C("True, False or Not given? «Anna pays by card.»",["True","False","Not given"],2,"The dialogue only says Here you are, not how she pays.","Правда, неправда чи не сказано? «Анна платить карткою.»"),
W("A cup of coffee, ___.",["please"],"We use please to ask politely.","Чашку кави, будь ласка."),
C("Which question asks the price?",["How much is it?","What would you like?","Black or with milk?"],0,"How much is it? asks about price.","Яке запитання стосується ціни?")
]);
D('dl-a1-shop','A1','In a shop','У магазині',[
['Assistant','Hello. Can I help you?','Добрий день. Чи можу я вам допомогти?'],
['Customer','Yes, please. I want a notebook.','Так, будь ласка. Я хочу блокнот.'],
['Assistant','Here is a small one and here is a big one.','Ось маленький, а ось великий.'],
['Customer','How much is the big one?','Скільки коштує великий?'],
['Assistant','It is forty hryvnias.','Він коштує сорок гривень.'],
['Customer','And the small one?','А маленький?'],
['Assistant','It is twenty-five hryvnias.','Двадцять п\'ять гривень.'],
['Customer','I like the small one. I take it.','Мені подобається маленький. Я беру його.'],
['Assistant','Anything else?','Щось іще?'],
['Customer','No, thank you. That is all.','Ні, дякую. Це все.']
],[
C("What does the customer want?",["a notebook","a pen","a map"],0,"I want a notebook.","Що хоче покупець?"),
C("How much is the big notebook?",["40 hryvnias","25 hryvnias","14 hryvnias"],0,"It is forty hryvnias.","Скільки коштує великий блокнот?"),
C("Which notebook does the customer take?",["the small one","the big one","both"],0,"I like the small one. I take it.","Який блокнот бере покупець?"),
C("True, False or Not given? «The customer buys a pen too.»",["True","False","Not given"],1,"The customer says No, thank you. That is all.","Правда, неправда чи не сказано? «Покупець купує ще й ручку.»"),
W("Can I ___ you?",["help"],"Can I help you? is a polite shop question.","Чи можу я вам допомогти?"),
C("Which phrase means «Це все»?",["That is all.","Here you are.","Nice to meet you."],0,"That is all. = Це все.","Яка фраза означає «Це все»?")
]);
D('dl-a1-way','A1','Asking the way','Як пройти',[
['Tourist','Excuse me. Where is the railway station?','Вибачте. Де залізничний вокзал?'],
['Local','Go straight on. Then turn left at the bank.','Ідіть прямо. Потім поверніть ліворуч біля банку.'],
['Tourist','Turn left at the bank. And then?','Поверніть ліворуч біля банку. А далі?'],
['Local','Go along the street. The station is on the right, next to the park.','Ідіть вулицею. Вокзал праворуч, поруч із парком.'],
['Tourist','Is it far?','Це далеко?'],
['Local','No, it is not far. It is ten minutes on foot.','Ні, недалеко. Це десять хвилин пішки.'],
['Tourist','Thank you very much!','Щиро дякую!'],
['Local','You are welcome.','Будь ласка.']
],[
C("Where does the tourist want to go?",["to the railway station","to the city park near the river","to the bank on the main street"],0,"Where is the railway station?","Куди хоче потрапити турист?"),
C("Where must the tourist turn left?",["at the bank","at the park","at the station"],0,"Turn left at the bank.","Де туристові треба повернути ліворуч?"),
C("Where is the station?",["on the right, next to the park","on the left, next to the bank","behind the park"],0,"The station is on the right, next to the park.","Де вокзал?"),
C("How far is it?",["ten minutes on foot","ten kilometres","one hour by bus"],0,"It is ten minutes on foot.","Як далеко це?"),
W("Go ___ on.",["straight"],"Go straight on = Ідіть прямо.","Ідіть прямо."),
C("What do you say after «Thank you»?",["You are welcome.","Excuse me.","Nice to meet you."],0,"You are welcome. = Будь ласка.","Що відповідають на «Thank you»?")
]);
/* ---- A2 ---- */
D('dl-a1-contact','A1','Exchanging contact details','Обмін контактами',[
['Ivan','Hi, Sofia. Can I have your phone number?','Привіт, Софіє. Можна ваш номер телефону?'],
['Sofia','Yes, of course. It is zero six seven, five five five, one two, three four.','Так, звісно. Це нуль шість сім, п\'ять п\'ять п\'ять, один два, три чотири.'],
['Ivan','Sorry, can you say it again, please?','Вибачте, можете повторити, будь ласка?'],
['Sofia','Zero six seven, five five five, one two, three four.','Нуль шість сім, п\'ять п\'ять п\'ять, один два, три чотири.'],
['Ivan','Thank you. And what is your email?','Дякую. А яка ваша електронна пошта?'],
['Sofia','It is sofia dot k at mail dot com.','Це sofia крапка k равлик mail крапка com.'],
['Ivan','How do you spell Sofia?','Як пишеться Sofia?'],
['Sofia','S-O-F-I-A.','S-O-F-I-A.'],
['Ivan','Great. I will send you a message today.','Чудово. Я надішлю вам повідомлення сьогодні.']
],[
C("What does Ivan ask for first?",["a phone number","an email","an address"],0,"Ivan: Can I have your phone number?","Що Іван просить спочатку?"),
C("Why does Ivan say Sorry?",["He wants Sofia to repeat the number","He is late for the meeting","He has lost his own phone"],0,"Can you say it again, please?","Чому Іван каже Sorry?"),
C("What does «dot» mean in an email address?",["the symbol .","the symbol @","a number"],0,"sofia dot k = sofia.k","Що означає dot в адресі пошти?"),
C("True, False or Not given? «Ivan will call Sofia today.»",["True","False","Not given"],1,"Ivan will send a message, not call.","Правда, неправда чи не сказано? «Іван зателефонує Софії сьогодні.»"),
W("Can you say it ___, please?",["again"],"Say it again asks someone to repeat.","Можете повторити, будь ласка?"),
C("Which question asks about spelling?",["How do you spell Sofia?","What is your name?","Where are you from?"],0,"How do you spell …? asks for letters.","Яке запитання стосується написання слова?")
]);
D('dl-a1-family','A1','Talking about family','Розмова про сім\'ю',[
['Tom','Do you have a family, Nina?','У вас є сім\'я, Ніно?'],
['Nina','Yes. I have a husband and two children.','Так. У мене є чоловік і двоє дітей.'],
['Tom','How old are they?','Скільки їм років?'],
['Nina','My son is seven and my daughter is four.','Синові сім, а доньці чотири.'],
['Tom','Do they go to school?','Вони ходять до школи?'],
['Nina','My son goes to school. My daughter goes to kindergarten.','Син ходить до школи. Донька ходить до дитячого садка.'],
['Nina','And you, Tom? Do you have brothers or sisters?','А ви, Томе? У вас є брати чи сестри?'],
['Tom','I have one sister. She lives in Poland.','У мене одна сестра. Вона живе в Польщі.'],
['Nina','Do you see her often?','Ви часто бачитеся?'],
['Tom','No, but we talk on the phone every week.','Ні, але ми розмовляємо телефоном щотижня.']
],[
C("How many children does Nina have?",["two","one","three"],0,"I have a husband and two children.","Скільки дітей у Ніни?"),
C("How old is Nina's daughter?",["four","seven","two"],0,"My daughter is four.","Скільки років доньці Ніни?"),
C("Where does Tom's sister live?",["in Poland","in Kyiv","in Lviv"],0,"She lives in Poland.","Де живе сестра Тома?"),
C("True, False or Not given? «Tom has a brother.»",["True","False","Not given"],2,"Tom only talks about one sister.","Правда, неправда чи не сказано? «У Тома є брат.»"),
W("My son ___ to school.",["goes"],"With he/she/it we say goes.","Мій син ходить до школи."),
C("Which question asks about age?",["How old are they?","Do they go to school?","Where do they live?"],0,"How old …? asks for age.","Яке запитання стосується віку?")
]);
D('dl-a1-time','A1','What time is it?','Котра година?',[
['Dan','Excuse me, what time is it?','Перепрошую, котра година?'],
['Kate','It is half past nine.','Пів на десяту.'],
['Dan','Oh no! The lesson starts at quarter to ten.','О ні! Заняття починається за чверть до десятої.'],
['Kate','Don\'t worry. You have fifteen minutes.','Не хвилюйтеся. У вас є п\'ятнадцять хвилин.'],
['Dan','How long is the walk to the university?','Скільки йти пішки до університету?'],
['Kate','About ten minutes. It is near the metro.','Близько десяти хвилин. Це поряд із метро.'],
['Dan','Thank you. When does the lesson finish?','Дякую. Коли закінчується заняття?'],
['Kate','At half past eleven. Then we have lunch.','О пів на дванадцяту. Потім у нас обід.'],
['Dan','Great. See you at lunch!','Чудово. До зустрічі на обіді!']
],[
C("What time is it now?",["9:30","9:45","10:30"],0,"Half past nine = 9:30.","Котра зараз година?"),
C("When does the lesson start?",["9:45","9:30","11:30"],0,"Quarter to ten = 9:45.","Коли починається заняття?"),
C("How long is the walk?",["about 10 minutes","about 15 minutes","about 30 minutes"],0,"About ten minutes.","Скільки триває дорога пішки?"),
C("True, False or Not given? «The lesson finishes at 11:30.»",["True","False","Not given"],0,"At half past eleven.","Правда, неправда чи не сказано? «Заняття закінчується о 11:30.»"),
W("Excuse me, what ___ is it?",["time"],"We ask What time is it?","Котра година?"),
C("What does «quarter to ten» mean?",["9:45","10:15","10:45"],0,"Quarter to ten = 15 minutes before ten.","Що означає «quarter to ten»?")
]);
D('dl-a1-bus','A1','Taking the bus','Поїздка автобусом',[
['Passenger','Excuse me, does this bus go to the centre?','Перепрошую, цей автобус їде до центру?'],
['Driver','No, this is number twelve. Take number five.','Ні, це дванадцятий. Їдьте п\'ятим.'],
['Passenger','Where is the stop for number five?','Де зупинка п\'ятого?'],
['Driver','Over there, next to the bank.','Он там, біля банку.'],
['Passenger','Thank you. How much is a ticket?','Дякую. Скільки коштує квиток?'],
['Driver','Twenty hryvnias. You can pay on the bus.','Двадцять гривень. Можна платити в автобусі.'],
['Passenger','How long is the trip?','Скільки триває поїздка?'],
['Driver','About twenty minutes.','Близько двадцяти хвилин.'],
['Passenger','Great. Thanks for your help!','Чудово. Дякую за допомогу!']
],[
C("Which bus goes to the centre?",["number 5","number 12","number 20"],0,"Take number five.","Який автобус їде до центру?"),
C("Where is the stop for number 5?",["next to the bank","next to the metro","next to the park"],0,"Over there, next to the bank.","Де зупинка автобуса №5?"),
C("How much is a ticket?",["20 hryvnias","12 hryvnias","50 hryvnias"],0,"Twenty hryvnias.","Скільки коштує квиток?"),
C("True, False or Not given? «The trip takes an hour.»",["True","False","Not given"],1,"About twenty minutes.","Правда, неправда чи не сказано? «Поїздка триває годину.»"),
W("Where is the ___ for number five?",["stop"],"A bus stop is where the bus stops.","Де зупинка п'ятого?"),
C("Which question asks about travel time?",["How long is the trip?","How much is a ticket?","Where is the stop?"],0,"How long …? asks about time.","Яке запитання стосується тривалості?")
]);
D('dl-a2-hotel','A2','Checking in at a hotel','Заселення в готель',[
['Receptionist','Good evening. How can I help you?','Добрий вечір. Чим можу допомогти?'],
['Guest','Good evening. I have a reservation under the name Kovalenko.','Добрий вечір. У мене бронювання на прізвище Коваленко.'],
['Receptionist','Let me check. Yes, a single room for three nights. Is that right?','Зараз перевірю. Так, одномісний номер на три ночі. Усе правильно?'],
['Guest','Yes, that is right. Does the room have Wi-Fi?','Так, правильно. У номері є вай-фай?'],
['Receptionist','Of course. The password is on the card. Breakfast is from seven to ten on the first floor.','Звісно. Пароль на картці. Сніданок із сьомої до десятої на першому поверсі.'],
['Guest','Great. What time is check-out?','Чудово. О котрій виселення?'],
['Receptionist','At twelve o\'clock. Here is your key. Your room is 304, on the third floor.','О дванадцятій. Ось ваш ключ. Ваш номер 304, на третьому поверсі.'],
['Guest','Thank you. Is there a lift?','Дякую. Тут є ліфт?'],
['Receptionist','Yes, it is on your left.','Так, він ліворуч.']
],[
C("How long does the guest stay?",["three nights","one night","a week"],0,"A single room for three nights.","Скільки часу гість лишається?"),
C("When is breakfast?",["from 7 to 10","from 10 to 12","from 6 to 8"],0,"Breakfast is from seven to ten.","Коли сніданок?"),
C("What time is check-out?",["12 o'clock","10 o'clock","3 o'clock"],0,"At twelve o'clock.","О котрій виселення?"),
C("Where is the lift?",["on the left","on the right","on the first floor"],0,"It is on your left.","Де ліфт?"),
W("I have a ___ under the name Kovalenko.",["reservation", "booking"],"A reservation is a booking.","У мене бронювання на прізвище Коваленко."),
C("What does «check-out» mean?",["leaving the hotel","arriving at the hotel","paying for breakfast"],0,"Check-out is the time when guests leave.","Що означає «check-out»?")
]);
D('dl-a2-pharmacy','A2','At the pharmacy','В аптеці',[
['Pharmacist','Good afternoon. What can I do for you?','Добрий день. Чим можу допомогти?'],
['Customer','I have a headache and a sore throat. I feel terrible.','У мене болить голова й горло. Почуваюся жахливо.'],
['Pharmacist','How long have you felt like this?','Як довго ви так почуваєтеся?'],
['Customer','Since yesterday. I also have a cough.','Від учора. У мене ще й кашель.'],
['Pharmacist','Do you have a temperature?','У вас є температура?'],
['Customer','No, I don\'t think so.','Ні, не думаю.'],
['Pharmacist','Take these tablets twice a day after meals. And drink a lot of water.','Приймайте ці таблетки двічі на день після їжі. І пийте багато води.'],
['Customer','Thank you. Should I see a doctor?','Дякую. Мені треба піти до лікаря?'],
['Pharmacist','If you don\'t feel better in three days, see a doctor.','Якщо за три дні вам не покращає, зверніться до лікаря.']
],[
C("What is the matter with the customer?",["a headache, a sore throat and a cough","a broken arm and a high temperature","a toothache and a sore back"],0,"I have a headache and a sore throat. I also have a cough.","Що не так із покупцем?"),
C("How long has the customer felt ill?",["since yesterday","for a month","since Monday"],0,"Since yesterday.","Як довго покупець нездужає?"),
C("How often must he take the tablets?",["twice a day","once a week","every hour"],0,"Take these tablets twice a day after meals.","Як часто треба приймати таблетки?"),
C("When should he see a doctor?",["if he doesn't feel better in three days","after he finishes all the tablets","as soon as he gets home today"],0,"If you don't feel better in three days, see a doctor.","Коли йому треба звернутися до лікаря?"),
W("Take these tablets ___ a day.",["twice"],"twice = два рази.","Приймайте ці таблетки двічі на день."),
C("What does «sore throat» mean?",["горло болить","нежить","кашель"],0,"A sore throat hurts when you swallow.","Що означає «sore throat»?")
]);
D('dl-a2-phone','A2','Making an appointment by phone','Запис на прийом телефоном',[
['Secretary','Good morning, Dr. Shevchenko\'s office.','Доброго ранку, кабінет доктора Шевченка.'],
['Caller','Good morning. I would like to make an appointment, please.','Доброго ранку. Я хотів би записатися на прийом.'],
['Secretary','Certainly. Is Tuesday at ten o\'clock OK?','Звісно. Вам підійде вівторок о десятій?'],
['Caller','I\'m sorry, I can\'t come on Tuesday. I am at work all day.','Вибачте, у вівторок я не зможу. Я весь день на роботі.'],
['Secretary','What about Wednesday at four?','А що скажете про середу о четвертій?'],
['Caller','Wednesday at four is fine. Thank you.','Середа о четвертій — добре. Дякую.'],
['Secretary','Can I have your name and phone number, please?','Можна ваше ім\'я й номер телефону?'],
['Caller','Yes, it is Taras Bondar. My number is 050 123 45 67.','Так, Тарас Бондар. Мій номер 050 123 45 67.'],
['Secretary','Thank you, Mr Bondar. See you on Wednesday.','Дякую, пане Бондар. До середи.']
],[
C("Why can't the caller come on Tuesday?",["He is at work all day.","He is ill and has to stay at home.","He is on holiday in the mountains."],0,"I am at work all day.","Чому абонент не може прийти у вівторок?"),
C("When is the appointment?",["Wednesday at four","Tuesday at ten","Wednesday at ten"],0,"Wednesday at four is fine.","Коли прийом?"),
C("What does the secretary ask for?",["name and phone number","address and age","passport"],0,"Can I have your name and phone number?","Що просить секретарка?"),
C("True, False or Not given? «The caller is a doctor.»",["True","False","Not given"],2,"We know only his name and that he works.","Правда, неправда чи не сказано? «Абонент — лікар.»"),
W("I would ___ to make an appointment.",["like"],"I would like to = a polite way to say I want to.","Я хотів би записатися на прийом."),
C("Which phrase suggests another time?",["What about Wednesday at four?","See you on Wednesday.","I am at work all day."],0,"What about…? offers an alternative.","Яка фраза пропонує інший час?")
]);
D('dl-a2-ticket','A2','Buying a train ticket','Купівля квитка на потяг',[
['Passenger','Good morning. I need a ticket to Odesa for tomorrow, please.','Доброго ранку. Мені потрібен квиток до Одеси на завтра.'],
['Clerk','Single or return?','В один бік чи туди й назад?'],
['Passenger','Return, please. I come back on Sunday.','Туди й назад, будь ласка. Я повертаюся в неділю.'],
['Clerk','There is a train at 8:15 and one at 14:40. Which do you prefer?','Є потяг о 8:15 та о 14:40. Який ви обираєте?'],
['Passenger','The morning train. How long is the journey?','Ранковий. Скільки триває поїздка?'],
['Clerk','About seven hours. Second class is 780 hryvnias.','Близько семи годин. Другий клас коштує 780 гривень.'],
['Passenger','That is fine. Which platform does it leave from?','Добре. З якої платформи він відправляється?'],
['Clerk','Platform 5. Please be there ten minutes before departure.','З п\'ятої платформи. Будь ласка, будьте там за десять хвилин до відправлення.']
],[
C("Where does the passenger want to go?",["to Odesa","to Lviv","to Kharkiv"],0,"A ticket to Odesa.","Куди хоче поїхати пасажир?"),
C("What kind of ticket does he buy?",["return","single","season"],0,"Return, please.","Який квиток він купує?"),
C("How long is the journey?",["about seven hours","about two hours","about a day"],0,"About seven hours.","Скільки триває поїздка?"),
C("Which platform does the train leave from?",["platform 5","platform 8","platform 15"],0,"Platform 5.","З якої платформи відправляється потяг?"),
W("Single or ___?",["return"],"A return ticket is for both directions.","В один бік чи туди й назад?"),
C("What does «departure» mean?",["leaving","arriving","waiting"],0,"Departure = leaving, відправлення.","Що означає «departure»?")
]);
D('dl-a2-doctor','A2',"At the doctor's",'У лікаря',[
['Doctor',"Good morning. Please sit down. What is the problem?","Доброго ранку. Сідайте, будь ласка. Що вас турбує?"],
['Patient',"My back hurts. It started three days ago.","У мене болить спина. Це почалося три дні тому."],
['Doctor',"Did you have an accident or lift something heavy?","Ви потрапили в аварію чи піднімали щось важке?"],
['Patient',"I carried a heavy bag of equipment in the field last week.","Минулого тижня я ніс важку сумку з обладнанням у полі."],
['Doctor',"I see. Where exactly does it hurt?","Зрозуміло. Де саме болить?"],
['Patient',"Here, on the left side. It hurts when I bend down.","Ось тут, з лівого боку. Болить, коли я нахиляюся."],
['Doctor',"It is not serious. You need to rest for a few days and do not lift anything heavy.","Це не серйозно. Вам треба кілька днів відпочити й не піднімати нічого важкого."],
['Patient',"Can I go to work?","Чи можна мені йти на роботу?"],
['Doctor',"Yes, but only office work. Come back next week if it is still painful.","Так, але лише офісну. Приходьте наступного тижня, якщо ще болітиме."]
],[
C("What is the patient's problem?",["his back hurts","his head hurts","he has a cough"],0,"My back hurts.","Яка проблема в пацієнта?"),
C("When did it start?",["three days ago","last month","yesterday"],0,"It started three days ago.","Коли це почалося?"),
C("What did the patient carry last week?",["a heavy bag of equipment","a heavy box of books and papers","a heavy suitcase on a long trip"],0,"I carried a heavy bag of equipment in the field.","Що пацієнт ніс минулого тижня?"),
C("What kind of work can he do?",["only office work","field work","any work"],0,"Yes, but only office work.","Яку роботу він може виконувати?"),
W("It started three days ___.",["ago"],"ago = тому (після часу).","Це почалося три дні тому."),
C("When should he come back?",["next week, if it still hurts","tomorrow morning, before work","in a month, for a check-up"],0,"Come back next week if it is still painful.","Коли йому прийти знову?")
]);
D('dl-a2-trip','A2','Planning a field trip','Плани на польову поїздку',[
['Olena',"Max, are you free next Friday? We are going to survey a small park.","Максе, ти вільний наступної п'ятниці? Ми збираємося зняти невеликий парк."],
['Max',"Yes, I am free. Where is the park?","Так, я вільний. Де цей парк?"],
['Olena',"It is about forty kilometres from Kyiv. We will go by car.","Приблизно за сорок кілометрів від Києва. Поїдемо автомобілем."],
['Max',"What time are we going to leave?","О котрій ми збираємося виїжджати?"],
['Olena',"At seven in the morning. The work will take about five hours.","О сьомій ранку. Робота триватиме приблизно п'ять годин."],
['Max',"What equipment do we need?","Яке обладнання нам потрібне?"],
['Olena',"A GNSS receiver, a tripod and a tablet. I will take the receiver.","ГНСС-приймач, штатив і планшет. Приймач візьму я."],
['Max',"Then I will bring the tripod and some sandwiches.","Тоді я принесу штатив і трохи бутербродів."],
['Olena',"Good idea! And check the weather. If it rains, we will go on Monday.","Гарна ідея! І перевір погоду. Якщо буде дощ, ми поїдемо в понеділок."]
],[
C("When are they going to survey the park?",["next Friday","next Monday","today"],0,"Are you free next Friday? We are going to survey a small park.","Коли вони збираються зняти парк?"),
C("How will they travel?",["by car","by train","on foot"],0,"We will go by car.","Як вони поїдуть?"),
C("What time will they leave?",["at seven in the morning","at five in the evening, after work","at twelve, just before the lunch"],0,"At seven in the morning.","О котрій вони виїдуть?"),
C("What will Max bring?",["a tripod and sandwiches","a GNSS receiver and a battery","a tablet and a long cable"],0,"I will bring the tripod and some sandwiches.","Що принесе Макс?"),
W("We ___ going to leave at seven.",["are"],"We are going to + verb.","Ми збираємося виїхати о сьомій."),
C("What will they do if it rains?",["go on Monday","stay at home for a month","go anyway"],0,"If it rains, we will go on Monday.","Що вони зроблять, якщо піде дощ?")
]);
/* ---- B1 ---- */
D('dl-a2-restaurant','A2','Booking a table and ordering','Бронювання столика й замовлення',[
['Host','Good evening. Do you have a reservation?','Добрий вечір. Ви бронювали столик?'],
['Maria','Yes, a table for four at seven o\'clock. The name is Kovalenko.','Так, столик на чотирьох на сьому годину. Прізвище Коваленко.'],
['Host','Yes, I can see it. Please follow me. Here is the menu.','Так, бачу. Ходімо за мною. Ось меню.'],
['Waiter','Are you ready to order?','Ви готові зробити замовлення?'],
['Maria','Yes. I\'ll have the vegetable soup, and then the grilled fish.','Так. Мені овочевий суп, а потім риба на грилі.'],
['Waiter','Would you like anything to drink?','Бажаєте щось випити?'],
['Maria','A bottle of still water, please. My friend is allergic to nuts. Is there any in the salad?','Пляшку негазованої води, будь ласка. У мого друга алергія на горіхи. У салаті їх немає?'],
['Waiter','No, the salad is nut-free. I\'ll check with the kitchen to be sure.','Ні, салат без горіхів. Я уточню на кухні, щоб бути певним.'],
['Maria','Thank you. Could we have the bill later, please?','Дякую. Можна буде принести рахунок пізніше?'],
['Waiter','Of course. Enjoy your dinner.','Звісно. Смачної вечері.']
],[
C("How many people is the table for?",["four","two","seven"],0,"A table for four at seven o'clock.","На скільки осіб столик?"),
C("What does Maria order as a main course?",["grilled fish","vegetable soup","a salad"],0,"The soup is the first course; the fish is next.","Що Марія замовляє як основну страву?"),
C("Why does Maria ask about the salad?",["Her friend is allergic to nuts","She is a vegetarian and does not eat meat.","She dislikes salad and wants something else."],0,"My friend is allergic to nuts.","Чому Марія питає про салат?"),
C("True, False or Not given? «Maria wants sparkling water.»",["True","False","Not given"],1,"She asks for still water.","Правда, неправда чи не сказано? «Марія хоче газовану воду.»"),
W("Are you ready to ___?",["order"],"We say order a meal.","Ви готові зробити замовлення?"),
C("Which phrase asks for the bill politely?",["Could we have the bill, please?","Give me the money and I will go now.","Where is the table that I booked earlier?"],0,"Could we have …, please? is polite.","Яка фраза ввічливо просить рахунок?")
]);
D('dl-a2-clothes','A2','Buying clothes','Купівля одягу',[
['Assistant','Can I help you?','Вам допомогти?'],
['Olga','Yes, please. I\'m looking for a warm jacket.','Так, будь ласка. Я шукаю теплу куртку.'],
['Assistant','What size are you?','Який у вас розмір?'],
['Olga','I\'m a medium. Do you have this one in blue?','У мене M. Чи є ця модель синього кольору?'],
['Assistant','I\'m sorry, we only have it in black and green.','Вибачте, є лише чорна та зелена.'],
['Olga','Can I try the green one on?','Можна приміряти зелену?'],
['Assistant','Of course. The fitting rooms are over there.','Звісно. Приміряльні он там.'],
['Olga','It\'s a bit big. Do you have a smaller size?','Вона трохи велика. Чи є менший розмір?'],
['Assistant','Yes, here is a small. It\'s eighty euros.','Так, ось S. Вона коштує вісімдесят євро.'],
['Olga','That fits well. I\'ll take it. Can I pay by card?','Ця сидить добре. Беру. Можна оплатити карткою?']
],[
C("What is Olga looking for?",["a warm jacket","a pair of shoes","a hat"],0,"I'm looking for a warm jacket.","Що шукає Ольга?"),
C("Which colours does the shop have?",["black and green","blue and red","only blue"],0,"We only have it in black and green.","Які кольори є в магазині?"),
C("Why does Olga ask for a smaller size?",["The medium is too big","She likes small things","The small is cheaper"],0,"It's a bit big.","Чому Ольга просить менший розмір?"),
C("True, False or Not given? «The jacket costs eighty euros.»",["True","False","Not given"],0,"It's eighty euros.","Правда, неправда чи не сказано? «Куртка коштує вісімдесят євро.»"),
W("Can I try it ___?",["on"],"try on = put clothes on to check them.","Можна приміряти?"),
C("What does «It fits well» mean?",["The size is right","It is cheap","It is warm"],0,"fits = the size is good for you.","Що означає «It fits well»?")
]);
D('dl-a2-post','A2','At the post office','На пошті',[
['Clerk','Hello. How can I help you?','Добрий день. Чим можу допомогти?'],
['Pavlo','I\'d like to send this parcel to Poland.','Я хочу відправити цю посилку до Польщі.'],
['Clerk','Is there anything dangerous or fragile inside?','Усередині є щось небезпечне чи тендітне?'],
['Pavlo','Yes, there are two glass cups. They\'re fragile.','Так, дві скляні чашки. Вони тендітні.'],
['Clerk','OK. Let\'s put a "Fragile" sticker on it. Let me weigh it.','Добре. Наклеймо наліпку «Обережно». Зважу її.'],
['Clerk','It\'s two kilograms. Standard delivery takes seven days; express takes three.','Це два кілограми. Стандартна доставка — сім днів, експрес — три.'],
['Pavlo','How much is express delivery?','Скільки коштує експрес-доставка?'],
['Clerk','It\'s two hundred hryvnias. Please fill in this form.','Це двісті гривень. Заповніть, будь ласка, цю форму.'],
['Pavlo','Here you are. Can I get a tracking number?','Прошу. Чи можу я отримати номер відстеження?'],
['Clerk','Yes, it\'s on your receipt.','Так, він на вашому чеку.']
],[
C("Where does Pavlo want to send the parcel?",["to Poland","to Germany","to Lviv"],0,"I'd like to send this parcel to Poland.","Куди Павло хоче відправити посилку?"),
C("What is inside the parcel?",["two glass cups","books","clothes"],0,"There are two glass cups.","Що в посилці?"),
C("How long does express delivery take?",["three days","seven days","two days"],0,"Express takes three.","Скільки триває експрес-доставка?"),
C("True, False or Not given? «The parcel weighs five kilograms.»",["True","False","Not given"],1,"It's two kilograms.","Правда, неправда чи не сказано? «Посилка важить п'ять кілограмів.»"),
W("Please ___ in this form.",["fill"],"We fill in a form.","Заповніть, будь ласка, цю форму."),
C("Where is the tracking number?",["on the receipt","on the sticker","on the form"],0,"Yes, it's on your receipt.","Де номер відстеження?")
]);
D('dl-a2-weekend','A2','What did you do at the weekend?','Що ви робили на вихідних?',[
['Ben','Hi, Lena. Did you have a good weekend?','Привіт, Лено. Ви добре провели вихідні?'],
['Lena','Yes, I did. We went to the Carpathians.','Так. Ми їздили в Карпати.'],
['Ben','Wow! How did you get there?','Ого! Як ви туди дісталися?'],
['Lena','We took the night train. We arrived at six in the morning.','Ми їхали нічним потягом. Прибули о шостій ранку.'],
['Ben','What did you do there?','Що ви там робили?'],
['Lena','We walked in the mountains and took many photos. The weather was sunny.','Ми ходили в горах і зробили багато фото. Погода була сонячна.'],
['Ben','That sounds great. Did you stay in a hotel?','Звучить чудово. Ви зупинялися в готелі?'],
['Lena','No, we didn\'t. We stayed in a small wooden house.','Ні. Ми жили в маленькому дерев\'яному будиночку.'],
['Ben','I stayed at home and cleaned the flat. Boring!','Я залишився вдома й прибирав квартиру. Нудно!'],
['Lena','Don\'t worry. Next time come with us!','Не журіться. Наступного разу їдьте з нами!']
],[
C("Where did Lena go?",["to the Carpathians","to the sea","to Kyiv"],0,"We went to the Carpathians.","Куди їздила Лена?"),
C("How did they travel?",["by night train","by car","by plane"],0,"We took the night train.","Як вони подорожували?"),
C("Where did they stay?",["in a wooden house","in a hotel","in a tent"],0,"We stayed in a small wooden house.","Де вони зупинялися?"),
C("True, False or Not given? «It rained during the trip.»",["True","False","Not given"],1,"The weather was sunny.","Правда, неправда чи не сказано? «Під час поїздки йшов дощ.»"),
W("We ___ to the Carpathians. (go, past)",["went"],"The past of go is went.","Ми їздили в Карпати."),
C("Which question asks about the past?",["Did you have a good weekend?","Do you have a car that we can use?","Are you at home on Saturday evening?"],0,"Did + subject + verb asks about the past.","Яке питання стосується минулого?")
]);
D('dl-b1-flat','B1','Renting a flat','Оренда квартири',[
['Agent','Hello, this is the flat I told you about. It has two bedrooms and a balcony.','Добрий день, це та квартира, про яку я вам розповідав. У ній дві спальні й балкон.'],
['Tenant','It looks bright. How much is the rent?','Вона світла. Скільки коштує оренда?'],
['Agent','It is 12,000 hryvnias a month, and utilities are not included.','12 000 гривень на місяць, комунальні послуги не включені.'],
['Tenant','How much do the utilities usually come to?','Скільки зазвичай виходить за комунальні?'],
['Agent','About 2,500 in winter, less in summer.','Близько 2 500 узимку, влітку менше.'],
['Tenant','I see. Is a deposit required?','Зрозуміло. Потрібна застава?'],
['Agent','Yes, one month\'s rent, which you get back when you move out, if there is no damage.','Так, оренда за один місяць, яку повертають під час виїзду, якщо немає пошкоджень.'],
['Tenant','Can I have pets here? I have a small cat.','Чи можна тримати тут тварин? У мене невеликий кіт.'],
['Agent','That should be fine, but I have to ask the owner first.','Мабуть, можна, але спершу я маю спитати власника.'],
['Tenant','Thank you. I\'ll think it over and call you tomorrow.','Дякую. Я подумаю й зателефоную вам завтра.']
],[
C("How many bedrooms does the flat have?",["two","one","three"],0,"It has two bedrooms and a balcony.","Скільки спалень у квартирі?"),
C("Are utilities included in the rent?",["No, they are extra.","Yes, always.","Only in summer."],0,"Utilities are not included.","Чи включені комунальні в оренду?"),
C("When does the tenant get the deposit back?",["when he moves out, if nothing is damaged","after one month, if he pays on time","when he signs the contract, in cash"],0,"You get it back when you move out, if there is no damage.","Коли орендар отримує заставу назад?"),
C("What must the agent do about the cat?",["ask the owner","sign a contract","call the police"],0,"I have to ask the owner first.","Що має зробити агент щодо кота?"),
W("Is a ___ required?",["deposit"],"A deposit is money paid in advance and returned later.","Чи потрібна застава?"),
C("Which phrase means «I need time to decide»?",["I'll think it over.","I'll take it.","That is too much."],0,"think it over = обміркувати.","Яка фраза означає «мені треба час, щоб вирішити»?")
]);
D('dl-b1-complaint','B1','Returning a faulty item','Повернення несправного товару',[
['Customer','Good morning. I bought this kettle here last week, but it doesn\'t work.','Доброго ранку. Минулого тижня я купив тут цей чайник, але він не працює.'],
['Assistant','I\'m sorry to hear that. What exactly is wrong with it?','Шкода це чути. Що саме з ним не так?'],
['Customer','It switches itself off after half a minute. I\'ve tried it on two different sockets.','Він вимикається за пів хвилини. Я пробував у двох різних розетках.'],
['Assistant','Do you have the receipt?','У вас є чек?'],
['Customer','Yes, here it is. It\'s still under guarantee.','Так, ось він. Гарантія ще діє.'],
['Assistant','That\'s right. I can either replace it or give you a refund. Which would you prefer?','Так. Я можу замінити його або повернути гроші. Що ви обираєте?'],
['Customer','I\'d like a refund, please. I\'d rather buy a different brand.','Я хотів би повернення коштів. Радше куплю іншу марку.'],
['Assistant','No problem. It will take two or three days for the money to reach your card.','Без проблем. Гроші надійдуть на вашу картку за два-три дні.']
],[
C("What is the problem with the kettle?",["It switches itself off after half a minute.","It is too big for the kitchen counter.","It leaks water from the bottom."],0,"It switches itself off after half a minute.","Яка проблема з чайником?"),
C("What does the assistant ask to see?",["the receipt","the passport","the box"],0,"Do you have the receipt?","Що просить показати продавець?"),
C("What does the customer choose?",["a refund","a replacement","a repair"],0,"I'd like a refund, please.","Що обирає покупець?"),
C("How long will the refund take?",["two or three days","one hour","a month"],0,"two or three days for the money to reach your card.","Скільки триватиме повернення коштів?"),
W("It is still under ___.",["guarantee","warranty"],"under guarantee / warranty = на гарантії.","Гарантія ще діє."),
C("«I\'d rather buy a different brand» means…",["I prefer to buy another brand.","I must buy another brand.","I can't buy another brand."],0,"I'd rather = I prefer to.","Що означає «I'd rather buy a different brand»?")
]);
D('dl-b1-luggage','B1','Lost luggage at the airport','Загублений багаж в аеропорту',[
['Passenger','Excuse me, my suitcase didn\'t arrive on the baggage belt. My flight was from Warsaw.','Вибачте, моя валіза не з\'явилася на стрічці. Мій рейс був із Варшави.'],
['Agent','I\'m sorry about that. Could you describe the suitcase?','Прошу вибачення. Чи можете ви описати валізу?'],
['Passenger','It\'s a large blue suitcase with a red ribbon on the handle.','Це велика синя валіза з червоною стрічкою на ручці.'],
['Agent','Do you have the baggage tag?','У вас є багажна бирка?'],
['Passenger','Yes, here it is. Where could it be?','Так, ось вона. Де вона може бути?'],
['Agent','It may have stayed in Warsaw. I\'ll check the system. It usually arrives on the next flight.','Вона могла залишитися у Варшаві. Я перевірю систему. Зазвичай її привозять наступним рейсом.'],
['Passenger','When is the next flight?','Коли наступний рейс?'],
['Agent','This evening at nine. We can deliver the suitcase to your address tomorrow morning.','Сьогодні ввечері о дев\'ятій. Ми можемо доставити валізу на вашу адресу завтра вранці.'],
['Passenger','That would be great. Can I write my address on this form?','Це було б чудово. Чи можу я написати свою адресу в цій формі?']
],[
C("Where did the passenger fly from?",["Warsaw","Kyiv","Paris"],0,"My flight was from Warsaw.","Звідки летів пасажир?"),
C("What does the suitcase look like?",["large, blue, with a red ribbon","small, red, with a blue ribbon","black with wheels"],0,"A large blue suitcase with a red ribbon on the handle.","Як виглядає валіза?"),
C("Where may the suitcase be?",["in Warsaw","in a taxi","in the hotel"],0,"It may have stayed in Warsaw.","Де може бути валіза?"),
C("When will they deliver the suitcase?",["tomorrow morning","tonight","next week"],0,"deliver … tomorrow morning.","Коли доставлять валізу?"),
W("Do you have the baggage ___?",["tag"],"A baggage tag is the label on a suitcase.","У вас є багажна бирка?"),
C("«It may have stayed» expresses…",["a possibility","a certainty","an order"],0,"may have + V3 = possibly happened.","Що виражає «It may have stayed»?")
]);
D('dl-b1-interview','B1','A job interview','Співбесіда на роботу',[
['Manager',"Thank you for coming. Please tell me a little about your experience.","Дякую, що прийшли. Розкажіть, будь ласка, трохи про свій досвід."],
['Candidate',"I studied geodesy at university, and I have worked as an assistant surveyor for two years.","Я вивчав геодезію в університеті й два роки працював помічником геодезиста."],
['Manager',"What kind of projects have you worked on?","Над якими проєктами ви працювали?"],
['Candidate',"Mostly land surveys for new houses. I have also processed drone images, which I really enjoyed.","Здебільшого зйомками ділянок під нові будинки. Я також обробляв знімки з дронів, що мені дуже сподобалося."],
['Manager',"What would you say is your greatest strength?","Що ви назвали б своєю найсильнішою стороною?"],
['Candidate',"I am careful with details, and I always check my results twice.","Я уважний до деталей і завжди двічі перевіряю свої результати."],
['Manager',"And is there anything you are still learning?","А є щось, чого ви ще вчитеся?"],
['Candidate',"My English. I read technical articles every week, but I want to speak more fluently.","Англійської. Я щотижня читаю технічні статті, але хочу говорити вільніше."],
['Manager',"That is honest. We will contact you by the end of the week.","Це чесно. Ми зв'яжемося з вами до кінця тижня."]
],[
C("How long has the candidate worked as an assistant surveyor?",["two years","two months","ten years"],0,"I have worked as an assistant surveyor for two years.","Як довго кандидат працює помічником геодезиста?"),
C("What has he done besides land surveys?",["processed drone images","designed buildings","taught at a school"],0,"I have also processed drone images.","Що він робив, крім зйомок ділянок?"),
C("What is his greatest strength?",["he is careful with details","he is very fast","he speaks perfect English"],0,"I am careful with details, and I always check my results twice.","Яка його найсильніша сторона?"),
C("What is he still learning?",["English","geodesy","drawing"],0,"My English.","Чого він ще вчиться?"),
W("I ___ worked as an assistant for two years. (present perfect)",["have"],"I have worked = present perfect.","Я працював помічником два роки."),
C("When will the manager contact him?",["by the end of the week","tomorrow morning, before nine o'clock","next year, when the new project starts"],0,"We will contact you by the end of the week.","Коли менеджер зв'яжеться з ним?")
]);
D('dl-b1-problem','B1','Reporting a problem to a manager','Повідомлення керівнику про проблему',[
['Surveyor',"Mr Petrenko, I'm afraid we have a problem with the GNSS receiver.","Пане Петренко, на жаль, у нас проблема з ГНСС-приймачем."],
['Manager',"What exactly is wrong with it?","Що саме з ним не так?"],
['Surveyor',"It keeps losing the satellite signal, even in an open field. I have restarted it twice, but nothing has changed.","Він постійно втрачає сигнал супутників, навіть на відкритому полі. Я двічі перезапустив його, але нічого не змінилося."],
['Manager',"Have you checked the battery and the antenna cable?","Ви перевіряли акумулятор і кабель антени?"],
['Surveyor',"Yes, the battery is full, and the cable looks fine. I think the receiver may be damaged.","Так, акумулятор повний, а кабель виглядає нормально. Думаю, приймач міг бути пошкоджений."],
['Manager',"That is a pity. We have a deadline on Friday. Can you finish the work with the old receiver?","Шкода. У нас термін у п'ятницю. Ви можете закінчити роботу старим приймачем?"],
['Surveyor',"We can, but it will take twice as long, so we would need another person to help.","Можемо, але це займе вдвічі більше часу, тому нам знадобилася б ще одна людина."],
['Manager',"Fine. I will send Ivan to help you tomorrow, and I'll ask the supplier about a repair.","Добре. Завтра я надішлю до вас Івана і спитаю в постачальника про ремонт."],
['Surveyor',"Thank you. I'll keep you informed.","Дякую. Я триматиму вас у курсі."]
],[
C("What is wrong with the GNSS receiver?",["it keeps losing the satellite signal","the screen is broken and does not turn on","it has no battery and does not start"],0,"It keeps losing the satellite signal, even in an open field.","Що не так із ГНСС-приймачем?"),
C("What has the surveyor already tried?",["restarting it, and checking the battery and cable","buying a new antenna and asking the supplier for help","calling the supplier and sending the receiver for repair"],0,"I have restarted it twice ... the battery is full, and the cable looks fine.","Що геодезист уже спробував?"),
C("What happens if they use the old receiver?",["the work takes twice as long","the work is cheaper","the work is more accurate"],0,"It will take twice as long.","Що станеться, якщо використати старий приймач?"),
C("What will the manager do?",["send Ivan to help and ask about a repair","cancel the project and send everyone home","buy a new receiver today and send it by taxi"],0,"I will send Ivan to help you tomorrow, and I'll ask the supplier about a repair.","Що зробить керівник?"),
W("We have a ___ on Friday. (the last day to finish)",["deadline"],"deadline = кінцевий термін.","У нас кінцевий термін у п'ятницю."),
C("«I'll keep you informed» means…",["I will tell you what happens","I will ask you questions","I will leave the job"],0,"keep somebody informed = регулярно повідомляти.","Що означає «I'll keep you informed»?")
]);
D('dl-b1-plans','B1','Planning a trip with a colleague','Планування поїздки з колегою',[
['Kateryna',"Have you decided how we will get to the conference in Lviv?","Ти вирішив, як ми добиратимемося на конференцію до Львова?"],
['Taras',"I'm not sure yet. The train is cheaper, but the journey takes seven hours.","Ще не знаю. Потяг дешевший, але подорож триває сім годин."],
['Kateryna',"If we go by car, we will arrive in about five hours, but we will have to pay for fuel.","Якщо поїдемо автомобілем, будемо за п'ять годин, але доведеться платити за пальне."],
['Taras',"True. If the university pays for the tickets, I would prefer the train. I could work on the way.","Це так. Якщо університет оплатить квитки, я вибрав би потяг. Я міг би працювати в дорозі."],
['Kateryna',"Good point. I'll ask the secretary if the tickets can be paid in advance.","Слушно. Я запитаю в секретаря, чи можна оплатити квитки наперед."],
['Taras',"And what about the hotel? Should we book two rooms or share one?","А що з готелем? Бронювати нам два номери чи один на двох?"],
['Kateryna',"Two rooms, I think. Then we won't disturb each other if one of us wants to rest.","Думаю, два номери. Тоді ми не заважатимемо одне одному, якщо комусь захочеться відпочити."],
['Taras',"Agreed. If the hotel has a free room on the first floor, I'll take it.","Згоден. Якщо в готелі є вільний номер на першому поверсі, я візьму його."],
['Kateryna',"Perfect. I'll send you the details this evening.","Чудово. Я надішлю тобі подробиці сьогодні ввечері."]
],[
C("Why might they choose the train?",["it is cheaper and Taras can work on the way","it is faster than a car on the motorway","it goes directly to the conference centre"],0,"The train is cheaper ... I could work on the way.","Чому вони можуть вибрати потяг?"),
C("How long does the car journey take?",["about five hours","about seven hours","about two hours"],0,"If we go by car, we will arrive in about five hours.","Скільки триває поїздка автомобілем?"),
C("What will Kateryna ask the secretary?",["if the tickets can be paid in advance","if the conference is cancelled","if there is a free car"],0,"I'll ask the secretary if the tickets can be paid in advance.","Про що Катерина запитає секретаря?"),
C("How many hotel rooms will they book?",["two","one","three"],0,"Two rooms, I think.","Скільки номерів вони забронюють?"),
W("If the university ___ for the tickets, I would prefer the train. (pays)",["pays"],"First conditional: If + present simple.","Якщо університет оплатить квитки, я б вибрав потяг."),
C("«In advance» means…",["before the time needed","after the trip, when everything is finished","every day, at the same time"],0,"pay in advance = заплатити заздалегідь.","Що означає «in advance»?")
]);
/* ---- B2 ---- */
D('dl-b1-bank','B1','Opening a bank account','Відкриття банківського рахунку',[
['Clerk','Good morning. How can I help you?','Доброго ранку. Чим можу допомогти?'],
['Andriy','I\'d like to open a current account, please.','Я хотів би відкрити поточний рахунок.'],
['Clerk','Of course. Do you have any ID with you?','Звісно. Чи маєте ви при собі документ, що посвідчує особу?'],
['Andriy','Yes, here is my passport. I also brought a proof of address.','Так, ось мій паспорт. Я також приніс підтвердження адреси.'],
['Clerk','Thank you. Are you going to receive your salary into this account?','Дякую. Ви збираєтеся отримувати зарплату на цей рахунок?'],
['Andriy','Yes, I am. Is there a monthly fee?','Так. Чи є щомісячна плата?'],
['Clerk','The account is free if you spend at least two hundred euros a month by card.','Рахунок безкоштовний, якщо ви витрачаєте карткою щонайменше двісті євро на місяць.'],
['Andriy','That\'s fine. How long will it take to get my card?','Це влаштовує. Скільки часу піде на отримання картки?'],
['Clerk','It will arrive by post within five working days. You can use the mobile app straight away.','Вона надійде поштою протягом п\'яти робочих днів. Мобільним застосунком можна користуватися одразу.'],
['Andriy','Perfect. Where do I sign?','Чудово. Де мені підписати?']
],[
C("What does Andriy want to open?",["a current account","a savings account","a loan"],0,"I'd like to open a current account.","Що хоче відкрити Андрій?"),
C("What documents does he bring?",["a passport and proof of address","a driving licence and a student card","a contract and a letter from the university"],0,"Here is my passport. I also brought a proof of address.","Які документи приніс Андрій?"),
C("When is the account free?",["if he spends €200 a month by card","if he keeps €200 in the account","if he opens a second account too"],0,"Free if you spend at least two hundred euros a month by card.","Коли рахунок безкоштовний?"),
C("True, False or Not given? «The card arrives in two days.»",["True","False","Not given"],1,"Within five working days.","Правда, неправда чи не сказано? «Картка надійде за два дні.»"),
W("Is there a monthly ___?",["fee"],"A fee is a payment for a service.","Чи є щомісячна плата?"),
C("What does «proof of address» mean?",["a document showing where you live","a card that shows your bank number","a signature on the contract page"],0,"Proof of address shows your home address.","Що означає «proof of address»?")
]);
D('dl-b1-meeting','B1','A team progress meeting','Нарада команди про прогрес',[
['Manager','Let\'s start. Olena, how is the survey going?','Починаймо. Олено, як просувається зйомка?'],
['Olena','We\'ve finished the first two sites. We\'re working on the third one now.','Ми завершили перші два об\'єкти. Зараз працюємо над третім.'],
['Manager','Are you on schedule?','Ви вкладаєтеся в графік?'],
['Olena','Mostly. We lost one day because of the rain, but we\'ll catch up this week.','Здебільшого так. Через дощ ми втратили день, але надолужимо цього тижня.'],
['Manager','Good. Taras, what about the data processing?','Добре. Тарасе, що з обробкою даних?'],
['Taras','I\'ve processed the images from the first site. The accuracy is about three centimetres.','Я обробив знімки з першого об\'єкта. Точність близько трьох сантиметрів.'],
['Manager','Is that good enough for the client?','Це достатньо для замовника?'],
['Taras','Yes, they asked for five centimetres or better.','Так, вони просили п\'ять сантиметрів або краще.'],
['Manager','Great. Let\'s meet again on Friday to check the progress.','Чудово. Зустрінемося знову в п\'ятницю, щоб перевірити прогрес.']
],[
C("How many sites has the team finished?",["two","one","three"],0,"We've finished the first two sites.","Скільки об'єктів завершила команда?"),
C("Why did the team lose a day?",["because of the rain","because of a broken drone","because of a holiday"],0,"We lost one day because of the rain.","Чому команда втратила день?"),
C("What accuracy did Taras get?",["about 3 cm","about 5 cm","about 30 cm"],0,"The accuracy is about three centimetres.","Яку точність отримав Тарас?"),
C("True, False or Not given? «The client wants better than 1 cm.»",["True","False","Not given"],1,"They asked for five centimetres or better.","Правда, неправда чи не сказано? «Замовник хоче краще за 1 см.»"),
W("Are you on ___?",["schedule"],"on schedule = according to the plan.","Ви вкладаєтеся в графік?"),
C("When is the next meeting?",["on Friday","on Monday","next month"],0,"Let's meet again on Friday.","Коли наступна зустріч?")
]);
D('dl-b1-safety','B1','A safety briefing before fieldwork','Інструктаж із безпеки перед польовими роботами',[
['Leader','Before we start, let me explain the safety rules for today.','Перш ніж почати, поясню правила безпеки на сьогодні.'],
['Leader','First, everyone must wear a high-visibility vest and boots.','По-перше, усі мають одягти світловідбивний жилет і міцне взуття.'],
['Student','Do we need helmets?','Нам потрібні каски?'],
['Leader','Only near the quarry edge. Stay at least ten metres from the edge.','Лише біля краю кар\'єру. Тримайтеся щонайменше за десять метрів від краю.'],
['Leader','Never walk alone. Always work in pairs and keep your phone charged.','Ніколи не ходіть поодинці. Завжди працюйте парами й тримайте телефон зарядженим.'],
['Student','What should we do if someone gets hurt?','Що робити, якщо хтось травмується?'],
['Leader','Call me immediately, then use the first-aid kit. The emergency number is on this card.','Одразу телефонуйте мені, потім скористайтеся аптечкою. Номер екстреної допомоги на цій картці.'],
['Leader','Also, drink plenty of water, because the weather is hot today.','Також пийте багато води, бо сьогодні спекотно.'],
['Student','Understood. Can we start now?','Зрозуміло. Можна починати?'],
['Leader','Yes. Let\'s check the equipment first.','Так. Спершу перевіримо обладнання.']
],[
C("What must everyone wear?",["a high-visibility vest and boots","a helmet and gloves all the time","a uniform and a badge with their name"],0,"Everyone must wear a high-visibility vest and boots.","Що мають одягти всі?"),
C("When are helmets needed?",["near the quarry edge","everywhere","never"],0,"Only near the quarry edge.","Коли потрібні каски?"),
C("How far must people stay from the edge?",["at least 10 metres","about 2 metres","50 metres"],0,"Stay at least ten metres from the edge.","На якій відстані від краю треба триматися?"),
C("True, False or Not given? «People can work alone if it is quick.»",["True","False","Not given"],1,"Never walk alone.","Правда, неправда чи не сказано? «Можна працювати самому, якщо це швидко.»"),
W("Use the first-aid ___.",["kit"],"A first-aid kit contains medical supplies.","Скористайтеся аптечкою."),
C("Which sentence gives a strong obligation?",["Everyone must wear a vest.","You might wear a vest.","You could wear a vest."],0,"must = strong obligation.","Яке речення виражає сильний обов'язок?")
]);
D('dl-b1-support','B1','Calling technical support','Дзвінок у технічну підтримку',[
['Agent','Technical support. My name is Alex. How can I help?','Технічна підтримка. Мене звати Алекс. Чим можу допомогти?'],
['Customer','Hello. My internet has stopped working since this morning.','Добрий день. Мій інтернет не працює з самого ранку.'],
['Agent','I\'m sorry to hear that. Can I have your account number, please?','Мені шкода це чути. Можна ваш номер рахунку?'],
['Customer','Yes, it\'s 4 5 7 2 1.','Так, це 4 5 7 2 1.'],
['Agent','Thank you. Have you tried restarting the router?','Дякую. Ви пробували перезавантажити роутер?'],
['Customer','Yes, twice. The light is still red.','Так, двічі. Індикатор досі червоний.'],
['Agent','I see. There seems to be a problem in your area. A technician can visit tomorrow between ten and twelve.','Зрозуміло. Схоже, є проблема у вашому районі. Технік може приїхати завтра з десятої до дванадцятої.'],
['Customer','Is there any chance to come today? I work from home.','Чи є шанс приїхати сьогодні? Я працюю вдома.'],
['Agent','Unfortunately, no. But I can give you a discount for the days without internet.','На жаль, ні. Але я можу надати знижку за дні без інтернету.'],
['Customer','OK, that\'s fair. Thank you for your help.','Добре, це справедливо. Дякую за допомогу.']
],[
C("What is the problem?",["The internet does not work.","The bill is too high.","The phone is lost."],0,"My internet has stopped working.","У чому проблема?"),
C("What colour is the router light?",["red","green","blue"],0,"The light is still red.","Якого кольору індикатор роутера?"),
C("When can a technician visit?",["tomorrow, 10–12","today","next week"],0,"Tomorrow between ten and twelve.","Коли може приїхати технік?"),
C("True, False or Not given? «The agent offers a discount.»",["True","False","Not given"],0,"I can give you a discount.","Правда, неправда чи не сказано? «Оператор пропонує знижку.»"),
W("Have you tried ___ the router?",["restarting"],"try + -ing = test a possible solution.","Ви пробували перезавантажити роутер?"),
C("Which phrase politely refuses?",["Unfortunately, no.","No way.","I don't care."],0,"Unfortunately, no. is polite.","Яка фраза ввічливо відмовляє?")
]);
D('dl-b2-super','B2','Meeting with a supervisor','Зустріч з науковим керівником',[
['Supervisor','Good to see you. How is the fieldwork coming along?','Радий вас бачити. Як просувається польова робота?'],
['Student','Quite well, thank you. We\'ve completed the UAV survey of three sites, but the fourth is still pending because of the weather.','Досить добре, дякую. Ми завершили зйомку БПЛА на трьох ділянках, але четверта досі відкладена через погоду.'],
['Supervisor','Will that delay the analysis?','Це затримає аналіз?'],
['Student','Not significantly. I\'m processing the first three sets while I wait. However, I\'ve run into a problem with the georeferencing.','Не суттєво. Я обробляю перші три набори, поки чекаю. Проте в мене виникла проблема з геоприв\'язкою.'],
['Supervisor','What kind of problem?','Яка саме проблема?'],
['Student','The residuals on the control points are larger than expected, around ten centimetres.','Нев\'язки на опорних точках більші, ніж очікувалося, близько десяти сантиметрів.'],
['Supervisor','That\'s too much for your purposes. Have you checked the coordinate system?','Це забагато для ваших цілей. Ви перевіряли систему координат?'],
['Student','Not yet. That\'s a good point. I\'ll look into it this week.','Ще ні. Слушна думка. Я перевірю це цього тижня.'],
['Supervisor','Good. Send me a short progress report by Friday, and we\'ll discuss the next steps.','Добре. Надішліть мені короткий звіт про хід роботи до п\'ятниці, і ми обговоримо наступні кроки.']
],[
C("Why is the fourth site not surveyed yet?",["because of the weather","because of a lack of money","because of a broken drone"],0,"The fourth is still pending because of the weather.","Чому четверту ділянку ще не зняли?"),
C("What problem does the student mention?",["large residuals in georeferencing","a lost drone on the fourth site","missing data from the first set"],0,"The residuals on the control points are larger than expected.","Яку проблему називає студент?"),
C("What does the supervisor suggest checking?",["the coordinate system","the camera","the weather forecast"],0,"Have you checked the coordinate system?","Що радить перевірити керівник?"),
C("What must the student send by Friday?",["a progress report","the final thesis","raw images"],0,"Send me a short progress report by Friday.","Що студент має надіслати до п'ятниці?"),
W("I'll look ___ it this week. (investigate)",["into"],"look into = investigate.","Я перевірю це цього тижня."),
C("«That\'s a good point» is a way to…",["acknowledge a useful remark","refuse an idea politely and end the talk","change the topic of the conversation"],0,"It acknowledges that the other person has made a valid comment.","Для чого вживають «That's a good point»?")
]);
D('dl-b2-conf','B2','Small talk at a conference','Розмова на конференції',[
['Anna','Excuse me, is this seat taken?','Вибачте, це місце вільне?'],
['Peter','No, please go ahead. I\'m Peter, by the way, from the University of Leeds.','Ні, будь ласка. До речі, я Пітер, з Університету Лідса.'],
['Anna','Anna Melnyk, Kyiv. Did you enjoy the morning session?','Анна Мельник, Київ. Вам сподобалася ранкова сесія?'],
['Peter','Very much. The talk on UAV photogrammetry was excellent. What\'s your field?','Дуже. Доповідь про фотограмметрію з БПЛА була чудовою. А яка у вас галузь?'],
['Anna','Land management. I\'m working on prioritising the restoration of mined land.','Землеустрій. Я працюю над пріоритезацією відновлення порушених видобутком земель.'],
['Peter','That sounds fascinating. How do you decide which sites come first?','Звучить захопливо. Як ви вирішуєте, які ділянки йдуть першими?'],
['Anna','I combine satellite indices with cadastral data. I\'ll present a poster this afternoon, if you\'d like to drop by.','Я поєдную супутникові індекси з кадастровими даними. Сьогодні по обіді я презентую постер, якщо хочете зазирнути.'],
['Peter','I\'d love to. Could I have your email address in case I have questions?','З радістю. Чи можна взяти вашу електронну адресу, якщо в мене будуть запитання?']
],[
C("Where does Peter work?",["at the University of Leeds","at the University of Kyiv in Ukraine","at a bank in the city centre"],0,"from the University of Leeds.","Де працює Пітер?"),
C("What is Anna's research about?",["prioritising the restoration of mined land","UAV photogrammetry of small sites","urban planning in large cities"],0,"prioritising the restoration of mined land.","Про що дослідження Анни?"),
C("What data does Anna combine?",["satellite indices and cadastral data","soil samples and old paper maps","interviews with owners and online surveys"],0,"I combine satellite indices with cadastral data.","Які дані поєднує Анна?"),
C("What will Anna do this afternoon?",["present a poster","give a keynote","leave the conference"],0,"I\'ll present a poster this afternoon.","Що Анна робитиме по обіді?"),
W("If you'd like to drop ___, come to my poster.",["by","in"],"drop by / drop in = visit briefly.","Якщо хочете зазирнути, приходьте до мого постера."),
C("«Is this seat taken?» is used to…",["ask politely to sit down","say hello to somebody you already know well","offer a drink to a person sitting next to you"],0,"It is a polite way to ask if you can sit.","Для чого вживають «Is this seat taken?»")
]);
D('dl-b2-cadastre','B2','At the cadastral office','У кадастровому офісі',[
['Officer',"Good morning. How can I help you?","Доброго ранку. Чим можу допомогти?"],
['Surveyor',"Good morning. I'd like to request an extract for a land plot. I need the boundary coordinates as well.","Доброго ранку. Я хотів би замовити витяг на земельну ділянку. Мені також потрібні координати меж."],
['Officer',"Do you have the cadastral number?","У вас є кадастровий номер?"],
['Surveyor',"Yes, it's on this form. However, I think there may be a discrepancy between the registered area and the actual area.","Так, він у цій формі. Проте, здається, може бути розбіжність між зареєстрованою та фактичною площею."],
['Officer',"How big is the difference?","Наскільки велика різниця?"],
['Surveyor',"About two hundred square metres. The owner says the fence has been in the same place for twenty years.","Близько двохсот квадратних метрів. Власник каже, що огорожа стоїть на тому самому місці двадцять років."],
['Officer',"In that case, you'll need to submit a technical report and a request to correct the data.","У такому разі вам потрібно подати технічну документацію та заяву про виправлення даних."],
['Surveyor',"How long does the correction usually take?","Скільки зазвичай триває виправлення?"],
['Officer',"It depends on whether the neighbours agree. If there are no objections, about ten working days.","Це залежить від того, чи погоджуються сусіди. Якщо заперечень немає, приблизно десять робочих днів."]
],[
C("What does the surveyor ask for?",["an extract and the boundary coordinates","a building permit and the plan of the house","a loan for the project and a bank guarantee"],0,"I'd like to request an extract for a land plot. I need the boundary coordinates as well.","Що просить геодезист?"),
C("What problem does the surveyor suspect?",["a difference between the registered and actual area","a wrong cadastral number on the form of the owner","a missing signature of the neighbour on the survey plan"],0,"There may be a discrepancy between the registered area and the actual area.","Яку проблему підозрює геодезист?"),
C("How big is the difference?",["about 200 square metres","about 20 square metres","about 2000 square metres"],0,"About two hundred square metres.","Наскільки велика різниця?"),
C("What must the surveyor submit to correct the data?",["a technical report and a request","a photo of the fence and a short letter","a new cadastral number for the plot"],0,"You'll need to submit a technical report and a request to correct the data.","Що потрібно подати для виправлення даних?"),
W("It depends ___ whether the neighbours agree.",["on"],"depend on = залежати від.","Це залежить від того, чи погоджуються сусіди."),
C("«If there are no objections» means…",["if nobody disagrees","if the neighbours are absent","if the form is complete"],0,"An objection is a statement that you disagree.","Що означає «If there are no objections»?")
]);
D('dl-b2-access','B2','Arranging site access with a landowner','Домовленість із власником про доступ на ділянку',[
['Surveyor',"Good afternoon, Mr Bondar. Thank you for agreeing to meet. As I mentioned on the phone, we'd like to survey your field with a drone next week.","Добрий день, пане Бондар. Дякую, що погодилися зустрітися. Як я казав по телефону, ми хотіли б зняти ваше поле дроном наступного тижня."],
['Landowner',"Of course. What exactly will you be doing?","Звісно. Що саме ви робитимете?"],
['Surveyor',"We'll fly a small drone at about eighty metres and take photographs. Then we'll use them to build an accurate map of the terrain.","Ми запустимо невеликий дрон приблизно на висоті вісімдесят метрів і зробимо знімки. Потім за ними побудуємо точну карту місцевості."],
['Landowner',"Will the drone disturb the animals? I keep sheep on the eastern part.","Чи не налякає дрон тварин? У мене на східній частині пасуться вівці."],
['Surveyor',"It shouldn't, but we can avoid that area, or fly there when the sheep are in the barn.","Не повинен, але ми можемо оминути цю ділянку або літати там, коли вівці в загоні."],
['Landowner',"That would be better. And what will you do with the images?","Так буде краще. А що ви робитимете зі знімками?"],
['Surveyor',"They'll be used only for the survey. We can send you a copy of the map once it's ready.","Їх використають лише для зйомки. Ми можемо надіслати вам копію карти, коли вона буде готова."],
['Landowner',"Fine. Would Tuesday morning suit you? The weather is supposed to be dry.","Добре. Вам підійде вівторок зранку? За прогнозом, буде сухо."],
['Surveyor',"Tuesday works well. We'll arrive at around eight, if that's all right.","Вівторок підходить. Ми приїдемо близько восьмої, якщо ви не заперечуєте."]
],[
C("Why is the landowner concerned?",["the drone may disturb his sheep","the drone is too noisy for his neighbours","the survey is too expensive"],0,"Will the drone disturb the animals? I keep sheep on the eastern part.","Чому власник хвилюється?"),
C("At what height will the drone fly?",["about 80 metres","about 8 metres","about 800 metres"],0,"We'll fly a small drone at about eighty metres.","На якій висоті літатиме дрон?"),
C("What will the surveyor send to the landowner?",["a copy of the map","the drone","a report in English"],0,"We can send you a copy of the map once it's ready.","Що геодезист надішле власнику?"),
C("When do they agree to do the survey?",["Tuesday morning","Tuesday evening","Wednesday morning"],0,"Would Tuesday morning suit you? ... Tuesday works well.","Коли вони домовилися провести зйомку?"),
W("Would Tuesday morning ___ you?",["suit"],"Would … suit you? = Вам підійде …?","Вам підійде вівторок зранку?"),
C("«It shouldn't» here means…",["it is unlikely to","it is not allowed to","it must not"],0,"It shouldn't disturb the animals = it probably won't.","Що означає «It shouldn't» у цьому діалозі?")
]);
D('dl-b2-format','B2','Agreeing on a data format','Домовленість про формат даних',[
['Anna',"Taras, before we start the analysis, we need to agree on a data format.","Тарасе, перш ніж почати аналіз, нам треба домовитися про формат даних."],
['Taras',"Good idea. I've been exporting everything as GeoTIFF, but the files are huge.","Слушна думка. Я експортував усе в GeoTIFF, але файли величезні."],
['Anna',"How large are we talking about?","Про який розмір ідеться?"],
['Taras',"Around eight gigabytes per site. It's slowing down my laptop.","Близько восьми гігабайтів на ділянку. Мій ноутбук через це гальмує."],
['Anna',"Could we use cloud-optimised files instead? They load much faster, and the quality stays the same.","Чи можемо ми натомість використовувати хмарно-оптимізовані файли? Вони завантажуються значно швидше, а якість та сама."],
['Taras',"I'm not familiar with that format. Is it compatible with our software?","Я не знаю цього формату. Він сумісний з нашою програмою?"],
['Anna',"Yes, the latest version supports it. I'll send you a short guide this afternoon.","Так, остання версія його підтримує. Я надішлю вам коротку інструкцію сьогодні по обіді."],
['Taras',"Great. By the way, shall we also fix a naming convention for the files? Last time, we ended up with three different versions of the same layer.","Чудово. До речі, може, ми також визначимо правила іменування файлів? Минулого разу ми отримали три різні версії одного шару."],
['Anna',"Absolutely. Let's include the site code, the date and the version number in every file name.","Безперечно. Додаймо до кожної назви файлу код ділянки, дату й номер версії."]
],[
C("Why is Taras's laptop slow?",["the files are very large","the software is old","the battery is low"],0,"Around eight gigabytes per site. It's slowing down my laptop.","Чому ноутбук Тараса гальмує?"),
C("What does Anna suggest?",["cloud-optimised files","a faster laptop","fewer sites"],0,"Could we use cloud-optimised files instead?","Що пропонує Анна?"),
C("Is the new format compatible with their software?",["yes, the latest version supports it","no, they must buy new software first","Anna is not sure, so she will ask the supplier"],0,"Yes, the latest version supports it.","Чи сумісний новий формат з їхньою програмою?"),
C("What should every file name include?",["the site code, the date and the version","the author's name only, without a date or version","the file size and the type of the software used"],0,"Let's include the site code, the date and the version number in every file name.","Що має входити до назви кожного файлу?"),
W("Shall we also fix a naming ___ for the files?",["convention"],"naming convention = правила іменування.","Може, визначимо правила іменування файлів?"),
C("«We ended up with three versions» means…",["in the end we had three versions","we started with three versions","we deleted three versions"],0,"end up = finally be in a situation, often unplanned.","Що означає «We ended up with three versions»?")
]);
/* ---- C1 ---- */
D('dl-c1-disagree','C1','Disagreeing politely in a seminar','Ввічлива незгода на семінарі',[
['Speaker','So, to sum up, my results demonstrate that vegetation indices alone are sufficient to rank the sites.','Отже, підсумовуючи: мої результати показують, що лише вегетаційних індексів достатньо, щоб ранжувати ділянки.'],
['Dr Kovalenko','Thank you. That\'s an interesting claim, but I\'m not entirely convinced. Could I raise a concern about the sample?','Дякую. Це цікаве твердження, але я не зовсім переконаний. Чи можу я висловити сумнів щодо вибірки?'],
['Speaker','Of course.','Звісно.'],
['Dr Kovalenko','You studied only twelve sites, all in the same climatic zone. How far can the findings be generalised?','Ви вивчали лише дванадцять ділянок в одній кліматичній зоні. Наскільки можна узагальнювати ці висновки?'],
['Speaker','That\'s a fair point. I would not claim that the results apply everywhere. They are valid for this region.','Слушне зауваження. Я не стверджую, що результати застосовні всюди. Вони дійсні для цього регіону.'],
['Dr Kovalenko','I take your point, although I would argue that the word «sufficient» in your conclusion overstates the case.','Я розумію вашу думку, хоча я б сказав, що слово «достатньо» у вашому висновку перебільшує.'],
['Speaker','I see what you mean. Perhaps «useful» would be more accurate. I\'ll reword it.','Розумію, що ви маєте на увазі. Можливо, «корисно» було б точніше. Я переформулюю.'],
['Dr Kovalenko','That would be a more defensible position. Thank you.','Це була б обґрунтованіша позиція. Дякую.']
],[
C("What does Dr Kovalenko criticise first?",["the sample","the title","the graphs"],0,"Could I raise a concern about the sample?","Що спершу критикує доктор Коваленко?"),
C("Why is the sample a problem?",["it covers only twelve sites in one climatic zone","it is far too large to process on one computer","it contains no field data at all"],0,"only twelve sites, all in the same climatic zone.","Чому вибірка проблемна?"),
C("Which word does Dr Kovalenko consider too strong?",["sufficient","useful","region"],0,"the word «sufficient» … overstates the case.","Яке слово доктор вважає надто сильним?"),
C("How does the speaker react?",["accepts the criticism and rewords","rejects it and defends the claim","leaves the room without a reply"],0,"Perhaps «useful» would be more accurate. I'll reword it.","Як реагує доповідач?"),
W("I would not ___ that the results apply everywhere. (state firmly)",["claim", "assert", "maintain", "argue", "state"],"claim = state that something is true.","Я не стверджую, що результати застосовні всюди."),
C("Which phrase softens a disagreement?",["I'm not entirely convinced.","You are wrong, and I will not discuss it.","That is nonsense, and you know it."],0,"I'm not entirely convinced is a polite, cautious disagreement.","Яка фраза пом'якшує незгоду?")
]);
D('dl-c1-client','C1','A difficult phone call with a client','Складна розмова з клієнтом',[
['Client','Good morning. I\'m calling about the survey report. We expected it last Friday.','Доброго ранку. Я телефоную щодо звіту про зйомку. Ми очікували його минулої п\'ятниці.'],
['Surveyor','I apologise for the delay. Unfortunately, the final checks took longer than planned, as we found inconsistencies in the control network.','Перепрошую за затримку. На жаль, фінальні перевірки тривали довше, бо ми виявили неузгодженості в опорній мережі.'],
['Client','I understand, but our deadline with the municipality is on Thursday. Is that still realistic?','Розумію, але наш термін у міськраді — четвер. Це ще реально?'],
['Surveyor','It is, provided that we receive your approval of the corrected boundary points today.','Реально, за умови що ми сьогодні отримаємо ваше погодження виправлених межових точок.'],
['Client','Could you send them over right away so that I can review them?','Чи не могли б ви надіслати їх негайно, щоб я міг переглянути?'],
['Surveyor','I\'ll email them within the next ten minutes. Should there be any queries, I\'ll be available all afternoon.','Я надішлю їх електронною поштою протягом десяти хвилин. Якщо виникнуть запитання, я буду на зв\'язку весь день.'],
['Client','That would be very helpful. If the report reaches us by Wednesday, we\'ll have no problem.','Це було б дуже корисно. Якщо звіт надійде до середи, у нас не буде проблем.'],
['Surveyor','You have my word. I\'ll also include a short summary of the changes.','Даю слово. Я також додам коротке резюме змін.']
],[
C("Why was the report late?",["inconsistencies were found in the control network","the surveyor was ill and could not work last week","the client changed the order and asked for more points"],0,"we found inconsistencies in the control network.","Чому звіт запізнився?"),
C("When is the client's deadline?",["Thursday","Friday","Wednesday"],0,"our deadline with the municipality is on Thursday.","Коли термін у клієнта?"),
C("What must the client do today?",["approve the corrected boundary points","pay the invoice for the survey","visit the site with the surveyor"],0,"provided that we receive your approval of the corrected boundary points today.","Що клієнт має зробити сьогодні?"),
C("What will the surveyor add to the report?",["a summary of the changes","new photos of every boundary point","a price list for further services"],0,"a short summary of the changes.","Що геодезист додасть до звіту?"),
W("It is realistic, ___ that we receive your approval. (on condition)",["provided", "providing"],"provided that = on condition that.","Це реально за умови, що ми отримаємо ваше погодження."),
C("«You have my word» means…",["I promise.","I disagree.","I am not sure."],0,"You have my word = Даю слово, I promise.","Що означає «You have my word»?")
]);
D('dl-c1-boundary','C1','Mediating a boundary dispute','Посередництво у спорі про межу',[
['Surveyor',"Thank you both for coming. My role today is not to take sides, but to explain what the measurements show and to help you find common ground.","Дякую, що обоє прийшли. Моя роль сьогодні не в тому, щоб ставати на чийсь бік, а в тому, щоб пояснити, що показують виміри, і допомогти вам знайти спільну позицію."],
['Mr Kovalenko',"Frankly, I don't see what there is to discuss. The fence has stood there since my father's time.","Чесно кажучи, я не бачу, що тут обговорювати. Огорожа стоїть там ще з часів мого батька."],
['Ms Melnyk',"That may be so, but the cadastral plan clearly shows the boundary about one and a half metres further east.","Можливо, але на кадастровому плані межа чітко проходить приблизно на півтора метра східніше."],
['Surveyor',"Both points are relevant. The fence indicates long-standing use, whereas the plan records the legal boundary. Our GNSS measurements confirm the plan, with an uncertainty of about three centimetres.","Обидва аргументи доречні. Огорожа свідчить про тривале користування, тоді як план фіксує юридичну межу. Наші ГНСС-виміри підтверджують план із невизначеністю близько трьох сантиметрів."],
['Mr Kovalenko',"So you're saying I've been using her land all these years?","Тобто ви кажете, що всі ці роки я користувався її землею?"],
['Surveyor',"Not necessarily. Boundary records from that period were often imprecise, and it's quite possible that the original plan was drawn inaccurately.","Не обов'язково. Записи про межі з того періоду часто були неточними, і цілком можливо, що початковий план накреслили неточно."],
['Ms Melnyk',"I have no wish to make things difficult, but I'd like the boundary to be formally clarified.","Я не хочу ускладнювати справу, але хотіла б, щоб межу офіційно уточнили."],
['Surveyor',"One option would be a boundary agreement, which both of you would sign and which we would then register. It would settle the matter without going to court.","Одним із варіантів була б угода про межу, яку підпишете ви обоє і яку ми потім зареєструємо. Це вирішило б питання без звернення до суду."],
['Mr Kovalenko',"I'd be willing to consider that, provided the fence can stay where it is for the time being.","Я готовий це розглянути за умови, що огорожа поки що залишиться на місці."]
],[
C("What is the surveyor's role in the meeting?",["to explain the measurements and help find common ground","to decide who owns the land after hearing both owners","to represent Ms Melnyk and defend her position"],0,"My role today is not to take sides, but to explain what the measurements show and to help you find common ground.","Яка роль геодезиста на зустрічі?"),
C("What do the GNSS measurements show?",["they confirm the cadastral plan","they confirm the fence line","they are too imprecise to use"],0,"Our GNSS measurements confirm the plan.","Що показують ГНСС-виміри?"),
C("According to the surveyor, what does the fence indicate?",["long-standing use","the legal boundary","an agreement between the neighbours"],0,"The fence indicates long-standing use, whereas the plan records the legal boundary.","Про що, за словами геодезиста, свідчить огорожа?"),
C("Why might the original plan be inaccurate?",["records from that period were often imprecise","the surveyor made an error today","the fence was moved last year"],0,"Boundary records from that period were often imprecise.","Чому початковий план міг бути неточним?"),
C("What solution does the surveyor propose?",["a signed and registered boundary agreement","moving the fence at once to the registered line","going to court to decide the question formally"],0,"One option would be a boundary agreement, which both of you would sign and which we would then register.","Яке рішення пропонує геодезист?"),
W("It would settle the matter without going ___ court.",["to"],"go to court = звернутися до суду.","Це вирішило б питання без звернення до суду."),
W("I'd consider it, ___ the fence can stay where it is. (on condition that)",["provided","providing","as long as"],"provided (that) = за умови, що.","Я розгляну це за умови, що огорожа залишиться на місці."),
C("«Find common ground» means…",["reach a position both sides can accept","measure the same piece of land twice","buy land together"],0,"Common ground = points on which both sides agree.","Що означає «find common ground»?")
]);
D('dl-c1-committee','C1','Answering a funding committee','Відповіді комісії, що фінансує проєкт',[
['Chair',"Thank you for the presentation. I'd like to start with the budget. Why is the cost of satellite data so high?","Дякую за презентацію. Хотів би почати з бюджету. Чому вартість супутникових даних така висока?"],
['Researcher',"It's a fair question. In fact, most of the imagery is freely available. The expense relates to the commercial high-resolution images, which we need to validate the free data.","Це слушне запитання. Насправді більшість знімків є у вільному доступі. Витрати стосуються комерційних знімків високої роздільності, які потрібні нам для перевірки безкоштовних даних."],
['Chair',"Couldn't you validate the results with drone surveys instead?","А чи не можна перевірити результати натомість зйомкою дронами?"],
['Researcher',"To some extent, yes, and we have included that in the plan. However, drones only cover small sites, so they can't replace satellite imagery for the whole region.","Певною мірою так, і ми це врахували в плані. Однак дрони охоплюють лише невеликі ділянки, тож не можуть замінити супутникові знімки для всього регіону."],
['Chair',"Another concern is sustainability. What will happen to the results once the funding ends?","Ще одне занепокоєння — сталість. Що буде з результатами, коли фінансування закінчиться?"],
['Researcher',"We intend to publish the dataset and the code under an open licence, so that regional authorities can keep using and updating them.","Ми маємо намір опублікувати набір даних і код за відкритою ліцензією, щоб регіональні органи могли й далі ними користуватися та оновлювати їх."],
['Chair',"And how do you plan to measure the project's impact?","А як ви плануєте вимірювати вплив проєкту?"],
['Researcher',"Our main indicator is the proportion of prioritised sites for which restoration begins within two years. We'll also track the total area restored.","Наш основний показник — частка пріоритетних ділянок, на яких рекультивація почнеться протягом двох років. Ми також відстежуватимемо загальну площу відновлених земель."],
['Chair',"Thank you. That's very clear. We'll inform you of our decision within a month.","Дякую. Усе дуже зрозуміло. Ми повідомимо вам про своє рішення протягом місяця."]
],[
C("Why is the cost of satellite data high?",["commercial high-resolution images are needed for validation","all the imagery has to be bought every year","the data are stored on very expensive servers"],0,"The expense relates to the commercial high-resolution images, which we need to validate the free data.","Чому вартість супутникових даних висока?"),
C("Why can't drones replace satellite imagery?",["they only cover small sites","they are too expensive","they cannot take photographs"],0,"Drones only cover small sites, so they can't replace satellite imagery for the whole region.","Чому дрони не можуть замінити супутникові знімки?"),
C("How will the results stay useful after the funding ends?",["they will be published under an open licence","the researcher will keep them private","a company will buy them"],0,"We intend to publish the dataset and the code under an open licence.","Як результати залишаться корисними після закінчення фінансування?"),
C("What is the main indicator of impact?",["the share of prioritised sites where restoration begins within two years","the number of articles published within the two years of funding","the amount of data collected from the satellite images"],0,"Our main indicator is the proportion of prioritised sites for which restoration begins within two years.","Який основний показник впливу?"),
W("It's a fair ___. (= a reasonable thing to ask)",["question"],"a fair question = слушне запитання.","Це слушне запитання."),
C("«To some extent» means…",["partly","completely","never"],0,"To some extent = partly, not entirely.","Що означає «to some extent»?")
]);
D('dl-c1-review','C1','Discussing reviewers\' comments','Обговорення зауважень рецензентів',[
['Student',"Have you had a chance to read the reviewers' comments?","Ви встигли прочитати зауваження рецензентів?"],
['Co-author',"I have. On the whole, they're positive, but Reviewer 2 raises a serious point about our sample size.","Так. Загалом вони позитивні, але другий рецензент порушує серйозне питання щодо розміру нашої вибірки."],
['Student',"Yes, I noticed that. She argues that thirty plots are insufficient to support our conclusions.","Так, я це помітив. Вона стверджує, що тридцяти ділянок недостатньо для підтвердження наших висновків."],
['Co-author',"She has a point, to be fair. Still, I think we can respond without collecting new data.","Чесно кажучи, вона має рацію. Проте, гадаю, ми можемо відповісти без збору нових даних."],
['Student',"How do you mean?","Як саме?"],
['Co-author',"We could run a sensitivity analysis and acknowledge the limitation explicitly in the discussion, rather than overstating the results.","Ми могли б провести аналіз чутливості та чітко визнати це обмеження в обговоренні, а не перебільшувати результати."],
['Student',"That makes sense. Should I also tone down the claim in the abstract? At the moment it says our method proves the approach works.","Це логічно. Чи варто також пом'якшити твердження в анотації? Зараз там сказано, що наш метод доводить, що підхід працює."],
['Co-author',"Definitely. Replace it with suggests. We want to be accurate rather than impressive.","Безумовно. Замініть на suggests. Нам потрібна точність, а не ефектність."],
['Student',"Understood. I'll draft the response letter by Thursday and send it to you for comments.","Зрозуміло. До четверга я підготую чернетку відповіді й надішлю вам для зауважень."]
],[
C("What is Reviewer 2's main criticism?",["the sample size is too small","the methods are not described","the English is poor"],0,"Reviewer 2 raises a serious point about our sample size.","У чому головна критика другого рецензента?"),
C("What do the co-authors decide to do instead of collecting new data?",["run a sensitivity analysis and state the limitation","repeat the whole survey with a larger sample of plots","ignore the comment and keep the original claim"],0,"We could run a sensitivity analysis and acknowledge the limitation explicitly in the discussion.","Що вони вирішують зробити замість збору нових даних?"),
C("Which change is made to the abstract?",["«proves» is replaced by «suggests»","the abstract is shortened by half","the title is changed to a shorter one"],0,"Replace it with suggests.","Яку зміну вносять в анотацію?"),
C("When will the student draft the response letter?",["by Thursday","by Friday","next month"],0,"I'll draft the response letter by Thursday.","Коли студент підготує чернетку відповіді?"),
W("She has a ___, to be fair. (= she is partly right)",["point"],"have a point = мати рацію.","Чесно кажучи, вона має рацію."),
C("«On the whole» means…",["in general","in detail","at the end"],0,"On the whole = in general, taking everything into account.","Що означає «on the whole»?")
]);
/* ---- register ---- */
D('dl-b2-budget','B2','Discussing a project budget','Обговорення бюджету проєкту',[
['Head','Thank you for coming. I\'d like to go through the budget for the UAV survey.','Дякую, що прийшли. Хочу пройтися по бюджету для зйомки дроном.'],
['Iryna','Of course. The biggest item is the equipment, which accounts for about forty per cent of the total.','Звісно. Найбільша стаття — обладнання, яке становить близько сорока відсотків загальної суми.'],
['Head','Could we reduce that? Do we really need a new camera?','Чи можна її зменшити? Нам справді потрібна нова камера?'],
['Iryna','I\'d recommend it. The old sensor produces noisy images, which would affect the accuracy of the model.','Я б радила. Старий сенсор дає зашумлені знімки, а це вплине на точність моделі.'],
['Head','I see your point. What if we rented one instead?','Розумію вашу думку. А якщо взяти камеру в оренду?'],
['Iryna','That would be cheaper in the short term, but over three years buying is more cost-effective.','Це було б дешевше в короткостроковій перспективі, але за три роки купівля вигідніша.'],
['Head','Fair enough. What about travel costs?','Слушно. А що з витратами на поїздки?'],
['Iryna','We\'ve allowed for six field trips, although we might need to cut one if fuel prices rise.','Ми закладаємо шість виїздів, хоча, можливо, доведеться скоротити один, якщо подорожчає пальне.'],
['Head','Let\'s keep a contingency of ten per cent. Could you send me a revised version by Thursday?','Залишімо резерв у десять відсотків. Чи могли б ви надіслати переглянуту версію до четверга?'],
['Iryna','Certainly. I\'ll include a short justification for each item.','Звісно. Я додам коротке обґрунтування кожної статті.']
],[
C("What is the largest budget item?",["equipment","travel","salaries"],0,"The biggest item is the equipment.","Яка найбільша стаття бюджету?"),
C("Why does Iryna recommend a new camera?",["The old sensor gives noisy images.","It is cheaper to rent a camera each time.","The old camera is lost and cannot be found."],0,"The old sensor produces noisy images.","Чому Ірина радить нову камеру?"),
C("Over three years, which option is better value?",["buying","renting","neither"],0,"Over three years buying is more cost-effective.","Який варіант вигідніший за три роки?"),
C("True, False or Not given? «The head wants to cancel all field trips.»",["True","False","Not given"],1,"They plan six trips and may cut one.","Правда, неправда чи не сказано? «Керівник хоче скасувати всі виїзди.»"),
W("Let\'s keep a ___ of ten per cent.",["contingency"],"A contingency is a reserve for unexpected costs.","Залишімо резерв у десять відсотків."),
C("Which phrase politely questions an idea?",["Could we reduce that?","Reduce it.","That is wrong."],0,"Could we …? is polite.","Яка фраза ввічливо ставить ідею під сумнів?")
]);
D('dl-b2-talkqa','B2','Questions after a conference talk','Запитання після доповіді на конференції',[
['Chair','Thank you for the presentation. Are there any questions?','Дякую за доповідь. Чи є запитання?'],
['Delegate','Thank you. I found your results very interesting. Could you tell us more about how you validated the classification?','Дякую. Ваші результати дуже цікаві. Чи могли б ви розповісти докладніше, як ви перевіряли класифікацію?'],
['Speaker','Certainly. We used an independent set of two hundred field points, which were not part of the training data.','Звісно. Ми використали незалежний набір із двохсот польових точок, які не входили до навчальних даних.'],
['Delegate','And what was the overall accuracy?','А яка була загальна точність?'],
['Speaker','Eighty-seven per cent, although it was lower for wetlands, where the classes overlap.','Вісімдесят сім відсотків, хоча для водно-болотних угідь вона нижча, бо класи перекриваються.'],
['Delegate','Would the method work in other regions?','Чи працюватиме метод в інших регіонах?'],
['Speaker','That\'s a good question. I think it would, but we haven\'t tested it yet. We plan to do so next year.','Гарне запитання. Гадаю, працюватиме, але ми ще не тестували. Плануємо це наступного року.'],
['Delegate','One last point: have you considered using radar data?','І ще одне: ви розглядали використання радарних даних?'],
['Speaker','Not yet, but it\'s an excellent suggestion. Perhaps we could discuss it after the session.','Ще ні, але це чудова пропозиція. Можливо, обговоримо це після сесії.'],
['Chair','I\'m afraid we are out of time. Let\'s thank the speaker once again.','На жаль, час вичерпано. Подякуймо доповідачеві ще раз.']
],[
C("How did the speaker validate the classification?",["with 200 independent field points","with the training data","with satellite images only"],0,"An independent set of two hundred field points.","Як доповідач перевіряв класифікацію?"),
C("What was the overall accuracy?",["87%","78%","92%"],0,"Eighty-seven per cent.","Яка загальна точність?"),
C("Why was accuracy lower for wetlands?",["The classes overlap.","There were no data.","The camera failed."],0,"It was lower for wetlands, where the classes overlap.","Чому для водно-болотних угідь точність нижча?"),
C("True, False or Not given? «The method has already been tested in other regions.»",["True","False","Not given"],1,"We haven't tested it yet.","Правда, неправда чи не сказано? «Метод уже тестували в інших регіонах.»"),
W("That\'s a good ___.",["question"],"We praise a question with That's a good question.","Це гарне запитання."),
C("Which phrase buys time before answering?",["That's a good question.","I don't care about that.","No, I don't think so."],0,"That's a good question. gives time to think.","Яка фраза дає час подумати перед відповіддю?")
]);
D('dl-b2-equipment','B2','Equipment failure at the site','Поломка обладнання на об\'єкті',[
['Anton','We have a problem. The GNSS receiver won\'t connect to the base station.','У нас проблема. ГНСС-приймач не підключається до базової станції.'],
['Maria','Have you checked the battery and the radio link?','Ви перевірили акумулятор і радіозв\'язок?'],
['Anton','Yes, the battery is fully charged, but the radio signal is very weak.','Так, акумулятор повністю заряджений, але радіосигнал дуже слабкий.'],
['Maria','It might be caused by the hill. Can you move the base station to a higher point?','Це може бути через пагорб. Чи можна перенести базову станцію на вищу точку?'],
['Anton','Probably, but it would take about forty minutes, and we\'re already behind schedule.','Імовірно, але це займе близько сорока хвилин, а ми вже відстаємо від графіка.'],
['Maria','Alternatively, we could use the network RTK service, provided there is mobile coverage.','Або ж можна скористатися мережевим RTK, якщо є мобільний зв\'язок.'],
['Anton','Let me check. Yes, there are two bars. It should work.','Перевірю. Так, є дві поділки. Має спрацювати.'],
['Maria','Good. Remember to record the settings, so that we can explain any differences in the report.','Добре. Не забудьте записати налаштування, щоб ми могли пояснити будь-які відмінності у звіті.'],
['Anton','Will do. If the accuracy drops, I\'ll let you know immediately.','Зроблю. Якщо точність погіршиться, одразу повідомлю.']
],[
C("What is the problem?",["The receiver cannot connect to the base station.","The drone has been lost during the survey flight.","The battery of the receiver is completely empty."],0,"The receiver won't connect to the base station.","У чому проблема?"),
C("What is the likely cause?",["a hill blocking the radio signal","a broken screen on the controller of the rover","a software update that failed during the night"],0,"It might be caused by the hill.","Яка ймовірна причина?"),
C("What is the alternative solution?",["network RTK service","a new receiver","waiting until tomorrow"],0,"We could use the network RTK service.","Яке альтернативне рішення?"),
C("True, False or Not given? «The team is ahead of schedule.»",["True","False","Not given"],1,"We're already behind schedule.","Правда, неправда чи не сказано? «Команда випереджає графік.»"),
W("Remember to ___ the settings.",["record"],"record = write down.","Не забудьте записати налаштування."),
C("What does «provided there is coverage» mean?",["only if there is coverage","even without coverage","because there is coverage"],0,"provided = on condition that.","Що означає «provided there is coverage»?")
]);
D('dl-c1-admission','C1','A PhD admission interview','Співбесіда для вступу до аспірантури',[
['Panel','Thank you for coming. Could you begin by summarising your proposed research?','Дякуємо, що прийшли. Чи могли б ви почати зі стислого викладу запропонованого дослідження?'],
['Applicant','Certainly. My project aims to develop a geospatial framework for prioritising the restoration of degraded land, combining satellite and UAV data with cadastral information.','Звісно. Мій проєкт має на меті розробити геопросторову методику пріоритизації відновлення деградованих земель, поєднуючи супутникові та дронові дані з кадастровою інформацією.'],
['Panel','What would you say is the main novelty of your approach?','Що, на вашу думку, становить головну новизну вашого підходу?'],
['Applicant','Existing studies tend to assess land condition in isolation. By integrating ownership and legal constraints, the framework would indicate not only where restoration is needed, but also where it is actually feasible.','Наявні дослідження зазвичай оцінюють стан земель окремо. Інтегруючи дані про власність і правові обмеження, методика вказуватиме не лише, де потрібне відновлення, а й де воно реально можливе.'],
['Panel','That is ambitious. What do you see as the greatest risk to the project?','Це амбітно. Який, на вашу думку, найбільший ризик проєкту?'],
['Applicant','Probably data quality. Cadastral records are often incomplete, so I intend to include an uncertainty analysis and to validate the results against field surveys.','Імовірно, якість даних. Кадастрові записи часто неповні, тому я планую включити аналіз невизначеності та перевірити результати польовими вимірюваннями.'],
['Panel','You have no publications yet. How will you address this?','У вас ще немає публікацій. Як ви це виправите?'],
['Applicant','That is a fair point. I plan to submit a literature review within the first year and a methods paper by the end of the second.','Слушне зауваження. Я планую подати літературний огляд протягом першого року та статтю про методи до кінця другого.'],
['Panel','Thank you. Do you have any questions for us?','Дякуємо. Чи є у вас запитання до нас?']
],[
C("What does the applicant's project aim to develop?",["a framework for prioritising land restoration","a new satellite for land monitoring","a legal database of land owners"],0,"A geospatial framework for prioritising restoration.","Що має на меті розробити проєкт заявника?"),
C("What is the main novelty?",["integrating ownership and legal constraints","using a new type of drone for faster surveys","using only field data instead of satellite images"],0,"By integrating ownership and legal constraints …","У чому головна новизна?"),
C("What does the applicant see as the main risk?",["data quality","funding","time"],0,"Probably data quality.","Який головний ризик бачить заявник?"),
C("True, False or Not given? «The applicant has several publications.»",["True","False","Not given"],1,"You have no publications yet.","Правда, неправда чи не сказано? «У заявника є кілька публікацій.»"),
W("Existing studies ___ to assess land in isolation.",["tend"],"tend to = usually do something.","Наявні дослідження зазвичай оцінюють землі окремо."),
C("Which phrase acknowledges criticism politely?",["That is a fair point.","You are wrong.","I disagree completely."],0,"That is a fair point. accepts criticism.","Яка фраза ввічливо визнає критику?")
]);
D('dl-c1-datasharing','C1','Negotiating a data-sharing agreement','Переговори про угоду щодо обміну даними',[
['Partner','Thank you for meeting us. We would like to discuss how your institute might share the UAV dataset with ours.','Дякуємо за зустріч. Ми хотіли б обговорити, як ваш інститут міг би поділитися дронним набором даних із нашим.'],
['Oleksandr','We are open to it in principle, provided that the data are used only for research and that our team is credited.','Ми принципово відкриті, за умови що дані використовуватимуть лише для досліджень, а наша команда буде вказана як автор.'],
['Partner','That seems reasonable. Would you require co-authorship on any resulting papers?','Це розумно. Чи вимагатимете ви співавторства в усіх майбутніх статтях?'],
['Oleksandr','Not necessarily. Acknowledgement would suffice, unless our staff contribute substantially to the analysis.','Не обов\'язково. Достатньо буде подяки, якщо наші працівники суттєво не долучаються до аналізу.'],
['Partner','Understood. What about the raw images? Some of them cover private property.','Зрозуміло. А що з вихідними знімками? Деякі охоплюють приватні володіння.'],
['Oleksandr','That is a legitimate concern. We could share orthomosaics and elevation models rather than the raw images, which would mitigate the privacy risk.','Це слушне занепокоєння. Ми могли б передати ортофотоплани й моделі висот замість вихідних знімків, що зменшить ризик для приватності.'],
['Partner','That would be acceptable. How long would the agreement remain in force?','Це прийнятно. Скільки діятиме угода?'],
['Oleksandr','I would suggest three years, with an option to renew by mutual consent.','Я пропоную три роки з можливістю продовження за взаємною згодою.'],
['Partner','Let us draft the terms and send them to you for review.','Підготуймо умови й надішлемо вам на розгляд.']
],[
C("Under what condition is Oleksandr willing to share the data?",["use only for research and credit his team","payment in advance for the whole dataset","co-authorship on every paper that uses the data"],0,"Provided that the data are used only for research and that our team is credited.","За якої умови Олександр готовий поділитися даними?"),
C("What would he share instead of raw images?",["orthomosaics and elevation models","only summary reports and tables","nothing, because the data are private"],0,"Orthomosaics and elevation models rather than raw images.","Чим він поділиться замість вихідних знімків?"),
C("Why not share raw images?",["privacy risk","the files are too large","they are lost"],0,"Some cover private property.","Чому не передавати вихідні знімки?"),
C("True, False or Not given? «The agreement is for one year.»",["True","False","Not given"],1,"I would suggest three years.","Правда, неправда чи не сказано? «Угода на один рік.»"),
W("We are open to it in ___.",["principle"],"in principle = in general, before details.","Ми принципово відкриті до цього."),
C("What does «unless» mean in «unless staff contribute substantially»?",["if they do not","because they do","after they do"],0,"unless = if … not.","Що означає «unless»?")
]);
D('dl-c1-timeline','C1','Revising the research timeline with a supervisor','Перегляд графіка дослідження з науковим керівником',[
['Supervisor','You\'ve had some delays in the fieldwork. Where do we stand?','У вас були затримки з польовими роботами. Що маємо?'],
['Student','Two of the six sites are still outstanding, largely because of access restrictions. I had anticipated this, but not to this extent.','Два з шести об\'єктів ще не виконані, здебільшого через обмеження доступу. Я це передбачав, але не в такому обсязі.'],
['Supervisor','Could you reprioritise, so that the most representative sites are surveyed first?','Чи могли б ви змінити пріоритети, щоб спершу обстежити найрепрезентативніші об\'єкти?'],
['Student','I could, although that would postpone the analysis of the remaining two. Alternatively, I could replace them with accessible sites of similar type.','Міг би, хоча це відкладе аналіз двох решти. Або ж я міг би замінити їх доступними об\'єктами схожого типу.'],
['Supervisor','The second option seems more sensible, as long as you justify the substitution in the methodology.','Другий варіант розумніший, якщо ви обґрунтуєте заміну в методології.'],
['Student','Understood. I\'ll document the selection criteria and discuss the limitations explicitly.','Зрозуміло. Я задокументую критерії вибору й прямо обговорю обмеження.'],
['Supervisor','Good. And what about the paper? Are you on track for the January deadline?','Добре. А що зі статтею? Ви вкладаєтеся в січневий дедлайн?'],
['Student','Realistically, no. I\'d like to request a four-week extension, which would allow me to include the new data.','Реалістично — ні. Я хотів би попросити продовження на чотири тижні, що дозволить включити нові дані.'],
['Supervisor','I\'ll support that, but let\'s agree on interim milestones so that we don\'t lose momentum.','Я підтримаю, але давайте погодимо проміжні віхи, щоб не втратити темп.']
],[
C("How many sites are still outstanding?",["two","four","six"],0,"Two of the six sites are still outstanding.","Скільки об'єктів ще не виконано?"),
C("Why were there delays?",["access restrictions","bad weather","broken equipment"],0,"Largely because of access restrictions.","Чому виникли затримки?"),
C("What does the supervisor prefer?",["replacing sites with similar accessible ones","cancelling the fieldwork and using old data","postponing the analysis until next summer"],0,"The second option seems more sensible.","Що воліє керівник?"),
C("True, False or Not given? «The student asks for a four-week extension.»",["True","False","Not given"],0,"I'd like to request a four-week extension.","Правда, неправда чи не сказано? «Студент просить продовження на чотири тижні.»"),
W("Let\'s agree on interim ___.",["milestones"],"Milestones are checkpoints in a project.","Погодимо проміжні віхи."),
C("What does «as long as you justify it» express?",["a condition","a reason in the past","a contrast"],0,"as long as = on condition that.","Що виражає «as long as you justify it»?")
]);
D('dl-b2-journal','B2','Choosing a journal for a paper','Вибір журналу для статті',[
['Student','I\'ve finished the draft. I\'m not sure which journal to target.','Я завершив чернетку. Не певен, який журнал обрати.'],
['Supervisor','What are your priorities: a high impact factor, a quick decision, or open access?','Які ваші пріоритети: високий імпакт-фактор, швидке рішення чи відкритий доступ?'],
['Student','Open access is important, because the data are meant to be reused. But I also need the paper to count towards my degree.','Відкритий доступ важливий, бо дані мають використовувати повторно. Але стаття також має зараховуватися для мого ступеня.'],
['Supervisor','Then check whether the journal is indexed in Scopus or Web of Science. Some open-access journals are not reputable.','Тоді перевірте, чи журнал індексується в Scopus або Web of Science. Деякі журнали відкритого доступу ненадійні.'],
['Student','How can I tell if a journal is predatory?','Як визначити, що журнал хижацький?'],
['Supervisor','Look at the editorial board, the peer-review process, and whether they send unsolicited emails promising fast publication.','Подивіться на редколегію, процес рецензування й чи надсилають вони небажані листи з обіцянкою швидкої публікації.'],
['Student','I see. And what about article processing charges?','Зрозуміло. А що з оплатою за публікацію?'],
['Supervisor','Many journals charge fees, but the university may cover them. Ask the library before you submit.','Багато журналів беруть плату, але університет може її покрити. Запитайте в бібліотеці, перш ніж подавати.'],
['Student','Thank you. I\'ll make a shortlist of three journals and send it to you.','Дякую. Складу короткий список із трьох журналів і надішлю вам.']
],[
C("Why is open access important to the student?",["The data are meant to be reused.","It is cheaper for the university to pay for it.","It is faster than any other kind of publication."],0,"The data are meant to be reused.","Чому відкритий доступ важливий для студента?"),
C("What should the student check first?",["whether the journal is indexed","the colour of the cover","the number of pages"],0,"Check whether the journal is indexed in Scopus or Web of Science.","Що студент має перевірити передусім?"),
C("Which is a warning sign of a predatory journal?",["unsolicited emails promising fast publication","a clear editorial board with named experts","a transparent peer review with two reports"],0,"Unsolicited emails promising fast publication.","Що є ознакою хижацького журналу?"),
C("True, False or Not given? «The university may pay the publication fee.»",["True","False","Not given"],0,"The university may cover them.","Правда, неправда чи не сказано? «Університет може оплатити публікацію.»"),
W("Many journals charge article processing ___.",["charges","fees"],"APC = article processing charge.","Багато журналів беруть плату за обробку статті."),
C("What does «reputable» mean?",["having a good reputation","very expensive to publish in","new and not yet indexed"],0,"reputable = trusted and respected.","Що означає «reputable»?")
]);
D('dl-b2-poster','B2','At a poster session','На постерній сесії',[
['Visitor','Hello. Could you walk me through your poster?','Добрий день. Чи могли б ви провести мене по постеру?'],
['Presenter','Of course. In short, we compared three methods for estimating soil moisture from satellite data.','Звісно. Коротко: ми порівняли три методи оцінювання вологості ґрунту за супутниковими даними.'],
['Visitor','Which one performed best?','Який спрацював найкраще?'],
['Presenter','The machine-learning model, with an error of about three per cent. You can see the comparison in this graph.','Модель машинного навчання, із похибкою близько трьох відсотків. Порівняння видно на цьому графіку.'],
['Visitor','Interesting. What data did you use for training?','Цікаво. Які дані ви використали для навчання?'],
['Presenter','Field measurements from forty sites over two growing seasons.','Польові вимірювання з сорока майданчиків за два вегетаційні сезони.'],
['Visitor','Do you think the results are transferable to a different climate?','Чи вважаєте ви, що результати придатні для іншого клімату?'],
['Presenter','Not without recalibration. That\'s one of the limitations we mention in the conclusion.','Не без повторного калібрування. Це одне з обмежень, які ми згадуємо у висновку.'],
['Visitor','Thank you. Is there a paper I could read?','Дякую. Чи є стаття, яку я міг би прочитати?'],
['Presenter','It\'s in review, but you can scan this QR code for the preprint.','Вона на рецензуванні, але за цим QR-кодом можна відкрити препринт.']
],[
C("What did the study compare?",["three methods for estimating soil moisture","three drones for field surveys","three countries with similar soils"],0,"We compared three methods for estimating soil moisture.","Що порівнювало дослідження?"),
C("Which method was best?",["the machine-learning model","the simplest model with only two inputs","a manual method done by two experts"],0,"The machine-learning model.","Який метод був найкращим?"),
C("How many sites did the training data come from?",["forty","four","four hundred"],0,"Forty sites over two growing seasons.","З якої кількості майданчиків були дані для навчання?"),
C("True, False or Not given? «The results work in any climate without changes.»",["True","False","Not given"],1,"Not without recalibration.","Правда, неправда чи не сказано? «Результати працюють у будь-якому кліматі без змін.»"),
W("Could you walk me ___ your poster?",["through"],"walk someone through = explain step by step.","Чи могли б ви провести мене по постеру?"),
C("What is a preprint?",["a paper before peer review is completed","a short summary printed on a poster","a paper published after the review"],0,"A preprint is shared before or during peer review.","Що таке препринт?")
]);
D('dl-c1-interim','C1','Defending an interim report','Захист проміжного звіту',[
['Chair','Please present the main findings of your interim report.','Будь ласка, представте основні результати вашого проміжного звіту.'],
['Student','Over the past year, I have completed the literature review and collected UAV data at four of the planned six sites. Preliminary results indicate that vegetation recovery is strongly related to the age of reclamation.','Протягом минулого року я завершив огляд літератури й зібрав дані дроном на чотирьох із запланованих шести об\'єктів. Попередні результати свідчать, що відновлення рослинності тісно пов\'язане з віком рекультивації.'],
['Member','How confident are you in that relationship, given the small sample?','Наскільки ви впевнені в цьому зв\'язку з огляду на малу вибірку?'],
['Student','I acknowledge the limitation. At this stage, the correlation is moderate, so I would regard it as indicative rather than conclusive. The remaining sites should strengthen the analysis.','Я визнаю це обмеження. На цьому етапі кореляція помірна, тому я вважаю її радше індикативною, ніж остаточною. Решта об\'єктів має посилити аналіз.'],
['Member','Have you considered confounding factors, such as soil type?','Ви враховували зовнішні чинники, як-от тип ґрунту?'],
['Student','Yes. I intend to include soil type and slope as covariates in the regression model.','Так. Я планую включити тип ґрунту й ухил як коваріати в регресійну модель.'],
['Chair','What changes, if any, do you propose to the original plan?','Які зміни, якщо такі є, ви пропонуєте до початкового плану?'],
['Student','I propose to add a short validation campaign in spring, which would improve confidence in the classification.','Я пропоную додати коротку валідаційну кампанію навесні, що підвищить упевненість у класифікації.'],
['Chair','Thank you. We will deliberate and let you know the outcome.','Дякуємо. Ми обговоримо й повідомимо результат.']
],[
C("How many sites has the student surveyed so far?",["four of six","six of six","two of six"],0,"Four of the planned six sites.","Скільки об'єктів обстежено на цей момент?"),
C("What do preliminary results indicate?",["recovery is related to the age of reclamation","recovery is not related to the age of the site","vegetation has disappeared at most of the sites"],0,"Vegetation recovery is strongly related to the age of reclamation.","Що свідчать попередні результати?"),
C("How does the student describe the correlation?",["moderate and indicative","very strong and conclusive","absent"],0,"Moderate; indicative rather than conclusive.","Як студент оцінює кореляцію?"),
C("True, False or Not given? «The student ignores confounding factors.»",["True","False","Not given"],1,"He intends to include soil type and slope as covariates.","Правда, неправда чи не сказано? «Студент ігнорує зовнішні чинники.»"),
W("The result is ___ rather than conclusive.",["indicative"],"indicative = suggesting, but not proving.","Результат радше індикативний, ніж остаточний."),
C("What does «covariate» mean?",["an additional variable in a model","a type of drone used for vegetation surveys","a final result that confirms the main hypothesis"],0,"A covariate is an extra explanatory variable.","Що означає «covariate»?")
]);
D('dl-c1-authorship','C1','Discussing authorship order','Обговорення порядку авторів',[
['Supervisor','Before we submit, we need to agree on the author list and the order.','Перш ніж подавати, нам треба погодити список і порядок авторів.'],
['Student','I wrote the manuscript and did most of the data processing, so I assumed I would be the first author.','Я написав рукопис і виконав більшість обробки даних, тому припускав, що буду першим автором.'],
['Supervisor','That seems right. Anton designed the sampling scheme, though. Should he be a co-author?','Це справедливо. Але схему відбору проб розробив Антон. Чи варто йому бути співавтором?'],
['Student','I think so, as his contribution was substantial. By contrast, the technician who helped in the field could be mentioned in the acknowledgements.','Гадаю, так, бо його внесок був суттєвим. Натомість техніка, який допомагав у полі, можна згадати в подяках.'],
['Supervisor','Agreed. Most journals follow criteria such as the ICMJE guidelines: a substantial contribution, drafting or revising, approval of the final version, and accountability.','Погоджуюсь. Більшість журналів дотримується таких критеріїв, як настанови ICMJE: суттєвий внесок, написання чи редагування, затвердження остаточної версії й відповідальність.'],
['Student','Should the order reflect the size of each contribution?','Чи має порядок відображати розмір внеску кожного?'],
['Supervisor','Usually, yes. The corresponding author is often the supervisor, who takes responsibility for communication with the journal.','Зазвичай так. Автором для листування часто є керівник, який відповідає за зв\'язок із журналом.'],
['Student','That works for me. I\'ll prepare a short contribution statement for the submission.','Мене це влаштовує. Я підготую коротку заяву про внесок для подання.']
],[
C("Why does the student expect to be first author?",["He wrote the manuscript and processed most data.","He is the oldest member of the team.","He paid the publication fee himself."],0,"I wrote the manuscript and did most of the data processing.","Чому студент очікує бути першим автором?"),
C("What did Anton contribute?",["the sampling scheme","the manuscript","the funding"],0,"Anton designed the sampling scheme.","Що зробив Антон?"),
C("Where could the technician be mentioned?",["in the acknowledgements","as first author of the paper on the data","nowhere, because technicians are never mentioned"],0,"Could be mentioned in the acknowledgements.","Де можна згадати техніка?"),
C("True, False or Not given? «The corresponding author is often the supervisor.»",["True","False","Not given"],0,"The corresponding author is often the supervisor.","Правда, неправда чи не сказано? «Автор для листування часто керівник.»"),
W("His contribution was ___.",["substantial"],"substantial = large and important.","Його внесок був суттєвим."),
C("What does «By contrast» show?",["a difference","an example","a result"],0,"By contrast introduces a contrast.","Що показує «By contrast»?")
]);
window.TRACKS=window.TRACKS||[];
window.TRACKS.push({id:'talk',name:'Діалоги',short:'Діалоги',blurb:'Розмови для щоденних і робочих ситуацій: знайомство, кафе, готель, лікар, оренда, скарга, зустріч із керівником, конференція. Читайте репліки, слухайте їх і відповідайте на запитання.',how:'Діалоги розподілено за складністю: A1, A2, B1, B2, C1. Під час запитань діалог можна відкрити кнопкою «Показати текст». Переклад є під текстом.',units});
window.TR=Object.assign(window.TR||{},TRS);
})();
