"""Author reviewed opening-spread selections, not an exhaustive textbook transcription."""
import json,copy
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
lessons=[]
def unit(n,page,words,verbs,phrases):
 items=[]
 for kind,raw in [('word',words),('verb',verbs),('phrase',phrases)]:
  for line in raw.strip().splitlines():
   if not line.strip():continue
   gr,ru,en=line.split('|');items.append(dict(id=f'ellinika-a-{n}-{len(items)+1}',greek=gr,russian=ru,english=en,kind=kind,sourcePages=[page,page+1]))
 assert len({w['greek'] for w in items})==len(items),n
 lessons.append(dict(id=f'a2-{n}',number=n,level='A2',sourcePages=[page,page+1],reviewStatus='reviewed-opening-selection',scope='Selected vocabulary from the visually reviewed opening spread. Lemmas and articles normalised; original translations. Not an exhaustive inventory of the whole unit.',words=items))
unit(1,14,'''εγώ|я|I
εσύ|ты|you (singular)
εσείς|вы|you (plural or polite)
εδώ|здесь|here
από|из, от|from
ναι|да|yes
όχι|нет|no
ο κύριος|господин|Mr, gentleman
ο Καναδάς|Канада|Canada
η Αλβανία|Албания|Albania
το Μεξικό|Мексика|Mexico''','''είμαι|быть|be
λέω|говорить, называть|say, call''','''Γεια σας!|Здравствуйте! / До свидания!|Hello! / Goodbye! (polite or plural)
Γεια σου!|Привет! / Пока!|Hello! / Goodbye! (informal)
Πώς σε λένε;|Как тебя зовут?|What is your name?
Από πού είσαι;|Откуда ты?|Where are you from?
Από δω η Βέρα.|Познакомьтесь, это Вера.|This is Vera.''')
unit(2,24,'''το τηλέφωνο|телефон|telephone
ο δρόμος|улица, дорога|street, road
η Ελλάδα|Греция|Greece
η Αθήνα|Афины|Athens
ο Πειραιάς|Пирей|Piraeus
κοντά|близко|near
ακριβώς|точно|exactly
καλά|хорошо|well
πού|где, куда|where
πώς|как|how''','''μένω|жить, оставаться|live, stay
έχω|иметь|have
κάνω|делать|do
είμαι|быть|be''','''Πού μένεις;|Где ты живёшь?|Where do you live?
Τι κάνεις;|Как дела?|How are you?
Μια χαρά!|Всё прекрасно!|Very well!
Έχεις τηλέφωνο;|У тебя есть телефон?|Do you have a telephone?
Μένεις εδώ κοντά;|Ты живёшь здесь поблизости?|Do you live near here?''')
unit(3,38,'''η οικογένεια|семья|family
ο πατέρας|отец|father
η μητέρα|мать|mother
ο αδελφός|брат|brother
ο γιος|сын|son
η γυναίκα|женщина, жена|woman, wife
ο άντρας|мужчина, муж|man, husband
το παιδί|ребёнок|child
η φωτογραφία|фотография|photograph
η δουλειά|работа|work, job
το καφενείο|кофейня|coffee house
παντρεμένος / παντρεμένη|женатый / замужняя|married''','''είμαι|быть|be
λέω|говорить, называть|say, call
έχω|иметь|have
κάνω|делать|do''','''Αυτή είναι η οικογένειά μου.|Это моя семья.|This is my family.
Ποιος είναι αυτός;|Кто это (он)?|Who is he?
Τι δουλειά κάνεις;|Кем ты работаешь?|What do you do for a living?
Έχεις παιδιά;|У тебя есть дети?|Do you have children?''')
unit(4,48,'''ελληνικά|греческий язык|Greek language
αγγλικά|английский язык|English language
ισπανικά|испанский язык|Spanish language
το πάρκο|парк|park
ο κινηματογράφος|кинотеатр|cinema
η τράπεζα|банк|bank
ο δρόμος|улица, дорога|street, road
λίγο|немного|a little
καθόλου|совсем не|not at all
εκεί|там|there''','''μιλάω|говорить, разговаривать|speak
καταλαβαίνω|понимать|understand
ξέρω|знать|know
ψάχνω|искать|look for
βλέπω|видеть|see
ευχαριστώ|благодарить|thank''','''Συγγνώμη, δεν καταλαβαίνω.|Извините, я не понимаю.|Sorry, I do not understand.
Μιλάτε ελληνικά;|Вы говорите по-гречески?|Do you speak Greek?
Όχι, καθόλου.|Нет, совсем нет.|No, not at all.
Βλέπετε την τράπεζα;|Вы видите банк?|Can you see the bank?''')
unit(6,66,'''το λεωφορείο|автобус|bus
το τρόλεϊ|троллейбус|trolleybus
το μετρό|метро|metro
το τραμ|трамвай|tram
το εισιτήριο|билет|ticket
η στάση|остановка|stop
το κέντρο|центр|centre
το περίπτερο|киоск|kiosk
το ευρώ|евро|euro
το λεπτό|минута; евроцент|minute; euro cent
η ώρα|время, час|time, hour
επόμενος|следующий|next''','''πηγαίνω|идти, ехать|go
περνάω|проходить, проезжать|pass
σταματάω|останавливаться|stop
αργώ|опаздывать, задерживаться|be late
θέλω|хотеть|want''','''Με συγχωρείτε.|Извините меня.|Excuse me.
Περνάει από το κέντρο;|Он проезжает через центр?|Does it go through the centre?
Πόσο κάνει;|Сколько стоит?|How much is it?
Τι ώρα είναι;|Который час?|What time is it?
Κάθε πότε περνάει;|Как часто он ходит?|How often does it run?''')
unit(7,80,'''το πρωί|утро|morning
το μεσημέρι|полдень|midday
το απόγευμα|вторая половина дня|afternoon
το βράδυ|вечер|evening
η Κυριακή|воскресенье|Sunday
η μέρα|день|day
η εβδομάδα|неделя|week
ο μήνας|месяц|month
ο χρόνος|год; время|year; time
το γυμναστήριο|спортзал|gym
νωρίς|рано|early
συχνά|часто|often''','''ξυπνάω|просыпаться|wake up
δουλεύω|работать|work
τρώω|есть, кушать|eat
βλέπω|видеть, смотреть|see, watch
βγαίνω|выходить|go out
τηλεφωνώ|звонить|phone''','''Πόσον καιρό είσαι εδώ;|Как давно ты здесь?|How long have you been here?
Κάνουμε παρέα.|Мы проводим время вместе.|We spend time together.
Πάω για ύπνο.|Я иду спать.|I am going to bed.
Ωραία ιδέα!|Отличная идея!|Great idea!''')
unit(8,94,'''το νερό|вода|water
το μπουκαλάκι|маленькая бутылка|small bottle
το ψυγείο|холодильник|fridge
η εφημερίδα|газета|newspaper
η απόδειξη|чек|receipt
τα ρέστα|сдача|change (money)
τα ψιλά|мелочь|small change
ο χυμός|сок|juice
η σοκολάτα|шоколад|chocolate
το παγωτό|мороженое|ice cream
το τσιγάρο|сигарета|cigarette
το περίπτερο|киоск|kiosk''','''αγοράζω|покупать|buy
θέλω|хотеть|want
έχω|иметь|have
κάνω|делать; стоить|do; cost
παίρνω|брать|take''','''Θα ήθελα…|Я хотел(а) бы…|I would like…
Κάτι άλλο;|Что-нибудь ещё?|Anything else?
Ορίστε.|Вот, пожалуйста.|Here you are.
Τα ρέστα σας.|Ваша сдача.|Your change.''')
unit(9,108,'''το κινητό|мобильный телефон|mobile phone
η κάρτα|карта|card
η σύνδεση|подключение, контракт|connection, contract
το μοντέλο|модель|model
η μάρκα|марка, бренд|brand
η φωτογραφική μηχανή|фотоаппарат|camera
η ταυτότητα|удостоверение личности|identity card
το διαβατήριο|паспорт|passport
η υπογραφή|подпись|signature
η εγγύηση|гарантия|warranty
τα μετρητά|наличные|cash
ακριβός|дорогой|expensive
καινούριος|новый|new
μικρός|маленький|small''','''κοστίζω|стоить|cost
πληρώνω|платить|pay
χρειάζομαι|нуждаться|need
αρέσω|нравиться|be pleasing to
δίνω|давать|give''','''Πόσο κοστίζει;|Сколько это стоит?|How much does it cost?
Μετρητά ή με κάρτα;|Наличными или картой?|Cash or card?
Δεν είμαι σίγουρος.|Я не уверен.|I am not sure.
Θέλω τη γνώμη σου.|Я хочу узнать твоё мнение.|I want your opinion.''')
unit(11,132,'''το σπίτι|дом|house
το διαμέρισμα|квартира|flat, apartment
το ενοίκιο|арендная плата|rent
ο όροφος|этаж|floor, storey
το σαλόνι|гостиная|living room
η κουζίνα|кухня|kitchen
η αγγελία|объявление|advertisement
η πολυκατοικία|многоквартирный дом|block of flats
το φαρμακείο|аптека|pharmacy
η πόρτα|дверь|door
απέναντι|напротив|opposite
κοντά|близко|near''','''ψάχνω|искать|look for
νοικιάζω|снимать или сдавать в аренду|rent, let
θυμάμαι|помнить|remember
φεύγω|уходить, уезжать|leave
τηλεφωνώ|звонить|phone''','''Σε ποιον όροφο είναι;|На каком этаже это находится?|Which floor is it on?
Πόσο είναι το ενοίκιο;|Какая арендная плата?|How much is the rent?
Τώρα θυμάμαι.|Теперь я вспомнил(а).|Now I remember.
Πού είναι η αγγελία;|Где объявление?|Where is the advertisement?''')
unit(12,150,'''το ταξίδι|путешествие|trip
το Σαββατοκύριακο|выходные|weekend
το αεροπλάνο|самолёт|aeroplane
το εισιτήριο|билет|ticket
το Ίντερνετ|интернет|Internet
η τελευταία στιγμή|последний момент|last moment
η Παρασκευή|пятница|Friday
το απόγευμα|вторая половина дня|afternoon
χθες|вчера|yesterday
προχθές|позавчера|the day before yesterday
φτηνός|дешёвый|cheap
κλειστός|закрытый|closed''','''ταξιδεύω|путешествовать|travel
γυρίζω|возвращаться|return
κλείνω|закрывать; бронировать|close; book
αποφασίζω|решать, принимать решение|decide
πηγαίνω|идти, ехать|go
φεύγω|уходить, уезжать|leave''','''Πού ήσουν;|Где ты был(а)?|Where were you?
Πώς περάσατε χθες;|Как вы провели вчерашний день?|How did you spend yesterday?
Τα λέμε από κοντά.|Увидимся лично.|See you in person.
Τι λες;|Что ты говоришь? / Неужели?|What are you saying? / Really?''')
unit(13,166,'''η ιστορία|история|story
η ζωή|жизнь|life
ο φίλος|друг|friend
το σχολείο|школа|school
το πρόβλημα|проблема|problem
η υγεία|здоровье|health
οι διακοπές|каникулы, отпуск|holidays
η πρακτική|практика, стажировка|practical training
η γλώσσα|язык|language
ο δημοσιογράφος|журналист|journalist
πέρυσι|в прошлом году|last year
μαζί|вместе|together''','''γεννιέμαι|рождаться|be born
μεγαλώνω|расти|grow up
γνωρίζω|знакомиться; знать|meet; know
παντρεύομαι|вступать в брак|get married
μαθαίνω|учить, узнавать|learn
βοηθάω|помогать|help''','''Χρόνια πολλά!|С праздником! / С днём рождения!|Happy birthday! / Best wishes!
Να είσαι καλά!|Всего тебе хорошего!|All the best!
Τέλος καλό, όλα καλά.|Всё хорошо, что хорошо кончается.|All is well that ends well.
Χίλια ευχαριστώ.|Огромное спасибо.|Thank you so much.''')
unit(14,184,'''η ταβέρνα|таверна|tavern
ο σερβιτόρος|официант|waiter
τα ορεκτικά|закуски|starters
η πατάτα|картофель|potato
το κρέας|мясо|meat
το ψάρι|рыба|fish
το κρασί|вино|wine
η χωριάτικη|греческий деревенский салат|Greek village salad
η παρέα|компания друзей|group of friends
η καρέκλα|стул|chair
κόκκινος|красный|red
λευκός|белый|white''','''παραγγέλνω|заказывать|order
πίνω|пить|drink
τρώω|есть, кушать|eat
φέρνω|приносить|bring
προτιμάω|предпочитать|prefer
έρχομαι|приходить, приезжать|come''','''Τι θα πάρουμε;|Что мы закажем?|What shall we order?
Τι θα πιούμε;|Что мы будем пить?|What shall we drink?
Είστε έτοιμοι;|Вы готовы?|Are you ready?
Θα σας πω κάτι.|Я вам кое-что скажу.|I will tell you something.''')
unit(16,212,'''η βόλτα|прогулка|walk, outing
ο καφές|кофе|coffee
η ταινία|фильм|film
ο πονοκέφαλος|головная боль|headache
το διάλειμμα|перерыв|break
η πλατεία|площадь|square
ο δάσκαλος|учитель|teacher
το μάθημα|урок|lesson
η επανάληψη|повторение|revision
η εξέταση|экзамен|examination
η εργασία|работа, задание|work, assignment
κουρασμένος|уставший|tired''','''προτείνω|предлагать|suggest
μπορώ|мочь|can, be able to
προτιμάω|предпочитать|prefer
τελειώνω|заканчивать|finish
στέλνω|отправлять|send
συμφωνώ|соглашаться|agree''','''Πάμε βόλτα;|Пойдём гулять?|Shall we go for a walk?
Δεν έχω κέφι.|У меня нет настроения.|I am not in the mood.
Σύμφωνοι;|Договорились?|Agreed?
Καλή ιδέα!|Хорошая идея!|Good idea!''')
unit(17,232,'''η εμπειρία|опыт|experience
η προϋπηρεσία|предыдущий опыт работы|previous work experience
το βιογραφικό σημείωμα|резюме|CV
ο μισθός|зарплата|salary
η εταιρεία|компания|company
η θέση|должность, место|position, place
ο υπάλληλος|служащий, сотрудник|employee
το ξενοδοχείο|гостиница|hotel
ο φοιτητής|студент|university student
το επάγγελμα|профессия|profession
η διεύθυνση|адрес|address
ο φάκελος|конверт; папка|envelope; folder''','''ενδιαφέρομαι|интересоваться|be interested
δουλεύω|работать|work
γνωρίζω|знать|know
στέλνω|отправлять|send
ρωτάω|спрашивать|ask
γράφω|писать|write''','''Έχετε εμπειρία;|У вас есть опыт?|Do you have experience?
Στείλτε μας το βιογραφικό σας.|Пришлите нам своё резюме.|Send us your CV.
Τηλεφωνώ για την αγγελία.|Я звоню по объявлению.|I am calling about the advertisement.
Καλή σας μέρα!|Хорошего вам дня!|Have a good day!''')
unit(18,246,'''ο γιατρός|врач|doctor
ο πυρετός|повышенная температура, жар|fever
το συνάχι|насморк|runny nose
ο λαιμός|горло|throat
η μύτη|нос|nose
ο βήχας|кашель|cough
η αναπνοή|дыхание|breath
η συνταγή|рецепт|prescription
το φάρμακο|лекарство|medicine
το χάπι|таблетка|pill
το σιρόπι|сироп|syrup
η αλλεργία|аллергия|allergy''','''βήχω|кашлять|cough
πονάω|болеть, испытывать боль|hurt, ache
νιώθω|чувствовать себя|feel
παίρνω|брать; принимать|take
ανησυχώ|беспокоиться|worry''','''Έχω πυρετό.|У меня температура.|I have a fever.
Πονάει ο λαιμός μου.|У меня болит горло.|My throat hurts.
Περαστικά σας!|Выздоравливайте!|Get well soon!
Είναι σοβαρό;|Это серьёзно?|Is it serious?''')
unit(19,262,'''η ουρά|очередь|queue
η τράπεζα|банк|bank
ο λογαριασμός|счёт|account
η κατάθεση|внесение денег, вклад|deposit
η αίτηση|заявление|application
η πιστωτική κάρτα|кредитная карта|credit card
το γραφείο|кабинет, офис|office
το κατάστημα|магазин; отделение|shop; branch
το συνάλλαγμα|иностранная валюта, обмен валюты|foreign currency, currency exchange
η υπογραφή|подпись|signature
το διαβατήριο|паспорт|passport
τα δικαιολογητικά|необходимые документы|supporting documents''','''καταθέτω|вносить деньги, подавать|deposit, submit
υπογράφω|подписывать|sign
περιμένω|ждать|wait
αλλάζω|менять|change, exchange
χάνω|терять|lose
ρωτάω|спрашивать|ask''','''Ο επόμενος, παρακαλώ!|Следующий, пожалуйста!|Next, please!
Μπορώ να σας ρωτήσω κάτι;|Можно вас кое о чём спросить?|May I ask you something?
Θα ήθελα να καταθέσω χρήματα.|Я хотел(а) бы внести деньги.|I would like to deposit money.
Μήπως υπάρχει κάποιο πρόβλημα;|Возможно, есть какая-то проблема?|Is there perhaps a problem?''')
# Revision sets deliberately reuse reviewed vocabulary from the preceding four units.
for n,start in [(5,59),(10,122),(15,200),(20,278)]:
 source=[l for l in lessons if n-5<l['number']<n];seen=set();words=[]
 for l in source:
  for w in l['words']:
   if w['greek'] in seen:continue
   seen.add(w['greek']);item=copy.deepcopy(w);item['id']=f'ellinika-a-{n}-{len(words)+1}';item['reviewSourceLesson']=l['id'];words.append(item)
 lessons.append(dict(id=f'a2-{n}',number=n,level='A2',sourcePages=[start],reviewStatus='reviewed-revision-selection',reviewOf=[l['id'] for l in source],scope='Editorial revision of the reviewed selections from the preceding four units. Source references remain attached to the original vocabulary pages; not an assertion that every item appears on the revision opening page.',words=words))
lessons.sort(key=lambda l:l['number'])
output=dict(title='Ελληνικά Α',scope='Reviewed selections from 16 opening spreads plus 4 revision sets. Not a complete textbook word list.',lessons=lessons)
(ROOT/'scripts/content/ellinika-a-lessons.json').write_text(json.dumps(output,ensure_ascii=False,indent=2)+'\n')
print('A2 selected entries:',sum(len(l['words']) for l in lessons),'per unit:',[(l['number'],len(l['words'])) for l in lessons])
