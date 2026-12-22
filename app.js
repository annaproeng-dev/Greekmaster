const VERB_ILLUSTRATIONS = {"ξεκινάω / ξεκινώ":{"image":"assets/verbs/xekinao-hermes-v1.png","sentence":"Ο Ερμής ξεκινάει το ταξίδι του.","ru":"Гермес отправляется в путешествие.","en":"Hermes sets off on his journey.","mode":"built-in image_gen","prompt":"Greek learning card in the existing flat cartoon style: Hermes sets off on his journey. Match the supplied Hermes or Aphrodite reference; no text."},"ποτίζω":{"image":"assets/verbs/potizo-aphrodite-v1.png","sentence":"Η Αφροδίτη ποτίζει τα λουλούδια.","ru":"Афродита поливает цветы.","en":"Aphrodite waters the flowers.","mode":"built-in image_gen","prompt":"Greek learning card in the existing flat cartoon style: Aphrodite waters the flowers. Match the supplied Hermes or Aphrodite reference; no text."},"κόβω":{"image":"assets/verbs/kovo-aphrodite-v1.png","sentence":"Η Αφροδίτη κόβει το ψωμί.","ru":"Афродита режет хлеб.","en":"Aphrodite cuts the bread.","mode":"built-in image_gen","prompt":"Greek learning card in the existing flat cartoon style: Aphrodite cuts the bread. Match the supplied Hermes or Aphrodite reference; no text."},"ξεκουράζομαι":{"image":"assets/verbs/xekourazomai-aphrodite-v1.png","sentence":"Η Αφροδίτη ξεκουράζεται.","ru":"Афродита отдыхает.","en":"Aphrodite is resting.","mode":"built-in image_gen","prompt":"Greek learning card in the existing flat cartoon style: Aphrodite is resting. Match the supplied Hermes or Aphrodite reference; no text."},"κρύβω":{"image":"assets/verbs/kryvo-olympus-v1.png","sentence":"Ο Ερμής κρύβει το δώρο.","ru":"Гермес прячет подарок.","en":"Hermes hides the gift.","mode":"built-in image_gen","prompt":"Greek flashcard illustration in the existing flat cartoon Olympian style: Hermes hides the gift. No text."},"μαζεύω":{"image":"assets/verbs/mazevo-olympus-v1.png","sentence":"Ο Ερμής μαζεύει τα βιβλία.","ru":"Гермес собирает книги.","en":"Hermes gathers the books.","mode":"built-in image_gen","prompt":"Greek flashcard illustration in the existing flat cartoon Olympian style: Hermes gathers the books. No text."},"σκουπίζω":{"image":"assets/verbs/skoupizo-olympus-v1.png","sentence":"Η Αφροδίτη σκουπίζει το πάτωμα.","ru":"Афродита подметает пол.","en":"Aphrodite sweeps the floor.","mode":"built-in image_gen","prompt":"Greek flashcard illustration in the existing flat cartoon Olympian style: Aphrodite sweeps the floor. No text."},"ανάβω":{"image":"assets/verbs/anavo-olympus-v1.png","sentence":"Ο Ερμής ανάβει ένα κερί.","ru":"Гермес зажигает свечу.","en":"Hermes lights a candle.","mode":"built-in image_gen","prompt":"Greek flashcard illustration in the existing flat cartoon Olympian style: Hermes lights a candle. No text."},"σβήνω":{"image":"assets/verbs/svino-olympus-v1.png","sentence":"Ο Ερμής σβήνει το κερί.","ru":"Гермес гасит свечу.","en":"Hermes puts out the candle.","mode":"built-in image_gen","prompt":"Greek flashcard illustration in the existing flat cartoon Olympian style: Hermes puts out the candle. No text."},"φυτεύω":{"image":"assets/verbs/fytevo-olympus-v1.png","sentence":"Η Αφροδίτη φυτεύει ένα λουλούδι.","ru":"Афродита сажает цветок.","en":"Aphrodite plants a flower.","mode":"built-in image_gen","prompt":"Greek flashcard illustration in the existing flat cartoon Olympian style: Aphrodite plants a flower. No text."},"βάφω":{"image":"assets/verbs/vafo-olympus-v1.png","sentence":"Η Αφροδίτη βάφει τον τοίχο.","ru":"Афродита красит стену.","en":"Aphrodite paints the wall.","mode":"built-in image_gen","prompt":"Greek flashcard illustration in the existing flat cartoon Olympian style: Aphrodite paints the wall. No text."},"διασκεδάζω":{"image":"assets/verbs/diaskedazo-olympus-v1.png","sentence":"Η Αφροδίτη και ο Ερμής διασκεδάζουν.","ru":"Афродита и Гермес веселятся.","en":"Aphrodite and Hermes have fun.","mode":"built-in image_gen","prompt":"Greek flashcard illustration in the existing flat cartoon Olympian style: Aphrodite and Hermes have fun. No text."},"πετάω / πετώ":{"image":"assets/verbs/petao-olympus-v1.png","sentence":"Ο Ερμής πετάει την μπάλα.","ru":"Гермес бросает мяч.","en":"Hermes throws the ball.","mode":"built-in image_gen","prompt":"Greek verb card in existing flat Olympian cartoon style: Hermes throws the ball. No text."},"ξαπλώνω":{"image":"assets/verbs/xaplono-olympus-v1.png","sentence":"Η Αφροδίτη ξαπλώνει στο κρεβάτι.","ru":"Афродита ложится на кровать.","en":"Aphrodite lies down on the bed.","mode":"built-in image_gen","prompt":"Greek verb card in existing flat Olympian cartoon style: Aphrodite lies down on the bed. No text."},"κουράζομαι":{"image":"assets/verbs/kourazomai-olympus-v1.png","sentence":"Ο Ερμής κουράζεται.","ru":"Гермес устает.","en":"Hermes gets tired.","mode":"built-in image_gen","prompt":"Greek verb card in existing flat Olympian cartoon style: Hermes gets tired. No text."},"γελάω / γελώ":{"image":"assets/verbs/gelao-olympus-v1.png","sentence":"Η Αφροδίτη γελάει.","ru":"Афродита смеётся.","en":"Aphrodite laughs.","mode":"built-in image_gen","prompt":"Greek verb card in existing flat Olympian cartoon style: Aphrodite laughs. No text."},"παρκάρω":{"image":"assets/verbs/parkaro-olympus-v1.png","sentence":"Ο Ερμής παρκάρει το αυτοκίνητο.","ru":"Гермес паркует машину.","en":"Hermes parks the car.","mode":"built-in image_gen","prompt":"Greek verb card in existing flat Olympian cartoon style: Hermes parks the car. No text."},"στρίβω":{"image":"assets/verbs/strivo-olympus-v1.png","sentence":"Ο Ερμής στρίβει δεξιά.","ru":"Гермес поворачивает направо.","en":"Hermes turns right.","mode":"built-in image_gen","prompt":"Greek verb card in existing flat Olympian cartoon style: Hermes turns right. No text."},"φτερνίζομαι":{"image":"assets/verbs/fternizomai-olympus-v1.png","sentence":"Η Αφροδίτη φτερνίζεται.","ru":"Афродита чихает.","en":"Aphrodite sneezes.","mode":"built-in image_gen","prompt":"Greek verb card in existing flat Olympian cartoon style: Aphrodite sneezes. No text."},"καπνίζω":{"image":"assets/verbs/kapnizo-olympus-v1.png","sentence":"Ο Ερμής καπνίζει.","ru":"Гермес курит.","en":"Hermes smokes.","mode":"built-in image_gen","prompt":"Greek verb card in existing flat Olympian cartoon style: Hermes smokes. No text."},"συζητάω / συζητώ":{"image":"assets/verbs/syzitao-olympus-v1.png","sentence":"Ο Ερμής και η Αφροδίτη συζητούν.","ru":"Гермес и Афродита обсуждают.","en":"Hermes and Aphrodite are discussing.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes and Aphrodite are discussing. No text."},"χαιρετάω / χαιρετώ":{"image":"assets/verbs/hairetao-olympus-v1.png","sentence":"Ο Ερμής χαιρετάει την Αφροδίτη.","ru":"Гермес приветствует Афродиту.","en":"Hermes greets Aphrodite.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes greets Aphrodite. No text."},"τραγουδάω / τραγουδώ":{"image":"assets/verbs/tragoudao-olympus-v1.png","sentence":"Η Αφροδίτη τραγουδάει.","ru":"Афродита поёт.","en":"Aphrodite sings.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite sings. No text."},"προσθέτω":{"image":"assets/verbs/prostheto-olympus-v1.png","sentence":"Η Αφροδίτη προσθέτει ζάχαρη.","ru":"Афродита добавляет сахар.","en":"Aphrodite adds sugar.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite adds sugar. No text."},"λιώνω":{"image":"assets/verbs/liono-olympus-v1.png","sentence":"Η σοκολάτα λιώνει.","ru":"Шоколад тает.","en":"The chocolate melts.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: The chocolate melts. No text."},"βήχω":{"image":"assets/verbs/viho-olympus-v1.png","sentence":"Ο Ερμής βήχει.","ru":"Гермес кашляет.","en":"Hermes coughs.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes coughs. No text."},"κρυώνω":{"image":"assets/verbs/kryono-olympus-v1.png","sentence":"Ο Ερμής κρυώνει.","ru":"Гермес мёрзнет.","en":"Hermes feels cold.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes feels cold. No text."},"γυμνάζομαι":{"image":"assets/verbs/gymnazomai-olympus-v1.png","sentence":"Η Αφροδίτη γυμνάζεται.","ru":"Афродита занимается спортом.","en":"Aphrodite exercises.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite exercises. No text."},"κλαίω":{"image":"assets/verbs/klaio-olympus-v1.png","sentence":"Η Αφροδίτη κλαίει.","ru":"Афродита плачет.","en":"Aphrodite is crying.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite is crying. No text."},"φοβάμαι":{"image":"assets/verbs/fovamai-olympus-v1.png","sentence":"Ο Ερμής φοβάται το ποντίκι.","ru":"Гермес боится мыши.","en":"Hermes is afraid of the mouse.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes is afraid of the mouse. No text."},"αγαπάω / αγαπώ":{"image":"assets/verbs/agapao-olympus-v1.png","sentence":"Η Αφροδίτη αγαπάει τον σκύλο της.","ru":"Афродита любит свою собаку.","en":"Aphrodite loves her dog.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite loves her dog. No text."},"σερβίρω":{"image":"assets/verbs/serviro-olympus-v1.png","sentence":"Ο Ερμής σερβίρει το φαγητό.","ru":"Гермес подаёт еду.","en":"Hermes serves the food.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes serves the food. No text."},"κερδίζω":{"image":"assets/verbs/kerdizo-olympus-v1.png","sentence":"Ο Ερμής κερδίζει τον αγώνα.","ru":"Гермес выигрывает соревнование.","en":"Hermes wins the race.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes wins the race. No text."},"μετακομίζω":{"image":"assets/verbs/metakomizo-olympus-v1.png","sentence":"Ο Ερμής μετακομίζει σε ένα νέο σπίτι.","ru":"Гермес переезжает в новый дом.","en":"Hermes moves to a new house.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes moves to a new house. No text."},"γιορτάζω":{"image":"assets/verbs/giortazo-olympus-v1.png","sentence":"Η Αφροδίτη γιορτάζει τα γενέθλιά της.","ru":"Афродита празднует день рождения.","en":"Aphrodite celebrates her birthday.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite celebrates her birthday. No text."},"συμφωνώ":{"image":"assets/verbs/symfono-olympus-v1.png","sentence":"Ο Ερμής και η Αφροδίτη συμφωνούν.","ru":"Гермес и Афродита соглашаются.","en":"Hermes and Aphrodite agree.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes and Aphrodite agree. No text."},"σημειώνω":{"image":"assets/verbs/simeiono-olympus-v1.png","sentence":"Ο Ερμής σημειώνει κάτι.","ru":"Гермес что-то записывает.","en":"Hermes writes a note.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes writes a note. No text."},"διαλέγω":{"image":"assets/verbs/dialego-olympus-v1.png","sentence":"Η Αφροδίτη διαλέγει ένα μήλο.","ru":"Афродита выбирает яблоко.","en":"Aphrodite chooses an apple.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite chooses an apple. No text."},"φωνάζω":{"image":"assets/verbs/fonazo-olympus-v1.png","sentence":"Ο Ερμής φωνάζει τον φίλο του.","ru":"Гермес зовёт своего друга.","en":"Hermes calls out to his friend.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes calls out to his friend. No text."},"προσκαλώ":{"image":"assets/verbs/proskalo-olympus-v1.png","sentence":"Η Αφροδίτη προσκαλεί τον Ερμή στο σπίτι της.","ru":"Афродита приглашает Гермеса к себе домой.","en":"Aphrodite invites Hermes into her home.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite invites Hermes into her home. No text."},"αρρωσταίνω":{"image":"assets/verbs/arrostaino-olympus-v1.png","sentence":"Ο Ερμής αρρωσταίνει και μένει στο κρεβάτι.","ru":"Гермес заболевает и остаётся в постели.","en":"Hermes gets sick and stays in bed.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes is ill in bed. No text."},"παντρεύομαι":{"image":"assets/verbs/pantrevomai-olympus-v1.png","sentence":"Η Αφροδίτη παντρεύεται.","ru":"Афродита выходит замуж.","en":"Aphrodite gets married.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite gets married. No text."},"πατάω / πατώ":{"image":"assets/verbs/patao-olympus-v1.png","sentence":"Ο Ερμής πατάει το κουμπί του ασανσέρ.","ru":"Гермес нажимает кнопку лифта.","en":"Hermes presses the elevator button.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes presses the elevator button. No text."},"χορεύω":{"image":"assets/verbs/chorevo-olympus-v1.png","sentence":"Η Αφροδίτη χορεύει.","ru":"Афродита танцует.","en":"Aphrodite dances.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite dances. No text."},"κλέβω":{"image":"assets/verbs/klevo-olympus-v1.png","sentence":"Ο Ερμής κλέβει ένα μήλο.","ru":"Гермес крадёт яблоко.","en":"Hermes steals an apple.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes steals an apple. No text."},"προσπαθώ":{"image":"assets/verbs/prospatho-olympus-v1.png","sentence":"Ο Ερμής προσπαθεί να σηκώσει μια πέτρα.","ru":"Гермес пытается поднять камень.","en":"Hermes tries to lift a rock.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes tries to lift a rock. No text."},"προτείνω":{"image":"assets/verbs/proteino-olympus-v1.png","sentence":"Η Αθηνά προτείνει μια διαδρομή.","ru":"Афина предлагает маршрут.","en":"Athena suggests a route.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Athena suggests a route. No text."},"νοικιάζω":{"image":"assets/verbs/noikiazo-olympus-v1.png","sentence":"Η Αφροδίτη νοικιάζει ένα σπίτι.","ru":"Афродита снимает дом.","en":"Aphrodite rents a house.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite rents a house. No text."},"ξεναγώ":{"image":"assets/verbs/xenago-olympus-v1.png","sentence":"Ο Ερμής ξεναγεί την Αφροδίτη.","ru":"Гермес проводит для Афродиты экскурсию.","en":"Hermes gives Aphrodite a tour.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes gives Aphrodite a tour. No text."},"ελπίζω":{"image":"assets/verbs/elpizo-olympus-v1.png","sentence":"Η Αφροδίτη ελπίζει να βγει ο ήλιος.","ru":"Афродита надеется, что выглянет солнце.","en":"Aphrodite hopes the sun will come out.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite hopes the sun will come out. No text."},"μεγαλώνω":{"image":"assets/verbs/megalono-olympus-v1.png","sentence":"Το παιδί μεγαλώνει.","ru":"Ребёнок растёт.","en":"The child is growing.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: The child is growing. No text."},"φυσάω / φυσώ":{"image":"assets/verbs/fysao-olympus-v1.png","sentence":"Ο αέρας φυσάει δυνατά.","ru":"Сильно дует ветер.","en":"The wind is blowing hard.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: The wind is blowing hard. No text."},"χαλάω / χαλώ":{"image":"assets/verbs/chalao-olympus-v1.png","sentence":"Ο Ερμής χαλάει το βάζο.","ru":"Гермес разбивает вазу.","en":"Hermes breaks the vase.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes breaks the vase. No text."},"διώχνω":{"image":"assets/verbs/dioxno-olympus-v1.png","sentence":"Η Αφροδίτη διώχνει το πουλί.","ru":"Афродита прогоняет птицу.","en":"Aphrodite chases the bird away.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite chases the bird away. No text."},"περιγράφω":{"image":"assets/verbs/perigrafo-olympus-v1.png","sentence":"Η Αθηνά περιγράφει το δέντρο.","ru":"Афина описывает дерево.","en":"Athena describes the tree.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Athena describes the tree. No text."},"καλώ":{"image":"assets/verbs/kalo-olympus-v1.png","sentence":"Ο Ερμής καλεί την Αφροδίτη στο τηλέφωνο.","ru":"Гермес звонит Афродите.","en":"Hermes calls Aphrodite on the phone.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes calls Aphrodite on the phone. No text."},"συστήνω":{"image":"assets/verbs/systino-olympus-v1.png","sentence":"Η Αφροδίτη συστήνει τον Ερμή στην Αθηνά.","ru":"Афродита знакомит Гермеса с Афиной.","en":"Aphrodite introduces Hermes to Athena.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite introduces Hermes to Athena. No text."},"κερνάω / κερνώ":{"image":"assets/verbs/kernao-olympus-v1.png","sentence":"Η Αφροδίτη κερνάει τον Ερμή καφέ.","ru":"Афродита угощает Гермеса кофе.","en":"Aphrodite treats Hermes to coffee.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite treats Hermes to coffee. No text."},"παρακολουθώ":{"image":"assets/verbs/parakoloutho-olympus-v1.png","sentence":"Η Αφροδίτη παρακολουθεί την παράσταση.","ru":"Афродита смотрит спектакль.","en":"Aphrodite watches the play.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite watches the play. No text."},"αποφασίζω":{"image":"assets/verbs/apofasizo-olympus-v1.png","sentence":"Η Αθηνά αποφασίζει ποιον δρόμο θα πάρουν.","ru":"Афина решает, по какой дороге они пойдут.","en":"Athena decides which way to go.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Athena decides which way to go. No text."},"ενδιαφέρομαι":{"image":"assets/verbs/endiaferomai-olympus-v1.png","sentence":"Ο Ερμής ενδιαφέρεται για το λουλούδι.","ru":"Гермес интересуется цветком.","en":"Hermes is interested in the flower.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes is interested in the flower. No text."},"οργανώνω":{"image":"assets/verbs/organono-olympus-v1.png","sentence":"Η Αθηνά οργανώνει ένα πικνίκ.","ru":"Афина организует пикник.","en":"Athena organizes a picnic.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Athena organizes a picnic. No text."},"σχεδιάζω":{"image":"assets/verbs/schediazo-olympus-v1.png","sentence":"Η Αθηνά σχεδιάζει τη διαδρομή.","ru":"Афина планирует маршрут.","en":"Athena plans the route.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Athena plans the route. No text."},"ακυρώνω":{"image":"assets/verbs/akyrono-olympus-v1.png","sentence":"Ο Ερμής ακυρώνει το πικνίκ λόγω βροχής.","ru":"Гермес отменяет пикник из-за дождя.","en":"Hermes cancels the picnic because of rain.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes cancels the picnic because of rain. No text."},"παίρνω μέρος":{"image":"assets/verbs/pairno-meros-olympus-v1.png","sentence":"Ο Δίας παίρνει μέρος στον αγώνα.","ru":"Зевс участвует в забеге.","en":"Zeus takes part in the race.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Zeus takes part in the race. No text."},"ενημερώνω":{"image":"assets/verbs/enimerono-olympus-v1.png","sentence":"Ο Απόλλωνας ενημερώνει την Αθηνά για τη συναυλία.","ru":"Аполлон сообщает Афине о концерте.","en":"Apollo informs Athena about the concert.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Apollo informs Athena about the concert. No text."},"παρουσιάζω":{"image":"assets/verbs/parousiazo-olympus-v1.png","sentence":"Ο Απόλλωνας παρουσιάζει τη λύρα του.","ru":"Аполлон представляет свою лиру.","en":"Apollo presents his lyre.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Apollo presents his lyre. No text."},"διηγούμαι":{"image":"assets/verbs/diigoumai-olympus-v1.png","sentence":"Ο Ποσειδώνας διηγείται μια ιστορία.","ru":"Посейдон рассказывает историю.","en":"Poseidon tells a story.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Poseidon tells a story. No text."},"ταιριάζω":{"image":"assets/verbs/tairiazo-olympus-v1.png","sentence":"Τα δύο φλιτζάνια ταιριάζουν.","ru":"Две чашки подходят друг к другу.","en":"The two cups match.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: The two cups match. No text."},"κουράζω":{"image":"assets/verbs/kourazo-olympus-v1.png","sentence":"Ο Ερμής κουράζει τον Απόλλωνα.","ru":"Гермес утомляет Аполлона.","en":"Hermes tires Apollo out.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes tires Apollo out. No text."},"κανονίζω":{"image":"assets/verbs/kanonizo-olympus-v1.png","sentence":"Η Αφροδίτη κανονίζει μια συνάντηση με τον Ερμή.","ru":"Афродита договаривается о встрече с Гермесом.","en":"Aphrodite arranges to meet Hermes.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite arranges to meet Hermes. No text."},"αναφέρω":{"image":"assets/verbs/anafero-olympus-v1.png","sentence":"Η Αθηνά αναφέρει στον Δία ότι έπεσε ένα δέντρο.","ru":"Афина сообщает Зевсу, что дерево упало.","en":"Athena reports the fallen tree to Zeus.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Athena reports the fallen tree to Zeus. No text."},"σημαίνω":{"image":"assets/verbs/simaino-olympus-v1.png","sentence":"Το βέλος σημαίνει ότι η παραλία είναι προς τα δεξιά.","ru":"Стрелка означает, что пляж справа.","en":"The arrow means the beach is to the right.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: The arrow means the beach is to the right. No text."},"δηλώνω":{"image":"assets/verbs/dilono-olympus-v1.png","sentence":"Ο Δίας δηλώνει συμμετοχή στον αγώνα.","ru":"Зевс заявляет об участии в соревновании.","en":"Zeus signs up for the race.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Zeus signs up for the race. No text."},"επικυρώνω":{"image":"assets/verbs/epikyrono-olympus-v1.png","sentence":"Ο Ερμής επικυρώνει το εισιτήριό του.","ru":"Гермес компостирует свой билет.","en":"Hermes validates his ticket.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes validates his ticket. No text."},"ανανεώνω":{"image":"assets/verbs/ananeono-olympus-v1.png","sentence":"Η Αθηνά ανανεώνει την κάρτα της βιβλιοθήκης της.","ru":"Афина продлевает читательский билет.","en":"Athena renews her library card.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Athena renews her library card. No text."},"εξαργυρώνω":{"image":"assets/verbs/exargyrono-olympus-v1.png","sentence":"Η Δήμητρα εξαργυρώνει ένα κουπόνι για ψωμί.","ru":"Деметра обменивает купон на хлеб.","en":"Demeter redeems a voucher for bread.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Demeter redeems a voucher for bread. No text."},"εξυπηρετώ":{"image":"assets/verbs/exypireto-olympus-v1.png","sentence":"Η Δήμητρα εξυπηρετεί μια πελάτισσα.","ru":"Деметра обслуживает покупательницу.","en":"Demeter serves a customer.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Demeter serves a customer. No text."},"οφείλω":{"image":"assets/verbs/ofeilo-olympus-v1.png","sentence":"Ο Ερμής οφείλει χρήματα στην Αφροδίτη.","ru":"Гермес должен Афродите деньги.","en":"Hermes owes Aphrodite money.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes owes Aphrodite money. No text."},"ζω":{"image":"assets/verbs/zo-olympus-v1.png","sentence":"Η Δήμητρα ζει σε ένα μικρό σπίτι.","ru":"Деметра живёт в маленьком доме.","en":"Demeter lives in a small house.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Demeter lives in a small house. No text."},"γεννιέμαι":{"image":"assets/verbs/genniemai-olympus-v1.png","sentence":"Ένα μωρό γεννιέται.","ru":"Рождается ребёнок.","en":"A baby is born.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: A baby is born. No text."},"χωρίζω":{"image":"assets/verbs/chorizo-olympus-v1.png","sentence":"Οι δρόμοι του Ερμή και της Αφροδίτης χωρίζουν.","ru":"Пути Гермеса и Афродиты расходятся.","en":"Hermes and Aphrodite part ways.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Hermes and Aphrodite part ways. No text."},"πεθαίνω":{"image":"assets/verbs/pethaino-olympus-v1.png","sentence":"Το λουλούδι πεθαίνει.","ru":"Цветок погибает.","en":"The flower is dying.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: The flower is dying. No text."},"χτυπάω / χτυπώ":{"image":"assets/verbs/chtypao-olympus-v1.png","sentence":"Ο Δίας χτυπάει την πόρτα.","ru":"Зевс стучит в дверь.","en":"Zeus knocks on the door.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Zeus knocks on the door. No text."},"νιώθω":{"image":"assets/verbs/niotho-olympus-v1.png","sentence":"Η Αφροδίτη νιώθει χαρούμενη.","ru":"Афродита чувствует себя счастливой.","en":"Aphrodite feels happy.","mode":"built-in image_gen","prompt":"Greek verb card in the existing flat cartoon Olympian style: Aphrodite feels happy. No text."},"μεταφέρω":{"image":"assets/verbs/metakomizo-olympus-v1.png","sentence":"Ο Ερμής μεταφέρει τα κουτιά.","ru":"Гермес переносит коробки.","en":"Hermes carries the boxes.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Hermes carries the boxes."},"μετακινούμαι":{"image":"assets/verbs/xekinao-hermes-v1.png","sentence":"Ο Ερμής μετακινείται με τα πόδια.","ru":"Гермес передвигается пешком.","en":"Hermes gets around on foot.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Hermes gets around on foot."},"εργάζομαι":{"image":"assets/verbs/skoupizo-olympus-v1.png","sentence":"Η Αφροδίτη εργάζεται: σκουπίζει το πάτωμα.","ru":"Афродита работает: подметает пол.","en":"Aphrodite works: she sweeps the floor.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Aphrodite works: she sweeps the floor."},"επισκέπτομαι":{"image":"assets/verbs/xenago-olympus-v1.png","sentence":"Η Αφροδίτη επισκέπτεται τον ναό.","ru":"Афродита посещает храм.","en":"Aphrodite visits the temple.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Aphrodite visits the temple."},"κατοικώ":{"image":"assets/verbs/noikiazo-olympus-v1.png","sentence":"Η Αφροδίτη κατοικεί σε αυτό το σπίτι.","ru":"Афродита живёт в этом доме.","en":"Aphrodite lives in this house.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Hermes lives in this house."},"διοργανώνω":{"image":"assets/verbs/organono-olympus-v1.png","sentence":"Η Αθηνά διοργανώνει ένα πικνίκ.","ru":"Афина организует пикник.","en":"Athena organizes a picnic.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Athena organizes a picnic."},"επιλέγω":{"image":"assets/verbs/dialego-olympus-v1.png","sentence":"Η Αφροδίτη επιλέγει ένα μήλο.","ru":"Афродита выбирает яблоко.","en":"Aphrodite chooses an apple.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Aphrodite chooses an apple."},"πληροφορώ":{"image":"assets/verbs/enimerono-olympus-v1.png","sentence":"Ο Ερμής πληροφορεί την Αφροδίτη.","ru":"Гермес информирует Афродиту.","en":"Hermes informs Aphrodite.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Hermes informs Aphrodite."},"προσφέρω":{"image":"assets/verbs/kernao-olympus-v1.png","sentence":"Η Αφροδίτη προσφέρει καφέ στον Ερμή.","ru":"Афродита предлагает Гермесу кофе.","en":"Aphrodite offers Hermes coffee.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Aphrodite offers Hermes coffee."},"απολαμβάνω":{"image":"assets/verbs/xekourazomai-aphrodite-v1.png","sentence":"Η Αφροδίτη απολαμβάνει την ξεκούραση.","ru":"Афродита наслаждается отдыхом.","en":"Aphrodite enjoys resting.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Aphrodite enjoys resting."},"συγκεντρώνω":{"image":"assets/verbs/mazevo-olympus-v1.png","sentence":"Ο Ερμής συγκεντρώνει τα βιβλία.","ru":"Гермес собирает книги.","en":"Hermes gathers the books.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Hermes gathers the books."},"βρέχω":{"image":"assets/verbs/potizo-aphrodite-v1.png","sentence":"Η Αφροδίτη βρέχει το χώμα με νερό.","ru":"Афродита смачивает землю водой.","en":"Aphrodite wets the soil with water.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Aphrodite wets the soil with water."},"αισθάνομαι":{"image":"assets/verbs/niotho-olympus-v1.png","sentence":"Ο Ερμής αισθάνεται άσχημα.","ru":"Гермес плохо себя чувствует.","en":"Hermes feels unwell.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Hermes feels unwell."},"λατρεύω":{"image":"assets/verbs/agapao-olympus-v1.png","sentence":"Η Αφροδίτη λατρεύει τον σκύλο της.","ru":"Афродита обожает свою собаку.","en":"Aphrodite adores her dog.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Aphrodite adores her dog."},"αποχαιρετώ":{"image":"assets/verbs/hairetao-olympus-v1.png","sentence":"Ο Ερμής αποχαιρετά την Αφροδίτη.","ru":"Гермес прощается с Афродитой.","en":"Hermes says goodbye to Aphrodite.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Hermes says goodbye to Aphrodite."},"αθλούμαι":{"image":"assets/verbs/gymnazomai-olympus-v1.png","sentence":"Η Αφροδίτη αθλείται.","ru":"Афродита занимается спортом.","en":"Aphrodite exercises.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Aphrodite exercises."},"αναχωρώ":{"image":"assets/verbs/xekinao-hermes-v1.png","sentence":"Ο Ερμής αναχωρεί για ένα ταξίδι.","ru":"Гермес отправляется в путешествие.","en":"Hermes leaves for a trip.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Hermes leaves for a trip."},"συμμετέχω":{"image":"assets/verbs/pairno-meros-olympus-v1.png","sentence":"Ο Δίας συμμετέχει στον αγώνα.","ru":"Зевс участвует в забеге.","en":"Zeus takes part in the race.","mode":"reuse-existing-illustration","prompt":"Reuse the existing scene without changing its image. Zeus takes part in the race."},"φιλοξενώ":{"image":"assets/verbs/b1-filoxeno-hera-v1.png","sentence":"Η Ήρα φιλοξενεί τον Ερμή.","ru":"Гера принимает Гермеса в гостях.","en":"Hera hosts Hermes.","mode":"built-in image_gen","prompt":"Greek learning flashcard illustration for φιλοξενώ. Hera, dark-haired in a purple chiton with a small gold diadem, warmly welcomes Hermes with blue cape at the open door of her house; she offers a cup of tea. Simple flat 2D storybook cartoon, same style as cute Greek gods flashcards. Soft blue pink ochre pastel colors, rounded faces, clean broad shapes, very little shading. Landscape 3:2. One clear action, two characters, minimal pale courtyard background. No text, symbols, panels or decorative clutter. Keep it simple, not cinematic or realistic."},"χαρίζω":{"image":"assets/verbs/b1-charizo-zeus-v1.png","sentence":"Ο Δίας χαρίζει ένα δώρο στην Αθηνά.","ru":"Зевс дарит Афине подарок.","en":"Zeus gives Athena a gift.","mode":"built-in image_gen","prompt":"Greek learning flashcard illustration for χαρίζω. Friendly white-bearded Zeus in a white chiton with gold trim gives a small gift box to Athena wearing a simple blue-plumed helmet. They smile. Simple flat 2D storybook cartoon, same style as cute Greek gods flashcards. Soft blue pink ochre pastel colors, rounded faces, clean broad shapes, very little shading. Landscape 3:2. One clear action, two characters, minimal pale courtyard background. No text, symbols, panels or decorative clutter. Keep it simple, not cinematic or realistic."}};
const isExamPage=()=>document.body?.dataset?.page==='exam';

/* ── Language & Accent ─────────────────────────────── */
const readStoredJSON = (key, fallback, valid) => { try { const value=JSON.parse(appStorage.getItem(key)); return valid(value)?value:fallback; } catch { return fallback; } };
let lang = ['en','ru'].includes(appStorage.getItem('greekTrainerLang')) ? appStorage.getItem('greekTrainerLang') : 'en';
if (!appStorage.getItem('greekTrainerLang') && (!new URLSearchParams(location.search).get('section') || new URLSearchParams(location.search).get('section')==='home') && (location.pathname==='/' || location.pathname.endsWith('/index.html'))) { lang='ru'; appStorage.setItem('greekTrainerLang','ru'); }
let accentMode = false;
const storedLearningSet=appStorage.getItem('greekLearningSet');
const learningSetParams=new URLSearchParams(location.search);
const requestedLearningSet=learningSetParams.get('verbSet')||(learningSetParams.has('lesson')?'a2':learningSetParams.get('level')==='b1'?'b1':learningSetParams.get('level')==='a2'?'a2':storedLearningSet);
let selectedLearningSet=['all','a2','b1',...A2_LEARNING_SETS.map(set=>set.id)].includes(requestedLearningSet)?requestedLearningSet:'a2';
const HOME_LESSON_PRELIMINARY=Object.fromEntries((window.TEXTBOOK_LESSONS||[]).filter(l=>l.level==='A2').map(l=>[l.number,l.verbs]));
function learningVerbs(){const filtered=filteredVerbDictionary();if(filtered)return filtered.filter(v=>v.conj_pres);const teacherLesson=window.TeacherLessons?.current();if(teacherLesson)return ALL_VERBS.filter(v=>teacherLesson.ids.includes(v.id));const query=new URLSearchParams(location.search),lesson=query.get('lesson');const names=['verbs','flashcards','practice'].includes(query.get('section'))?HOME_LESSON_PRELIMINARY[lesson]:null;return ALL_VERBS.filter(v=>(selectedLearningSet==='all'||selectedLearningSet==='a2'||v.learningSet===selectedLearningSet)&&(!names||names.includes(v.greek)));}
function practicePersonLabel(v,p){return v.impersonal?(lang==='ru'?'Безличная форма':'Impersonal form'):PERSONS[p];}
function renderLearningSetControl(){
  const select=document.getElementById('learningSet');if(!select)return;
  fillSelect(select,[['a2',`A2 (${ALL_VERBS.length})`],...A2_LEARNING_SETS.map(set=>[set.id,`A2 · ${set[lang]} (${set.verbIds.length})`]),['b1',`B1 (${B1_VERB_LIST.length})`],['all',`${lang==='ru'?'Все глаголы A2 + B1':'All A2 + B1 verbs'} (${ALL_VERBS.length+B1_VERB_LIST.length})`]],selectedLearningSet);
  document.getElementById('learningSetLabel').textContent=lang==='ru'?'Учебный набор':'Learning set';
  document.getElementById('learningSetHint').textContent=lang==='ru'?'Основные — учить в первую очередь. Дополнительные — расширять словарный запас.':'Learn the core verbs first. Use the additional set to expand your vocabulary.';
}
function setLearningSet(id){
  selectedLearningSet=['a2','b1','all'].includes(id)||A2_LEARNING_SETS.some(set=>set.id===id)?id:'all';
  const levelURL=new URL(location.href);if(levelURL.searchParams.has('verbLevel')){levelURL.searchParams.set('verbLevel',id==='b1'?'b1':id==='all'?'all':'a2');levelURL.searchParams.set('verbSubset',['core','additional'].includes(id)?id:'all');levelURL.searchParams.delete('verbLesson');history.replaceState(history.state,'',levelURL);}
  if(id==='b1'){const url=new URL(location.href);url.searchParams.delete('lesson');history.replaceState(history.state,'',url);document.querySelectorAll('[data-lesson-filter] select').forEach(el=>el.value='');}
  const setURL=new URL(location.href);setURL.searchParams.set('verbSet',selectedLearningSet);history.replaceState(history.state,'',setURL);
  appStorage.setItem('greekLearningSet',selectedLearningSet);
  practicePool=learningVerbs().filter(v=>v.conj_pres);
  for(const name of ['verbGroup','verbTranslation','flashTopic','flashGroup','practiceTopic']){const el=document.getElementById(name);if(el)el.value='all';}
  const search=document.getElementById('verbSearch');if(search)search.value='';
  setupControls();applyFlashFilter();renderPhrases();
  window.dispatchEvent(new Event('verb-filters-changed'));
  const active=document.querySelector('.sub-tab.active');
  if(active)switchExercise(active.id.replace('subtab-',''));
}
let practicePool = learningVerbs().filter(v=>v.conj_pres);
let selectedPracticeTense = 'mixed';
const SESSION_SIZE = 10;
const SINGLE_VERB_GAMES=['forms','conj','tense','change'];
let difficultMode = false;
const difficultIds = new Set();
const progress = {};
const nonNegativeNumber = value => Number.isSafeInteger(value) && value >= 0 ? value : 0;
const plainRecord = value => value && typeof value === 'object' && !Array.isArray(value) ? value : {};
const cleanCounts = value => Object.fromEntries(Object.entries(plainRecord(value)).filter(([key])=>key!=='__proto__').map(([key,count])=>[key,nonNegativeNumber(count)]));
function normalizeProgress() {
  progress.correct=nonNegativeNumber(progress.correct);
  progress.wrong=nonNegativeNumber(progress.wrong);
  progress.sessions=nonNegativeNumber(progress.sessions);
  progress.sessionProgress=Math.min(nonNegativeNumber(progress.sessionProgress),SESSION_SIZE-1);
  progress.mistakes=cleanCounts(progress.mistakes);
  progress.activityDays=cleanCounts(progress.activityDays);
  progress.byTense=Object.fromEntries(Object.entries(plainRecord(progress.byTense)).map(([key,value])=>[key,{correct:nonNegativeNumber(value?.correct),wrong:nonNegativeNumber(value?.wrong)}]));
  if(typeof normalizeExamProgress==='function')normalizeExamProgress();
  progress.firstActivity=typeof progress.firstActivity==='string' && /^\d{4}-\d{2}-\d{2}$/.test(progress.firstActivity) && !Number.isNaN(Date.parse(progress.firstActivity+'T12:00:00')) ? progress.firstActivity : null;
}
normalizeProgress();
let rewardSoundOn=appStorage.getItem('greekRewardSound')!=='off';
let rewardVoiceOn=appStorage.getItem('greekRewardVoice')!=='off';

const t = key => I18N[lang][key] || key;
const verbTrans = v => lang === 'en' ? v.english : v.russian;
const verbEx    = v => (lang === 'en' ? v.ex_en : v.ex_ru) || `${v.greek} — ${verbTrans(v)}`;
const verbExGreek = v => v.ex_gr || v.greek;
const verbExTranslation = v => (lang === 'en' ? v.ex_en : v.ex_ru) || verbTrans(v);
const sessionProgressText = (index,total) => `${t('task_lbl')} ${Math.min(index+1,total)} ${t('of')} ${total}`;

function updateAccessibleNames() {
  document.documentElement.lang = lang;
  const languageButton=document.getElementById('langBtn');
  const languageLabel=lang==='ru'?'Текущий язык: русский. Переключить на английский':'Current language: English. Switch to Russian';
  languageButton.setAttribute('aria-label',languageLabel);
  languageButton.title=languageLabel;
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.i18nAria)));
  document.getElementById('olympusBtn').setAttribute('aria-label',lang==='ru'?'Мой Олимп':'My Olympus');
}

function showStorageNotice() {
  if(!appStorage.unavailable)return;
  let notice=document.getElementById('storageNotice');
  if(!notice){ notice=document.createElement('div'); notice.id='storageNotice'; notice.className='storage-notice'; notice.setAttribute('role','status'); document.body.prepend(notice); }
  notice.textContent=lang==='ru'?'Браузер не сохраняет данные: прогресс и настройки доступны только в текущей вкладке. Проверьте настройки хранилища.':'Your browser cannot save data. Progress and settings are available only in this tab; check your storage settings.';
}
document.addEventListener('storage-unavailable',showStorageNotice);

function toggleLang() {
  setLang(lang === 'en' ? 'ru' : 'en');
}

function setLang(l) {
  const previousLang=lang;
  lang = l;
  appStorage.setItem('greekTrainerLang', l);
  document.documentElement.lang = l;
  document.title = t('document_title');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n).replace('{count}',ALL_VERBS.length);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  updateAccessibleNames();
  showStorageNotice();
  renderAuth();
  document.getElementById('langBtn').textContent = t('lang_toggle');
  const tourButton=document.getElementById('profileTourBtn');
  if(tourButton)tourButton.textContent=lang==='ru'?'🪽 Как работает сайт':'🪽 How the site works';
  window.updateThemeControl?.();
  if(document.getElementById('onboardingDialog')?.open)renderOnboarding();
  if(isExamPage()){window.updateThemeControl?.();renderExam();return;}
  setupControls();
  updateAccentHelp();
  document.querySelectorAll('.results-wrap').forEach(result => {
    const exercise = result.closest('.exercise');
    if (exercise) renderResults(exercise.id.replace('ex-',''), Number(result.dataset.correct), Number(result.dataset.total));
  });
  // Refresh active section
  const active = document.querySelector('.section.active');
  if (active) {
    const id = active.id.replace('sec-','');
    if (id === 'flashcards') renderFC();
    if (id === 'phrases')    { renderPhraseSelect(); renderPhrases(); }
    if (id === 'practice') refreshActiveExercise(previousLang);
  }
}

/* ── Hermes onboarding ───────────────────────────── */
let onboardingStep=0;
const ONBOARDING_STEPS={
  ru:[
    {icon:'👋',title:'Добро пожаловать!',text:'Я Гермес, твой проводник. Сначала познакомимся, а затем я покажу основные разделы сайта.',tip:'Καλώς ήρθες! Είμαι ο Ερμής, ο οδηγός σου.'}
  ],
  en:[
    {icon:'👋',title:'Welcome!',text:'I am Hermes, your guide. First we will meet, and then I will point out the main sections directly on the site.',tip:'Καλώς ήρθες! Είμαι ο Ερμής, ο οδηγός σου.'}
  ]
};
const TOUR_STEPS={
  ru:[
    {target:'nav-verbs',section:'verbs',title:'Глаголы',text:'Здесь ищут глагол, сравнивают три времени, открывают полное спряжение и озвучку.'},
    {target:'nav-flashcards',section:'flashcards',title:'Карточки',text:'Здесь переворачивают карточки, слушают греческий и отмечают трудные глаголы.'},
    {target:'nav-practice',section:'practice',title:'Практика',text:'Здесь выбирают тему, время и упражнение. Одна учебная сессия — 10 заданий.'},
    {target:'nav-phrases',section:'phrases',title:'Фразы и ситуации',text:'Здесь изучают живые фразы с переводом, картинками, диалогами и озвучкой.'},
    {target:'olympusBtn',section:'verbs',title:'Прогресс и Олимп',text:'Создай свой Олимп! За успехи в обучении к тебе присоединяются Боги. Каждый из них проявляется по достижению цели на твоем пути и вручает тебе награду.',demo:'olympus'}
  ],
  en:[
    {target:'nav-verbs',section:'verbs',title:'Verbs',text:'Find a verb, compare three tenses, then open its full conjugation and audio.'},
    {target:'nav-flashcards',section:'flashcards',title:'Flashcards',text:'Flip cards, listen to the Greek and mark difficult verbs for extra practice.'},
    {target:'nav-practice',section:'practice',title:'Practice',text:'Choose a topic, tense and exercise here. One learning session is 10 tasks.'},
    {target:'nav-phrases',section:'phrases',title:'Phrases and situations',text:'Learn living Greek with translations, pictures, dialogues and audio.'},
    {target:'olympusBtn',section:'verbs',title:'Progress and Olympus',text:'Build your own Olympus! Make progress in studying and Gods will join you. Each God appears when you reach a milestone on your journey and presents you with a reward.',demo:'olympus'}
  ]
};
let tourIndex=0;
function onboardingStorageKey(){return `greekOnboarding:${currentUser?.email||'guest'}`;}
function playOnboardingHermes(event){
  event?.stopPropagation();
  stopDialogue();
  const audio=new Audio('assets/olympus/voices/hermes-welcome-male.mp3?v=2');
  dialogueAudio=audio;
  audio.volume=.84;
  audio.play().catch(()=>{
    const button=document.querySelector('.onboarding-audio');
    if(button)button.textContent=lang==='ru'?'Не удалось воспроизвести. Нажмите ещё раз':'Playback failed. Please try again';
  });
}
function chooseOnboardingLanguage(language){
  onboardingStep=0;
  setLang(language);
}

function startOnboarding(replay=false){
  if(!replay&&appStorage.getItem(onboardingStorageKey())==='done')return;
  onboardingStep=-1;
  renderOnboarding();
  const dialog=document.getElementById('onboardingDialog');
  if(!dialog.open)dialog.showModal();
}
function prepareOnboardingCard(){
  const copy=document.querySelector('#onboardingContent .onboarding-copy');
  if(!copy)return;
  const body=document.createElement('div');body.className='onboarding-scroll';
  const footer=document.createElement('div');footer.className='onboarding-footer';
  [...copy.children].forEach(child=>{
    if(child.matches('.onboarding-dots,.onboarding-actions,.onboarding-language-skip'))footer.appendChild(child);
    else if(!child.matches('.dialog-close'))body.appendChild(child);
  });
  copy.append(body,footer);
}
function replayOlympusDemo(){
  document.querySelector('.collection-reveal-demo')?.getAnimations({subtree:true}).forEach(animation=>{animation.currentTime=0;animation.play();});
}
function renderOnboarding(){
  stopDialogue();
  if(onboardingStep===-1){
    document.getElementById('onboardingContent').innerHTML=`
      <div class="onboarding-layout onboarding-language-layout">
        <div class="onboarding-hermes"><img src="assets/olympus/mascots/hermes.png" alt="Hermes / Гермес"></div>
        <div class="onboarding-copy">
          <h2 id="onboardingTitle">Выберите язык<br>Choose your language</h2>
          <p>На каком языке показать сайт и подсказки?<br>Which language would you like for the site and tips?</p>
          <div class="onboarding-actions onboarding-language-actions">
            <button class="fill-submit" type="button" onclick="chooseOnboardingLanguage('ru')">Русский</button>
            <button class="fill-submit" type="button" onclick="chooseOnboardingLanguage('en')">English</button>
          </div>
        </div>
      </div>`;
    prepareOnboardingCard();
    return;
  }
  const steps=ONBOARDING_STEPS[lang],step=steps[onboardingStep];
  const dots=Array.from({length:6},(_,index)=>`<span class="onboarding-dot ${index===0?'active':''}" aria-hidden="true"></span>`).join('');
  document.getElementById('onboardingContent').innerHTML=`
    <div class="onboarding-layout">
      <div class="onboarding-hermes"><img src="assets/olympus/mascots/hermes.png" alt="${lang==='ru'?'Гермес':'Hermes'}"></div>
      <div class="onboarding-copy">
        <button class="dialog-close" type="button" onclick="finishOnboarding()" aria-label="${t('close')}">×</button>
        <div class="onboarding-step">${lang==='ru'?'Знакомство':'Welcome'}</div>
        <div class="onboarding-icon" aria-hidden="true">${step.icon}</div>
        <h2 id="onboardingTitle">${step.title}</h2>
        <div class="onboarding-key">${step.tip}</div>
        <p class="onboarding-detail">${step.text}</p>
        ${onboardingStep===0?`<button class="audio-btn onboarding-audio" type="button" onclick="playOnboardingHermes(event)">🔊 ${lang==='ru'?'Послушать Гермеса':'Listen to Hermes'}</button>`:''}
        ${characterPicker(true)}
        <div class="onboarding-dots">${dots}</div>
        <div class="onboarding-actions">
          <button class="tool-btn" type="button" onclick="finishOnboarding()">${lang==='ru'?'Пропустить':'Skip'}</button>
          ${onboardingStep?`<button class="tool-btn" type="button" onclick="onboardingStep--;renderOnboarding()">${lang==='ru'?'← Назад':'← Back'}</button>`:''}
          <button class="fill-submit" type="button" onclick="continueOnboardingAsGuest()">${lang==='ru'?'Далее →':'Next →'}</button>
        </div>
      </div>
    </div>`;
  prepareOnboardingCard();
}
function showOnboardingRegistration(){continueOnboardingAsGuest();}
function openOnboardingAccount(mode){
  appStorage.setItem('greekOnboardingPending','tour');
  document.getElementById('onboardingDialog')?.close();
  navigateAccount(mode);
}
function continueOnboardingAsGuest(){
  appStorage.setItem('greekGuestOnboarding','yes');
  document.getElementById('onboardingDialog')?.close();
  startContextTour();
}
function clearContextTour(){
  document.querySelector('.tour-highlight')?.classList.remove('tour-highlight');
  document.getElementById('contextTourTooltip')?.remove();
  window.removeEventListener('resize',positionContextTour);
  window.visualViewport?.removeEventListener('resize',positionContextTour);
  window.visualViewport?.removeEventListener('scroll',positionContextTour);
}
function startContextTour(){
  if(window.OnboardingDemos){
    clearContextTour();
    return window.OnboardingDemos.open({language:lang,onLanguage:setLang,onComplete:finishContextTour});
  }
  leaveAccountRoute();
  document.body.classList.remove('account-page');
  tourIndex=0; renderContextTour();
}
function positionContextTour(){
  const tooltip=document.getElementById('contextTourTooltip');
  const target=document.querySelector('.tour-highlight');
  if(!tooltip||!target)return;
  const rect=target.getBoundingClientRect();
  const viewport=window.visualViewport;
  const viewportTop=viewport?.offsetTop||0;
  const viewportHeight=viewport?.height||window.innerHeight;
  const width=Math.min(400,window.innerWidth-24);
  tooltip.style.width=`${width}px`;
  const available=rect.top>viewportTop+viewportHeight/2?rect.top-viewportTop-38:viewportTop+viewportHeight-rect.bottom-38;
  tooltip.style.maxHeight=`${Math.max(180,available)}px`;
  let left=Math.max(12,Math.min(window.innerWidth-width-12,rect.left+rect.width/2-width/2));
  let top=rect.bottom+22,side='top';
  if(top+tooltip.offsetHeight>viewportTop+viewportHeight-16){top=rect.top-tooltip.offsetHeight-22;side='bottom';}
  top=Math.max(viewportTop+16,Math.min(top,viewportTop+viewportHeight-tooltip.offsetHeight-16));
  const arrowX=Math.max(26,Math.min(width-26,rect.left+rect.width/2-left));
  tooltip.style.width=`${width}px`;tooltip.style.left=`${left}px`;tooltip.style.top=`${top}px`;tooltip.style.setProperty('--tour-arrow-x',`${arrowX}px`);tooltip.dataset.arrow=side;
}
function renderContextTour(){
  clearContextTour();
  const steps=TOUR_STEPS[lang],step=steps[tourIndex];
  switchSection(step.section);
  const target=document.getElementById(step.target);
  if(!target){finishContextTour();return;}
  document.getElementById('sec-'+step.section)?.scrollIntoView({block:'start',behavior:'instant'});
  target.classList.add('tour-highlight');
  const tooltip=document.createElement('aside');
  tooltip.id='contextTourTooltip';tooltip.className='context-tour-tooltip';tooltip.setAttribute('role','dialog');
  const dots=Array.from({length:6},(_,index)=>`<span class="onboarding-dot ${index===tourIndex+1?'active':''}"></span>`).join('');
  const demo=step.demo==='olympus'?`<div class="collection-reveal-demo" aria-label="${lang==='ru'?'Фигурки открываются одна за другой':'Figurines unlock one by one'}">${['hermes','athena','zeus'].map((id,index)=>`<span style="--reveal-index:${index}"><img src="assets/olympus/mascots/${id}.png" alt=""><i>✓</i></span>`).join('')}</div><small class="collection-demo-label">${lang==='ru'?'Правильные ответы → награда → новый бог Олимпа':'Correct answers → reward → a new Olympian'}</small><button class="tour-replay" type="button" onclick="replayOlympusDemo()">↻ ${lang==='ru'?'Повторить':'Replay'}</button>`:'';
  tooltip.innerHTML=`<div class="context-tour-body"><div class="context-tour-head"><span class="tour-hermes-portrait"><img src="assets/olympus/mascots/hermes.png" alt=""></span><div><span>${lang==='ru'?'Шаг':'Step'} ${tourIndex+2} / 6</span><h3>${step.title}</h3></div></div><p class="context-tour-message">${step.text}</p>${demo}</div><div class="context-tour-footer"><div class="onboarding-dots">${dots}</div><div class="context-tour-actions"><button class="tool-btn" onclick="finishContextTour()">${lang==='ru'?'Пропустить':'Skip'}</button>${tourIndex?`<button class="tool-btn" onclick="tourIndex--;renderContextTour()">${lang==='ru'?'← Назад':'← Back'}</button>`:''}<button class="fill-submit" onclick="${tourIndex===steps.length-1?'finishContextTour()':'tourIndex++;renderContextTour()'}">${tourIndex===steps.length-1?(lang==='ru'?'Начать':'Start'):(lang==='ru'?'Далее →':'Next →')}</button></div></div>`;
  document.body.appendChild(tooltip);positionContextTour();window.addEventListener('resize',positionContextTour);window.visualViewport?.addEventListener('resize',positionContextTour);window.visualViewport?.addEventListener('scroll',positionContextTour);
}
function finishContextTour(){
  clearContextTour();appStorage.setItem(onboardingStorageKey(),'done');switchSection('flashcards');
  window.Subscriptions?.invite?.();
}
function showGuestRegistrationPrompt(){
  if(currentUser)return;
  stopDialogue();
  document.getElementById('onboardingContent').innerHTML=`<div class="onboarding-layout guest-register-layout"><div class="onboarding-hermes"><img src="assets/olympus/mascots/hermes.png" alt="${lang==='ru'?'Гермес':'Hermes'}"></div><div class="onboarding-copy"><button class="dialog-close" onclick="onboardingDialog.close()">×</button><div class="onboarding-icon">🎉</div><h2 id="onboardingTitle">${lang==='ru'?'Первая сессия завершена!':'Your first session is complete!'}</h2><div class="onboarding-key">${lang==='ru'?'Создай аккаунт, чтобы сохранить результат, получать награды и открывать персонажей Олимпа.':'Create an account to keep your result, earn rewards, and unlock the Olympians.'}</div><button class="fill-submit onboarding-register-primary" onclick="openOnboardingAccount('register')">${lang==='ru'?'Создать аккаунт':'Create an account'}</button><button class="onboarding-login-link" onclick="openOnboardingAccount('login')">${lang==='ru'?'Войти':'Log in'}</button><button class="onboarding-guest-link" onclick="onboardingDialog.close()">${lang==='ru'?'Продолжить без аккаунта':'Continue without an account'}</button></div></div>`;
  const dialog=document.getElementById('onboardingDialog');if(!dialog.open)dialog.showModal();
}
function finishOnboarding(goToCards=false){
  stopDialogue();
  appStorage.setItem(onboardingStorageKey(),'done');
  document.getElementById('onboardingDialog')?.close();
  window.Subscriptions?.invite?.();
  if(goToCards){
    leaveAccountRoute();
    switchSection('flashcards');
  }
}

const topicLabel = id => id === 'all' ? t('topic_all') : (TOPICS.find(topic=>topic.id===id)?.[lang] || id);

let dialogueGeneration=0, dialogueAudio=null;
function speakGreek(text, event) {
  event?.stopPropagation();
  if (!('speechSynthesis' in window)) return;
  stopDialogue();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'el-GR'; utterance.rate = .82;
  const voice = speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('el'));
  if (voice) utterance.voice = voice;
  speechSynthesis.speak(utterance);
}

function speakVerbRow(verb, event) {
  event?.stopPropagation();
  if (!('speechSynthesis' in window)) return;
  stopDialogue();
  const generation=dialogueGeneration;
  const parts=[verb.greek, verb.aoristSupported ? verb.past : null, verb.future]
    .filter(text=>text && text !== '—')
    .map(text=>({text, language:'el-GR'}));
  const translation=verbTrans(verb);
  if (translation) parts.push({text:translation, language:lang==='ru'?'ru-RU':'en-US'});
  let index=0;
  function next(){
    if(generation!==dialogueGeneration || index>=parts.length)return;
    const part=parts[index++];
    const utterance=new SpeechSynthesisUtterance(part.text);
    utterance.lang=part.language;
    utterance.rate=part.language==='el-GR' ? .82 : .9;
    const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith(part.language.slice(0,2).toLowerCase()));
    if(voice)utterance.voice=voice;
    utterance.onend=()=>{if(generation===dialogueGeneration)setTimeout(next,250)};
    utterance.onerror=()=>{if(generation===dialogueGeneration)setTimeout(next,250)};
    speechSynthesis.speak(utterance);
  }
  next();
}

function stopDialogue() {
  dialogueGeneration++;
  if(dialogueAudio){dialogueAudio.pause(); dialogueAudio=null;}
  if('speechSynthesis' in window) speechSynthesis.cancel();
}

function situationAudioFingerprint(item){
  const payload=item.full.join('\n')+'\n'+item.lineSpeakers.join(',')+'\n'+item.speakers.map(speaker=>speaker.gender).join(',');
  return Array.from(payload).reduce((value,char)=>Math.imul(value^char.codePointAt(0),16777619)>>>0,2166136261);
}
function playSituationDialogue(item,event){
  event?.stopPropagation();stopDialogue();
  const status=document.getElementById('situationVoiceStatus');
  const recording=SITUATION_RECORDINGS[item.id];
  if(!recording||recording.fingerprint!==situationAudioFingerprint(item)){
    status.textContent=situationText('The recording needs updating for this dialogue.','Запись этого диалога нужно обновить.');return;
  }
  const generation=dialogueGeneration;
  const audio=new Audio(`${recording.src}?v=${recording.fingerprint}`);dialogueAudio=audio;
  status.textContent='';
  const failed=()=>{
    if(generation!==dialogueGeneration)return;
    if(dialogueAudio===audio){audio.pause();dialogueAudio=null;}
    status.textContent=situationText('Could not load the dialogue. Please try listening again.','Не удалось загрузить диалог. Нажмите «Послушать диалог» ещё раз.');
  };
  audio.onerror=failed;audio.onended=()=>{if(dialogueAudio===audio)dialogueAudio=null;};
  audio.play().catch(failed);
}

function saveProgress() { LearningStore.save(progress, difficultIds).catch(() => learningNotice('storage')); }
function localDayKey(date=new Date()) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
function olympusBonusPoints(){return (progress.onboardingBonus===true?1:0)+['reading','listening'].filter(k=>progress.assessmentBonuses?.[k]===true).length}
function olympusPoints(){return progress.correct+olympusBonusPoints()}
function recordAnswer(v, tense, ok) {
  const previousCorrect=olympusPoints();
  progress[ok?'correct':'wrong']++;
  const key=tense||'mixed'; progress.byTense[key] ||= {correct:0,wrong:0}; progress.byTense[key][ok?'correct':'wrong']++;
  if (v) progress.mistakes[v.id] = Math.max(0,(progress.mistakes[v.id]||0)+(ok?-1:1));
  const today=localDayKey();
  progress.firstActivity ||= today;
  progress.activityDays[today]=(progress.activityDays[today]||0)+1;
  progress.sessionProgress++;
  if(progress.sessionProgress>=10){ progress.sessions++; progress.sessionProgress=0; }
  unlockedCharacters();
  saveProgress();
  if(ok)checkOlympusMilestones(previousCorrect,olympusPoints());
  if(!currentUser&&appStorage.getItem('greekGuestOnboarding')==='yes'&&previousCorrect<10&&progress.correct>=10&&appStorage.getItem('greekGuestRegistrationPrompt')!=='shown'){
    appStorage.setItem('greekGuestRegistrationPrompt','shown');
    setTimeout(showGuestRegistrationPrompt,450);
  }

}
function recordSession() { progress.sessions++; saveProgress(); }
function progressCalendarStats(){
  const active=new Set(Object.keys(progress.activityDays).filter(day=>progress.activityDays[day]>0));
  const cursor=new Date(); cursor.setHours(12,0,0,0);
  if(!active.has(localDayKey(cursor))) cursor.setDate(cursor.getDate()-1);
  let streak=0;
  while(active.has(localDayKey(cursor))){streak++;cursor.setDate(cursor.getDate()-1);}
  return {streak};
}
function showProgress() { showOlympus(); }

const nikeReward=()=>({id:'nike',name:{ru:'Ника',en:'Nike'},gift:'🌿',giftName:{ru:'Лавровый лист',en:'Laurel leaf'},phrase:'Νέα νίκη! Έφτασες σε ένα ακόμη ορόσημο. Συνέχισε — τα καταφέρνεις υπέροχα!',text:{ru:'Новая победа! Ещё одна важная отметка достигнута. Продолжай — у тебя прекрасно получается!',en:'A new victory! You reached another milestone. Keep going — you are doing wonderfully!'},pitch:1.08});

function setRewardOption(type){
  if(type==='sound')rewardSoundOn=!rewardSoundOn;
  if(type==='voice')rewardVoiceOn=!rewardVoiceOn;
  appStorage.setItem('greekRewardSound',rewardSoundOn?'on':'off');
  appStorage.setItem('greekRewardVoice',rewardVoiceOn?'on':'off');
  showOlympus(true);
}

function speakReward(item){
  if(!rewardVoiceOn)return;
  stopDialogue();
  const recorded=new Audio(`assets/olympus/voices/${item.id}-v2.mp3`);
  dialogueAudio=recorded;
  recorded.volume=.82;
  // Keep each character's recorded voice; never substitute a device's default voice.
  recorded.play().catch(()=>{});
}

function playReward(item){
  if(!rewardSoundOn){speakReward(item);return;}
  const src=item.id==='nike'?'assets/olympus/sounds/nike-victory.wav':'assets/olympus/sounds/olympian-unlock.wav';
  const audio=new Audio(src); audio.volume=.55;
  audio.onended=()=>setTimeout(()=>speakReward(item),180);
  audio.play().catch(()=>speakReward(item));
}

function showReward(item){
  stopDialogue();
  const isNike=item.id==='nike';
  const title=isNike?(lang==='ru'?'Победа с Никой!':'Victory with Nike!'):(lang==='ru'?`${item.name.ru} присоединяется к Олимпу!`:`${item.name.en} joins your Olympus!`);
  const giftLabel=item.giftName[lang];
  document.getElementById('rewardContent').innerHTML=`<div class="reward-layout"><div class="reward-visual"><img src="assets/olympus/mascots/${item.id}.png" alt="${item.name[lang]}"></div><div class="reward-copy"><button class="dialog-close" onclick="rewardDialog.close()">×</button><h2>${title}</h2><div class="reward-gift">${item.gift}</div><strong>${giftLabel}</strong><p class="reward-greek">${item.phrase}</p><p class="reward-translation">${item.text[lang]}</p>${item.id==='hermes'?`<div class="hermes-promo">🎉 ${lang==='ru'?'Промокод HERMES: условия скидки появятся после подключения оплаты':'HERMES discount terms will follow'}</div>`:''}<div class="reward-actions"><button class="fill-submit" onclick="playReward(${item.id==='nike'?'nikeReward()':`OLYMPIANS.find(x=>x.id==='${item.id}')`})">🔊 ${lang==='ru'?'Послушать снова':'Listen again'}</button><button class="tool-btn" onclick="rewardDialog.close();showOlympus()">🏛️ ${lang==='ru'?'Мой Олимп':'My Olympus'}</button></div></div></div>`;
  const dialog=document.getElementById('rewardDialog');
  if(!dialog.open)dialog.showModal();
  setTimeout(()=>playReward(item),250);
}

function checkOlympusMilestones(before,after){
  const unlocked=OLYMPIANS.find(item=>before<item.milestone&&after>=item.milestone);
  if(unlocked){showReward(unlocked);return;}
  if(Math.floor(after/20)>Math.floor(before/20))showReward(nikeReward());
}

const EXAM_TITLES=[{id:'oracle',ru:'Оракул',en:'Oracle',skills:1},{id:'guardian',ru:'Страж Олимпа',en:'Guardian of Olympus',skills:2}];
function examOlympusResult(){const result=progress.exam?.mockBestResult;return Number.isSafeInteger(result?.correct)&&Number.isSafeInteger(result?.total)&&result.total>0?result:null;}
function examTitleCount(){const r=examOlympusResult();return r&&r.correct/r.total>=.6?1:0;}
function examOlympianOpen(item){return examTitleCount()>=item.skills;}
function recordExamOlympusResult(correct,total){if(!Number.isSafeInteger(correct)||!Number.isSafeInteger(total)||total<=0||correct<0||correct>total)return;progress.exam ||= {};const best=examOlympusResult();if(!best||correct/total>best.correct/best.total)progress.exam.mockBestResult={correct,total};saveProgress();}
function examOlympusCards(){const ru=lang==='ru';return EXAM_TITLES.map(item=>`<article class="olympian-card exam-olympian ${examOlympianOpen(item)?'open':'locked'}"><img src="assets/olympus/characters/${item.id}.png" alt="${item[lang]}"><h3>${item[lang]}</h3><p>${ru?`От 60% хотя бы по ${item.skills===1?'одному навыку':'двум навыкам'} в репетиции`:`At least 60% in ${item.skills} exam skill(s)`}</p><small>${examOlympianOpen(item)?(ru?'Титул получен':'Title unlocked'):(ru?'Титул ещё не открыт':'Title locked')}</small></article>`).join('');}
function getArchetypeShared(){return {points:olympusPoints(),hero:currentProfileAvatar()};}
function completeHeroOnboarding(){
 if(progress.onboardingBonus!==true){const before=olympusPoints();progress.onboardingBonus=true;saveProgress();document.getElementById('archetypeDialog')?.close();const after=olympusPoints();if(before<10&&after>=10){checkOlympusMilestones(before,after);return}showOlympus();return}
 document.getElementById('archetypeDialog')?.close();showOlympus();
}
function olympusGoPractice(){document.getElementById('olympusDialog')?.close();switchSection('practice');if(!isExamPage())refreshActiveExercise(lang==='ru'?'en':'ru')}

function recordArchetypeAnswer(key,ok){
 if(typeof key!=='string'||key.length>100||typeof ok!=='boolean')return;
 progress.archetypeAttempts ||= {};
 if(Object.hasOwn(progress.archetypeAttempts,key))return;
 progress.archetypeAttempts[key]=ok;recordAnswer(null,'archetype',ok);
}
function openArchetypeQuest(mode='hero'){const dialog=document.getElementById('archetypeDialog');document.getElementById('archetypeFrame').src='archetypes.html'+(mode==='check'?'?check=1':'');if(!dialog.open)dialog.showModal();}
let olympusTab='gods';
function setOlympusTab(tab){
  olympusTab=tab==='characters'?'characters':'gods';
  showOlympus(true);
  const panel=document.getElementById(olympusTab==='characters'?'charactersPanel':'godsPanel');
  panel?.scrollIntoView?.({behavior:'smooth',block:'start'});
  panel?.focus?.({preventScroll:true});
}
function showOlympus(refresh=false){
  const ru=lang==='ru',unlocked=OLYMPIANS.filter(item=>olympusPoints()>=item.milestone).length;
  const totalPoints=olympusPoints(),laurels=Math.floor(totalPoints/10);
  const {streak}=progressCalendarStats();
  const next=OLYMPIANS.find(item=>item.milestone>olympusPoints());
  const cases={hermes:'Гермеса',athena:'Афины',apollo:'Аполлона',demeter:'Деметры',artemis:'Артемиды',aphrodite:'Афродиты',poseidon:'Посейдона',hephaestus:'Гефеста',ares:'Ареса',hera:'Геры',dionysus:'Диониса',zeus:'Зевса'};
  const nextLabel=next?(ru?`До открытия ${cases[next.id]}`:`Unlock ${next.name.en}`):(ru?'Олимп покорён!':'Olympus is yours!');
  const nextCopy=next?(ru?`Ещё ${next.milestone-olympusPoints()} баллов — и ${next.name.ru} присоединится к тебе.`:`${next.milestone-olympusPoints()} more points and ${next.name.en} joins you.`):(ru?'Все боги уже на твоём Олимпе. Продолжай учиться!':'All Olympians have joined you. Keep learning!');
  const cards=OLYMPIANS.map(item=>{
    const open=olympusPoints()>=item.milestone;
    return `<article class="olympian-card ${open?'open':'locked'}" ${open?`role="button" tabindex="0" onclick="olympusDialog.close();showReward(OLYMPIANS.find(x=>x.id==='${item.id}'))" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}"`:''}><span class="olympian-status">${open?(ru?'Открыт':'Unlocked'):(ru?`${item.milestone} баллов`:`${item.milestone} points`)}</span><img src="assets/olympus/mascots/${item.id}.png" alt="${item.name[lang]}" loading="lazy"><h3>${item.name[lang]}</h3><p>${open?item.giftName[lang]:(ru?'Продолжай свой путь':'Keep learning to unlock')}</p></article>`;
  }).join('');
  document.getElementById('olympusContent').innerHTML=`
    ${!currentUser && window.ACCOUNTS_ENABLED !== false && new URLSearchParams(location.search).get('view')==='olympus' ? `<div class="onboarding-key" style="margin-bottom:12px">${ru?'Сейчас показан прогресс этого браузера. Чтобы увидеть прогресс аккаунта с другого устройства, войди в аккаунт.':'This is the progress in this browser. Log in to see your account progress from another device.'} <button type="button" class="tool-btn" onclick="document.getElementById('olympusDialog').close();navigateAccount('login')">${ru?'Войти':'Log in'}</button></div>` : ''}
    <header class="olympus-header"><div><p class="olympus-eyebrow">GREEK MASTER</p><h2>${ru?'Мой Олимп':'My Olympus'}</h2><p class="olympus-intro">${ru?'Твой путь, твои герои, твои победы.':'Your journey. Your heroes. Your victories.'}</p></div><button class="dialog-close" type="button" onclick="olympusDialog.close()" aria-label="${t('close')}">×</button></header>
    <section class="olympus-overview" aria-label="${ru?'Твой прогресс':'Your progress'}"><button type="button" class="olympus-player" onclick="setOlympusTab('characters')" aria-label="${ru?'Сменить персонажа':'Change character'}"><span class="olympus-avatar">${characterIcon()}</span><span class="olympus-player-label"><small>${ru?'ТВОЙ ГЕРОЙ':'YOUR HERO'}</small><strong>${profileAvatarName(currentProfileAvatar())}</strong><span>${ru?'Сменить персонажа →':'Change character →'}</span></span></button><div class="olympus-stats"><div><span>${ru?'Всего баллов':'Total Points'}</span><b>${totalPoints}</b><small>${ru?(olympusBonusPoints()?`${progress.correct} за ответы · бонусы: ${olympusBonusPoints()}`:'1 верный ответ = 1 балл'):(olympusBonusPoints()?`${progress.correct} answers + ${olympusBonusPoints()} bonus`:'1 correct answer = 1 point')}</small></div><div><span>🌿 ${ru?'Лавровые листья':'Laurel Leaves'}</span><b>${laurels}</b><small>${ru?'1 лист за каждые 10 баллов':'1 leaf for every 10 points'}</small></div><div><span>🔥 ${ru?'Дней подряд':'Day Streak'}</span><b>${streak}</b><small>${ru?'Шаг за шагом к цели':'A little progress every day'}</small></div></div></section>
    <section class="olympus-next"><div class="olympus-next-copy"><span class="olympus-eyebrow">${ru?'СЛЕДУЮЩАЯ ЦЕЛЬ':'YOUR NEXT MILESTONE'}</span><h3>${nextLabel}</h3><p>${nextCopy}</p><div class="olympus-progress-label"><label for="godProgress">${ru?'Баллы':'Points'}</label><strong>${olympusPoints()} / ${next?next.milestone:1200}</strong></div><progress id="godProgress" value="${next?olympusPoints():1200}" max="${next?next.milestone:1200}"></progress><button type="button" class="fill-submit olympus-practice-btn" onclick="olympusGoPractice()">${ru?'Вперёд к заданиям →':'Go to practice →'}</button>${next?.id==='hermes'?`<small class="olympus-reward-hint">${ru?'Подарок Гермеса: HERMES (условия скидки появятся после подключения оплаты)':'Hermes’ gift: HERMES (discount terms will follow)'}</small>`:''}</div><img class="olympus-next-god" src="assets/olympus/mascots/${next?.id||'zeus'}.png" alt="${next?.name[lang]||'Zeus'}"></section>
    <div class="olympus-collection-head"><div class="olympus-tabs" role="tablist" aria-label="${ru?'Коллекция':'Collection'}"><button id="godsTab" role="tab" aria-selected="${olympusTab==='gods'}" aria-controls="godsPanel" onclick="setOlympusTab('gods')">${ru?'Мой Олимп':'My Olympus'} <span>${unlocked}/${OLYMPIANS.length}</span></button><button id="charactersTab" role="tab" aria-selected="${olympusTab==='characters'}" aria-controls="charactersPanel" onclick="setOlympusTab('characters')">${ru?'Персонажи':'Characters'} <span>${unlockedCharacters().length}/${CHARACTERS.length}</span></button></div><details class="olympus-sound"><summary>${ru?'Звук':'Audio'}</summary><button class="tool-btn" onclick="setRewardOption('sound')">${ru?'Звуки':'Sounds'}: ${rewardSoundOn?'On':'Off'}</button><button class="tool-btn" onclick="setRewardOption('voice')">${ru?'Голоса':'Voices'}: ${rewardVoiceOn?'On':'Off'}</button></details></div>
    <section id="godsPanel" tabindex="-1" role="tabpanel" aria-labelledby="godsTab" ${olympusTab==='gods'?'':'hidden'}><p class="olympus-section-note">${ru?'Боги открываются за баллы. Титулы Оракул и Страж Олимпа отмечают результаты экзамена.':'Gods unlock with points. Oracle and Guardian of Olympus reward your exam rehearsal results.'}</p><div class="olympus-grid">${cards}</div><h3 class="title-section">${ru?'Твои титулы':'Your titles'}</h3><p class="olympus-section-note">${ru?'За результаты репетиции экзамена':'Earned through exam rehearsal'}</p><div class="olympus-grid">${examOlympusCards()}</div></section>
    <section id="charactersPanel" tabindex="-1" role="tabpanel" aria-labelledby="charactersTab" ${olympusTab==='characters'?'':'hidden'}><p class="olympus-section-note">${ru?'Выбери образ для своего путешествия. Все аватары доступны сразу и не влияют на баллы.':'Choose your look. All avatars are available from the start and do not affect points.'}</p>${characterPicker()}</section>`;
  const dialog=document.getElementById('olympusDialog');if(!dialog.open)dialog.showModal();
}

function refreshActiveExercise(previousLang) {
  const ex = document.querySelector('.exercise.active');
  if (!ex) return;
  const result = ex.querySelector('.results-wrap');
  if (result) {
    renderResults(ex.id.replace('ex-',''), Number(result.dataset.correct), Number(result.dataset.total));
    return;
  }
  const id = ex.id.replace('ex-','');
  if (id === 'forms') { SamePerson.render(); return; }
  // Do not unlock an already recorded answer on language change.
  const answered = {quiz:qAnswered,tense:tAnswered,conj:cjAnswered,fill:fAnswered,change:ctAnswered,situation:situationAnswered};
  if (answered[id]) { translateAnsweredExercise(id,previousLang); return; }
  const input=ex.querySelector('input'); const typed=input?.value;
  if (id === 'quiz') renderQuiz();
  if (id === 'tense') renderTense();
  if (id === 'conj') renderConj();
  if (id === 'fill') renderFill();
  if (id === 'change') renderChange();
  if (id === 'situation') renderSituation();
  if (input && typed !== undefined) input.value=typed;
  if (id === 'match') {
    document.getElementById('matchColL').textContent = t('match_col_l');
    document.getElementById('matchColR').textContent = t('match_col_r');
    document.querySelectorAll('#matchRight .match-item').forEach(el => {
      const v = ALL_VERBS.find(item => item.id === el.dataset.key);
      if (v) el.textContent = verbTrans(v);
    });
    document.getElementById('matchInfo').textContent = matchPaired === matchTotal ? t('match_all') : t('match_info');
    renderMatchProgress();
  }
  if (id === 'image') {
    document.querySelectorAll('#imgLeft .img-card').forEach(el => {
      const item = IMAGE_EXERCISES.find(img => img.answer === el.dataset.key);
      const label = el.querySelector('.img-label');
      if (item && label) label.textContent = lang === 'en' ? item.label_en : item.label_ru;
    });
    document.getElementById('imgInfo').textContent = imgPaired === IMAGE_EXERCISES.length ? t('match_all') : t('q_image');
  }
}

function translateAnsweredExercise(id, previousLang) {
  const set=(name,value)=>{document.getElementById(name).textContent=value;};
  const fb=(name,correct,wrong)=>{ const el=document.getElementById(name); const help={tFeedback:()=>tItems[tIdx],cjFeedback:()=>cjDeck[cjIdx],ctFeedback:()=>ctDeck[ctIdx]}[name]; el.textContent=el.classList.contains('correct')?correct:wrong; if(help&&el.classList.contains('wrong'))addPracticeHelp(el,help()); };
  const ex=document.getElementById('ex-'+id);
  const next=ex.querySelector('.ex-next-btn'); if(next)next.textContent=t('next');
  if(id==='quiz'){
    const v=qDeck[qIdx];
    set('qPrompt',t(qDir==='gr'?'q_gr_to_lang':'q_lang_to_gr'));
    set('qDirBtn',t(qDir==='gr'?'dir_gr_lang':'dir_lang_gr'));
    set('qVerb',qDir==='gr'?v.greek:verbTrans(v));
    document.getElementById('qAudioBtn').setAttribute('aria-label',t('fc_audio'));
    if(qDir==='gr') document.querySelectorAll('#qOpts .opt-btn').forEach(button=>{
      const option=ALL_VERBS.find(item=>(previousLang==='en'?item.english:item.russian)===button.dataset.key);
      if(option){button.textContent=verbTrans(option);button.dataset.key=verbTrans(option);}
    });
    renderQuizFeedback(v,practiceRailStates.qScore[qIdx]);
    renderQuizProgress();
  }
  if(id==='tense'){
    const item=tItems[tIdx]; set('tPrompt',t('q_tense')); set('tSub',`(${verbTrans(item.v)})`);
    document.getElementById('tAudioBtn').setAttribute('aria-label',t('fc_audio'));
    document.querySelectorAll('#tOpts .opt-btn').forEach((button,i)=>{button.textContent=t(['pres_t','past_t','fut_t'][i]);});
    fb('tFeedback',t('correct'),`${t('wrong')} ${item.form}: ${t('pres_t')} ${item.v.greek} · ${t('past_t')} ${item.v.past} · ${t('fut_t')} ${item.v.future}`);
    renderPracticeProgress('tScore',tItems.length);
  }
  if(id==='conj'){
    const item=cjDeck[cjIdx];
  permanentPracticeHelp('ex-conj',item); set('cjPrompt',t('q_conj')); set('cjVerb',`${practicePersonLabel(item.v,item.p)} + ${item.v.greek} · ${t(item.tense+'_t')} (${verbTrans(item.v)})`);
    fb('cjFeedback',t('correct'),`${t('wrong')} ${t('ans_correct')} ${item.correct}`); renderPracticeProgress('cjScore',cjDeck.length);
  }
  if(id==='change'){
    const item=ctDeck[ctIdx];
  permanentPracticeHelp('ex-change',item); set('ctPrompt',t('q_change')); set('ctDir',lang==='en'?item.dir_en:item.dir_ru);
    fb('ctFeedback',t('correct'),`${t('wrong')} ${t('ans_correct')} ${item.answer}`); renderPracticeProgress('ctScore',ctDeck.length);
  }
  if(id==='fill'){
    const item=fDeck[fIdx], result=document.getElementById('fillFeedback').dataset.result;
    set('fillPrompt',t('q_fill')); set('fillHint',`${t('hint')} ${verbTrans(item.v)} · ${t(item.tense+'_t')}`); set('fillCheck',t(fStates[fIdx]?.attempted&&!fStates[fIdx]?.solved?'try_again':'check'));
    set('fillFeedback',result==='correct'?`${t('correct')} ${item.fullAnswer}`:result==='almost'?`${t('almost')} ${item.answer} → ${item.fullAnswer}`:`${t('wrong')} ${t('ans_correct')} ${item.answer} → ${item.fullAnswer}`);
    if(fStates[fIdx]?.attempted&&!fStates[fIdx]?.solved)addPracticeHelp(document.getElementById('fillFeedback'),item);
    renderFillProgress();
  }
  if(id==='situation') renderSituation();
}

function toggleAccent() {
  accentMode = document.getElementById('accentChk').checked;
  updateAccentHelp();
}

function accentRuleText() { return t(accentMode ? 'accent_rule_on' : 'accent_rule_off'); }
function accentHelpText() { return `${accentRuleText()} ${t('accent_tip')}`; }
function updateAccentHelp() {
  const checkbox=document.getElementById('accentChk');
  accentMode=Boolean(checkbox?.checked);
  const fillTip=document.getElementById('fillTip'); if(fillTip)fillTip.textContent=accentHelpText();
  const situationTip=document.getElementById('situationAccentTip'); if(situationTip)situationTip.textContent=accentHelpText();
}

function stripAccents(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/\s+/g,' ');
}

function checkStr(given, correct) {
  accentMode=Boolean(document.getElementById('accentChk')?.checked);
  const g = given.normalize('NFC').trim().replace(/\s+/g,' '), c = correct.normalize('NFC').trim().replace(/\s+/g,' ');
  if (!accentMode) return stripAccents(g) === stripAccents(c) ? 'correct' : 'wrong';
  if (g.toLocaleLowerCase('el') === c.toLocaleLowerCase('el')) return 'correct';
  if (stripAccents(g) === stripAccents(c)) return 'almost';
  return 'wrong';
}

/* ── Navigation ─────────────────────────────────── */
const sectionScrollPositions = new Map();
function switchSection(id, {restore=false} = {}) {
  if(isExamPage()&&id!=='exam'){navigateLearningPage('index.html?section='+encodeURIComponent(id));return;}
  const previous = document.querySelector('.section.active')?.id?.replace('sec-', '');
  if (previous) sectionScrollPositions.set(previous, window.scrollY);
  if (!restore && !isExamPage()) {
    const url = new URL(location.href);
    const requested = url.searchParams.get('section') || 'verbs';
    if (requested !== id || accountRoute()) {
      url.pathname = '/index.html';
      url.searchParams.set('section', id);
      url.hash = '';
      history.pushState(null, '', url);
    }
  }
  if(id!=='practice') cancelAutoAdvance();
  document.body.classList.remove('account-page');
  leaveAccountRoute();
  if(id!=='practice' && document.getElementById('ex-situation')?.classList.contains('active')) stopDialogue();
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(b => b.classList.remove('active'));
  document.getElementById('sec-' + id).classList.add('active');
  document.getElementById('nav-' + id).classList.add('active');
  if (id === 'flashcards' && previous !== id) renderFC();
  if (id === 'phrases')    { renderPhraseSelect(); renderPhrases(); }
  if (previous !== id) requestAnimationFrame(() => window.scrollTo({top: sectionScrollPositions.get(id) || 0, behavior:'instant'}));
}

function showPracticeDashboard() {
  cancelAutoAdvance();
  if(document.getElementById('ex-situation')?.classList.contains('active')) stopDialogue();
  document.getElementById('sec-practice').classList.remove('practice-exercise-open');
  const url=new URL(location.href); url.searchParams.delete('exercise'); url.searchParams.delete('verb');
  history.replaceState(null,'',url);
  document.getElementById('practiceMessage').className='setup-message';
  window.scrollTo({top:0,behavior:'smooth'});
}
function openPracticeExercise(id) {
  practicePool=learningVerbs().filter(v=>v.conj_pres);
  selectedPracticeTense='mixed';
  document.getElementById('practiceTopic').value='all';
  document.getElementById('practiceTense').value='mixed';
  if(id!=='situation' && practicePool.length<(SINGLE_VERB_GAMES.includes(id)?1:2)) {
    const message=document.getElementById('practiceMessage');
    message.textContent=t('empty_practice'); message.className='setup-message show'; return;
  }
  document.getElementById('sec-practice').classList.add('practice-exercise-open');
  switchExercise(id);
  window.scrollTo({top:0,behavior:'smooth'});
}
function switchExercise(id) {
  cancelAutoAdvance();
  if(id!=='situation' && document.getElementById('ex-situation')?.classList.contains('active')) stopDialogue();
  if (id !== 'situation' && practicePool.length < (SINGLE_VERB_GAMES.includes(id) ? 1 : 2)) {
    document.getElementById('practiceMessage').textContent=t('empty_practice');
    document.getElementById('practiceMessage').className='setup-message show';
    return;
  }
  const typeSelect=document.getElementById('practiceType');
  if(id!=='image')typeSelect.value=id;
  updatePracticeSetup(id);
  document.querySelectorAll('.exercise').forEach(e => e.classList.remove('active'));
  document.querySelectorAll('.sub-tab').forEach(b => b.classList.remove('active'));
  document.getElementById('ex-' + id).classList.add('active');
  document.getElementById('subtab-' + id).classList.add('active');
  const activeTab = document.getElementById('subtab-' + id);
  const rail=activeTab.parentElement;
  const tabLeft=activeTab.offsetLeft-rail.offsetLeft;
  const left=Math.max(0,tabLeft-(rail.clientWidth-activeTab.offsetWidth)/2);
  if(rail.scrollTo)rail.scrollTo({left,behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  else rail.scrollLeft=left;
  const exercise = document.getElementById('ex-' + id);
  if(id==='fill'||id==='situation') document.getElementById(id==='fill'?'fillAccentSlot':'situationAccentSlot').appendChild(document.getElementById('accentSettings'));
  exercise.querySelector('.results-wrap')?.remove();
  [...exercise.children].forEach(child => { child.hidden = false; });
  if (id === 'quiz')    initQuiz();
  if (id === 'match')   initMatch();
  if (id === 'tense')   initTense();
  if (id === 'conj')    initConj();
  if (id === 'fill')    initFill();
  if (id === 'change')  initChange();
  if (id === 'situation') initSituation();
  if (id === 'image')   initImage();
  if (id === 'forms')   SamePerson.start(practicePool);
}

/* ── Results helper ──────────────────────────────── */
function showResults(exId, correct, total) {
  renderResults(exId, correct, total);
}

function renderResults(exId, correct, total) {
  const pct = Math.round(correct / total * 100);
  const em = pct>=90?'🏆':pct>=70?'🎉':pct>=50?'👍':'😅';
  const title = pct>=90?t('result_excellent'):pct>=70?t('result_very_good'):pct>=50?t('result_not_bad'):t('result_keep_going');
  const exercise = document.getElementById('ex-'+exId);
  [...exercise.children].forEach(child => { if (!child.classList.contains('results-wrap')) child.hidden = true; });
  let results = exercise.querySelector('.results-wrap');
  if (!results) {
    results = document.createElement('div');
    results.className = 'results-wrap';
    exercise.appendChild(results);
  }
  results.dataset.correct = correct;
  results.dataset.total = total;
  results.innerHTML = `
      <div class="results-emoji">${em}</div>
      <div class="results-title">${title}</div>
      <div class="results-sub">${correct} ${t('of')} ${total} (${pct}%)</div>
      ${['tense','conj','change'].includes(exId)?`<div class="results-sub quiz-review-summary">${lang==='ru'?`${correct} с первого раза · ${practiceReview[{tense:'tScore',conj:'cjScore',change:'ctScore'}[exId]].count} заданий повторили`:`${correct} correct first time · ${practiceReview[{tense:'tScore',conj:'cjScore',change:'ctScore'}[exId]].count} reviewed`}</div>`:''}
      ${exId==='quiz'?`<div class="results-sub quiz-review-summary">${lang==='ru'?`${qCorrect} с первого раза · ${qReviewCount} ${qReviewCount===1?'слово':qReviewCount>=2&&qReviewCount<=4?'слова':'слов'} повторили`:`${qCorrect} correct first time · ${qReviewCount} reviewed`}</div>`:''}
      ${['fill','situation'].includes(exId)?`<button class="exercise-back" type="button" onclick="returnToLast('${exId}')">${t('previous')}</button>`:''}
      <button class="restart-btn" onclick="restartExercise('${exId}')">${t('restart')}</button>`;
}

function restartExercise(exId) {
  const exercise = document.getElementById('ex-'+exId);
  exercise.querySelector('.results-wrap')?.remove();
  [...exercise.children].forEach(child => { child.hidden = false; });
  const starters = { quiz:initQuiz, tense:initTense, conj:initConj, fill:initFill, change:initChange, situation:initSituation };
  starters[exId]?.();
}

/* ── Verb Table ──────────────────────────────────── */
function renderTable() {
  const query=(document.getElementById('verbSearch')?.value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  document.querySelector('.verb-preview')?.remove();
  const translation=document.getElementById('verbTranslation')?.value||'all';
  const group=document.getElementById('verbGroup')?.value||'all';
  const sorted = dictionaryVerbs().filter(v=>{
    const hay=`${v.greek} ${v.english} ${v.russian}`.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const groupOk=group==='all'||(group==='special-past'?!v.aoristSupported:group==='irregular'?v.irregular:v.group===group);
    return groupOk&&(translation==='all'||verbTrans(v)===translation)&&hay.includes(query);
  }).sort((a,b) => verbTrans(a).localeCompare(verbTrans(b),lang));
  const tbody = document.getElementById('verbTbody');
  tbody.innerHTML = '';
  sorted.forEach(v => {
    const tr = document.createElement('tr');
    tr.className='verb-row'; tr.tabIndex=0; tr.onclick=()=>openVerb(v.id); tr.onkeydown=e=>{if(e.target===tr && e.key==='Enter')openVerb(v.id)};
    tr.innerHTML = `
      <td><button class="audio-btn" aria-label="${t('fc_audio')}" onclick="speakGreek('${v.greek.replaceAll("'","\\'")}',event)">🔊<span class="verb-audio-label">${lang==='ru'?'Слушать формы':'Listen to forms'}</span></button></td>
      <td class="td-greek" data-label="${t('tbl_present')}">${v.greek}</td>
      <td class="td-tense" data-label="${t('tbl_past')}">${v.past}</td>
      <td class="td-tense" data-label="${t('tbl_future')}">${v.future}</td>
      <td class="td-ru">${verbTrans(v)}</td>`;
    const audio = tr.querySelector('.audio-btn');
    audio.setAttribute('aria-label', lang === 'ru' ? 'Послушать три формы глагола' : 'Listen to the three verb forms');
    audio.onclick = event => speakGreek([v.greek, v.past, v.future].filter(Boolean).join('. '), event);
    tr.onmouseenter=()=>showVerbPreview(v,tr);
    tr.onmouseleave=hideVerbPreview;
    tr.onfocus=()=>showVerbPreview(v,tr);
    tr.onblur=hideVerbPreview;
    tbody.appendChild(tr);
  });
  if (document.getElementById('verbCount')) document.getElementById('verbCount').textContent=`${sorted.length} / ${ALL_VERBS.length+B1_VERB_LIST.length}`;
  window.dispatchEvent(new Event('verb-filters-changed'));
}

function hideVerbPreview() {
  document.querySelectorAll('.verb-preview-row').forEach(preview=>preview.remove());
}
function showVerbPreview(v,row) {
  hideVerbPreview();
  if(window.matchMedia('(hover: none)').matches)return;
  const detail=document.createElement('tr');detail.className='verb-preview-row';
  const cell=document.createElement('td');cell.colSpan=5;
  const preview=document.createElement('div');preview.className='verb-preview';preview.setAttribute('role','tooltip');
  preview.innerHTML=`<strong>${v.greek} · ${verbTrans(v)}</strong><div class="verb-preview-grid"><b></b><b>${t('pres_t')}</b><b>${t(v.aoristSupported?'past_t':'past_imperfect')}</b><b>${t('fut_t')}</b>${PERSONS.map((person,i)=>v.impersonal&&i!==2?'':`<span>${practicePersonLabel(v,i)}</span><span>${v.conj_pres?.[i]||'—'}</span><span>${v.conj_past?.[i]||'—'}</span><span>${v.conj_fut?.[i]||'—'}</span>`).join('')}</div><small>${lang==='ru'?'Нажмите на глагол, чтобы открыть страницу с озвучкой':'Click the verb for its full page and audio'}</small>`;
  cell.appendChild(preview);detail.appendChild(cell);row.after(detail);
}
window.addEventListener('resize',hideVerbPreview);
window.addEventListener('keydown',event=>{if(event.key==='Escape')hideVerbPreview()});

function openVerb(id) {
  const returnURL = new URL(location.href);
  returnURL.searchParams.set('section', 'verbs');
  for (const [key, id] of [['search','verbSearch'],['group','verbGroup'],['translation','verbTranslation']]) returnURL.searchParams.set(key, document.getElementById(id).value);
  returnURL.searchParams.set('listScroll', String(window.scrollY));
  history.replaceState(history.state, '', returnURL);
  window.location.href=`verb.html?id=${encodeURIComponent(id)}&back=${encodeURIComponent(returnURL.pathname + returnURL.search)}`;
}

// Contextual help keeps the current exercise and its score intact.
function addPracticeHelp(feedback,item){
  feedback.querySelector('.practice-help-button')?.remove();
  const button=document.createElement('button');
  button.type='button'; button.className='tool-btn practice-help-button';
  button.textContent=lang==='ru'?'Справка':'Help';
  button.onclick=()=>openPracticeHelp(item,button);
  feedback.appendChild(button);
}
function practiceGrammarModel(v,p,ru=lang==='ru') {
  const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const first=s=>String(s||'').split(/\s*\/\s*/)[0].trim();
  const token=s=>first(s).replace(/^θα\s+/, '').split(' ')[0];
  const persons=ru?['я','ты','он / она','мы','вы','они']:['I','you','he / she','we','you','they'];
  const present=token(v.conj_pres?.[0]||v.greek);
  const special=present==='είμαι';
  const passive=/μαι$/.test(present);
  const bType=/[άώ]ω?$/.test(present);
  const type=special?(ru?'Неправильный глагол είμαι («быть»).':'Irregular verb είμαι (to be).'):passive?(ru?'Глагол на -μαι: личные окончания отличаются от глаголов на -ω.':'Verb in -μαι: personal endings differ from verbs in -ω.'):bType?(ru?'Β΄ спряжение: глагол на -άω / -ώ или -ώ.':'Second conjugation: a verb in -άω / -ώ or -ώ.'):(ru?'Α΄ спряжение: глагол на -ω, ударение не на последнем слоге.':'First conjugation: a verb in -ω, stressed before the final syllable.');
  const active=[['ω'],['εις'],['ει'],['ουμε','ομε'],['ετε'],['ουνε','ουν']];
  const contracted=[['άω','ώ'],['άς','είς'],['άει','ά','εί'],['άμε','ούμε'],['άτε','είτε'],['άνε','άν','ούν']];
  const middle=[['ομαι','άμαι','ούμαι','μαι'],['εσαι','άσαι','είσαι'],['εται','άται','είται'],['όμαστε','ούμαστε','μαστε'],['εστε','άστε','είστε'],['ονται','ούνται']];
  const past=[['α'],['ες'],['ε'],['αμε'],['ατε'],['ανε','αν']];
  const rows=['pres','past','fut'].map(key=>{
    const form=first(v['conj_'+key]?.[p]);const word=token(form);const tail=form.replace(/^θα\s+/,'').slice(word.length);
    let candidates=key==='past'?past[p]:key==='pres'&&passive?middle[p]:key==='pres'&&bType?contracted[p]:key==='fut'&&/ώ$/.test(token(v.conj_fut?.[0]))?contracted[p]:active[p];
    if(special||!form)return {key,form,parts:null};
    const ending=[...candidates].sort((a,b)=>b.length-a.length).find(e=>word.endsWith(e)&&word.length>e.length);
    if(!ending)return {key,form,parts:null};
    return {key,form,ending,base:word.slice(0,-ending.length),tail,parts:[...(key==='fut'?['θα']:[]),word.slice(0,-ending.length),ending,...(tail.trim()?[tail.trim()]:[])]};
  });
  const future=rows[2],pastRow=rows[1];
  if(pastRow.parts&&future.parts&&pastRow.base.startsWith('έ')&&plain(pastRow.base.slice(1))===plain(future.base)) {
    pastRow.augment='έ';pastRow.base=pastRow.base.slice(1);pastRow.parts=['έ',pastRow.base,pastRow.ending,...(pastRow.tail.trim()?[pastRow.tail.trim()]:[])];
  }
  const notes=[];
  if(rows[0].parts&&future.parts){const from=plain(rows[0].base),to=plain(future.base);if(/[χγκ]$/.test(from)&&to===from.slice(0,-1)+'ξ')notes.push(ru?`У этого глагола конечная ${from.slice(-1)} основы меняется на ξ в будущем и в показанной прошедшей форме: ${rows[0].base}- → ${future.base}-.`:`For this verb, stem-final ${from.slice(-1)} changes to ξ in the future and the past form shown: ${rows[0].base}- → ${future.base}-.`);}
  if(!notes.length&&rows[0].parts&&future.parts&&plain(rows[0].base)!==plain(future.base))notes.push(ru?`Для будущего используется другая основа: ${rows[0].base}- → ${future.base}-. К ней добавляется окончание нужного лица; θα пишется отдельно.`:`The future uses a different stem: ${rows[0].base}- → ${future.base}-. Add the ending for this person; write θα separately.`);
  else if(!notes.length)notes.push(ru?'Будущее: θα пишется отдельно перед личной формой глагола.':'Future: write θα as a separate word before the personal verb form.');
  if(pastRow.augment)notes.push(ru?'В этой прошедшей форме начальное έ- — прибавка перед основой. Она нужна не во всех лицах: сравни строку «мы» в таблице.':'In this past form, initial έ- is an augment before the stem. It is not present in every person: compare the “we” row in the table.');
  if(v.irregular||special||rows.some(row=>!row.parts))notes.push(ru?'Особые формы этого глагола запоминай по таблице. Разбор показывает строение готовой формы, а не универсальное правило замены букв.':'Learn this verb’s special forms from the table. The breakdown describes the given forms, not a universal letter-replacement rule.');
  return {type,person:PERSONS[p]+' — '+persons[p],rows,notes};
}
function practiceGrammarNotes(v,p,tense,ru=lang==='ru') {
  const model=practiceGrammarModel(v,p,ru);return [model.type,...model.notes];
}
function openPracticeHelp(item,trigger){
  const v=item.v,ru=lang==='ru',tense=item.tense||'pres';
  const p=Math.max(0,Math.min(5,item.p??(item.person?PERSONS.indexOf(item.person):0)));
  const labels=[t('pres_t'),t(v.aoristSupported?'past_t':'past_imperfect'),t('fut_t')];
  const keys=['pres','past','fut'];
  const dialog=document.getElementById('verbDialog'),content=document.getElementById('verbDialogContent');
  content.replaceChildren();
  const close=document.createElement('button');close.type='button';close.className='dialog-close';close.textContent='×';close.ariaLabel=t('close');close.onclick=()=>dialog.close();
  const title=document.createElement('h2');title.id='practiceHelpTitle';title.textContent=v.greek+' — '+verbTrans(v);
  const note=document.createElement('p');note.textContent=ru?'➜ Нужная строка выделена. Нажмите 🔊, чтобы послушать форму.':'➜ The relevant row is highlighted. Press 🔊 to hear the form.';
  const grammar=document.createElement('section');grammar.className='practice-grammar-note';
  const grammarTitle=document.createElement('h3');grammarTitle.textContent=ru?'Коротко о грамматике':'Grammar at a glance';grammar.append(grammarTitle);
  const model=practiceGrammarModel(v,p,ru);
  const type=document.createElement('p');type.className='practice-grammar-type';type.textContent=model.type;grammar.append(type);
  const who=document.createElement('p');who.textContent=(ru?'Лицо: ':'Person: ')+model.person;grammar.append(who);
  model.rows.forEach((row,i)=>{
    const block=document.createElement('div');block.className='practice-grammar-formation';
    const label=document.createElement('strong');label.textContent=labels[i];block.append(label);
    const equation=document.createElement('p');equation.className='practice-grammar-example';
    if(row.parts){row.parts.forEach((part,j)=>{if(j)equation.append(document.createTextNode(' + '));const chunk=document.createElement(j===(row.parts.length-1)&&!row.tail.trim()?'b':'span');chunk.textContent=part;equation.append(chunk);});equation.append(document.createTextNode(' → '+row.form));}
    else equation.textContent=row.form||'—';block.append(equation);
    const explanation=document.createElement('p');explanation.className='practice-grammar-formation-note';
    explanation.textContent=row.parts?(ru?`Основа: ${row.base}-. Окончание для «${model.person}»: -${row.ending}.`:`Stem: ${row.base}-. Ending for “${model.person}”: -${row.ending}.`):(ru?'Особая форма: запомни целиком.':'Special form: learn it as a whole.');block.append(explanation);grammar.append(block);
  });
  const rules=document.createElement('ul');model.notes.forEach(text=>{const li=document.createElement('li');li.textContent=text;rules.append(li);});grammar.append(rules);
  const wrap=document.createElement('div');wrap.className='tbl-wrap';
  const table=document.createElement('table');table.className='conjugation-table practice-help-table';
  table.innerHTML=`<thead><tr><th>${ru?'Лицо':'Person'}</th>${labels.map(label=>`<th>${label}</th>`).join('')}</tr></thead>`;
  const body=document.createElement('tbody');
  PERSONS.forEach((person,i)=>{
    const row=document.createElement('tr');row.classList.toggle('practice-help-row',i===p);
    const name=document.createElement('td');name.className='td-person';name.textContent=(i===p?'➜ ':'')+person;row.appendChild(name);
    keys.forEach((key,j)=>{
      const cell=document.createElement('td');cell.dataset.label=labels[j];
      const form=v['conj_'+key]?.[i];
      cell.classList.toggle('practice-help-target',i===p&&key===tense);
      const text=document.createElement('span');text.textContent=form||'—';cell.appendChild(text);
      if(form){const audio=document.createElement('button');audio.type='button';audio.className='audio-btn';audio.textContent='🔊';audio.ariaLabel=(ru?'Послушать: ':'Listen: ')+person+' '+form;audio.onclick=event=>speakGreek(form,event);cell.appendChild(audio);}
      row.appendChild(cell);
    });body.appendChild(row);
  });
  table.appendChild(body);wrap.appendChild(table);content.append(close,title,grammar,note,wrap);
  dialog.setAttribute('aria-labelledby',title.id);
  dialog.onclose=()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();trigger?.focus();};
  if(!dialog.open)dialog.showModal();
  requestAnimationFrame(()=>{dialog.scrollTop=0;});
}

// Place the sticky counter below the navigation only while the navigation is sticky.
(() => {
  const nav = document.querySelector('body > nav');
  if (!nav) return;
  const update = () => document.documentElement.style.setProperty('--main-nav-height', getComputedStyle(nav).position === 'sticky' ? `${nav.getBoundingClientRect().height}px` : '0px');
  update();
  if (window.ResizeObserver) new ResizeObserver(update).observe(nav);
  window.addEventListener('resize', update);
  // Scores must be outside cards whose backdrop filter creates a fixed-position containing block.
  document.querySelectorAll('#sec-practice .exercise .ex-score').forEach(score => {
    const exercise = score.closest('.exercise');
    if (exercise && score.parentElement !== exercise) exercise.prepend(score);
  });
})();

/* ── Illustrated flashcards ── */
const FC_EXAMPLES={"αγοράζω":{"gr":"Αγοράζω μήλα.","ru":"Я покупаю яблоки.","en":"I buy apples.","scene":"Hermes buys apples at a fruit stand."},"αλλάζω":{"gr":"Αλλάζω μπλούζα.","ru":"Я меняю футболку.","en":"I change my shirt.","scene":"Hermes changes his shirt."},"ανεβαίνω":{"gr":"Ανεβαίνω τις σκάλες.","ru":"Я поднимаюсь по лестнице.","en":"I go up the stairs.","scene":"Hermes climbs up a flight of stairs."},"ανοίγω":{"gr":"Ανοίγω το παράθυρο.","ru":"Я открываю окно.","en":"I open the window.","scene":"Hermes opens a window."},"αργώ":{"gr":"Αργώ στο μάθημα.","ru":"Я опаздываю на занятие.","en":"I am late for class.","scene":"Hermes hurries into class late with a clock visible."},"βάζω":{"gr":"Βάζω το βιβλίο στο τραπέζι.","ru":"Я кладу книгу на стол.","en":"I put the book on the table.","scene":"Hermes places a book on a table."},"βγάζω":{"gr":"Βγάζω το βιβλίο από την τσάντα.","ru":"Я достаю книгу из сумки.","en":"I take the book out of the bag.","scene":"Hermes takes a book out of a bag."},"βγαίνω":{"gr":"Βγαίνω από το σπίτι.","ru":"Я выхожу из дома.","en":"I go out of the house.","scene":"Hermes walks out of the house through a doorway."},"βρίσκω":{"gr":"Βρίσκω τα κλειδιά μου.","ru":"Я нахожу свои ключи.","en":"I find my keys.","scene":"Hermes happily finds keys on a table."},"γίνομαι":{"gr":"Γίνομαι γιατρός.","ru":"Я становлюсь врачом.","en":"I become a doctor.","scene":"Hermes puts on a doctors white coat and stethoscope."},"γράφω":{"gr":"Γράφω ένα μήνυμα.","ru":"Я пишу сообщение.","en":"I write a message.","scene":"Hermes writes a message on a phone."},"διαβάζω":{"gr":"Διαβάζω ένα βιβλίο.","ru":"Я читаю книгу.","en":"I read a book.","scene":"Hermes reads an open book."},"δίνω":{"gr":"Δίνω ένα βιβλίο στη φίλη μου.","ru":"Я даю подруге книгу.","en":"I give my friend a book.","scene":"Hermes hands a book to a woman."},"διψώ":{"gr":"Διψώ και θέλω νερό.","ru":"Я хочу пить и хочу воды.","en":"I am thirsty and want water.","scene":"Thirsty Hermes reaches for a glass of water."},"δουλεύω":{"gr":"Δουλεύω στο γραφείο.","ru":"Я работаю в офисе.","en":"I work in an office.","scene":"Hermes works at an office desk with a computer."},"έρχομαι":{"gr":"Έρχομαι στο σπίτι σου.","ru":"Я прихожу к тебе домой.","en":"I come to your house.","scene":"Hermes arrives and greets a friend at her front door."},"ζητάω / ζητώ":{"gr":"Ζητάω ένα ποτήρι νερό.","ru":"Я прошу стакан воды.","en":"I ask for a glass of water.","scene":"Hermes asks a waiter for a glass of water."},"κάθομαι":{"gr":"Κάθομαι στην καρέκλα.","ru":"Я сижу на стуле.","en":"I sit on the chair.","scene":"Hermes sits on a chair."},"καταλαβαίνω":{"gr":"Καταλαβαίνω την ερώτηση.","ru":"Я понимаю вопрос.","en":"I understand the question.","scene":"Hermes understands a teacher pointing to a question mark."},"κατεβαίνω":{"gr":"Κατεβαίνω τις σκάλες.","ru":"Я спускаюсь по лестнице.","en":"I go down the stairs.","scene":"Hermes walks down a flight of stairs."},"κλέβω":{"gr":"Κλέβει ένα πορτοφόλι.","ru":"Он крадёт кошелёк.","en":"He steals a wallet.","scene":"A sneaky thief takes a wallet from a bag."},"κολυμπάω / κολυμπώ":{"gr":"Κολυμπώ στη θάλασσα.","ru":"Я плаваю в море.","en":"I swim in the sea.","scene":"Hermes swimming in the sea."},"λείπω":{"gr":"Σήμερα λείπω από τη δουλειά.","ru":"Сегодня я отсутствую на работе.","en":"I am absent from work today.","scene":"An empty office desk and a clock, with Hermes resting at home seen in a small thought bubble."},"μαθαίνω":{"gr":"Μαθαίνω ελληνικά.","ru":"Я учу греческий.","en":"I learn Greek.","scene":"Hermes studies Greek from an open book."},"μένω":{"gr":"Μένω σε ένα μικρό σπίτι.","ru":"Я живу в маленьком доме.","en":"I live in a small house.","scene":"Hermes stands in front of a small house."},"μιλάω / μιλώ":{"gr":"Μιλάω με τη φίλη μου.","ru":"Я разговариваю с подругой.","en":"I speak with my friend.","scene":"Hermes talks with a female friend."},"μπαίνω":{"gr":"Μπαίνω στο σπίτι.","ru":"Я вхожу в дом.","en":"I enter the house.","scene":"Hermes enters a house through an open door."},"ξεχνάω / ξεχνώ":{"gr":"Ξεχνάω τα κλειδιά μου.","ru":"Я забываю свои ключи.","en":"I forget my keys.","scene":"Hermes leaves his house while his keys remain on the table behind him."},"παίρνω":{"gr":"Παίρνω το λεωφορείο.","ru":"Я еду на автобусе.","en":"I take the bus.","scene":"Hermes boards a city bus."},"παίρνω μέρος":{"gr":"Παίρνω μέρος στον αγώνα.","ru":"Я участвую в соревновании.","en":"I take part in the race.","scene":"Hermes participates in a running race with several runners."},"παραγγέλνω":{"gr":"Παραγγέλνω έναν καφέ.","ru":"Я заказываю кофе.","en":"I order a coffee.","scene":"Hermes orders a coffee from a waiter."},"περιμένω":{"gr":"Περιμένω το λεωφορείο.","ru":"Я жду автобус.","en":"I wait for the bus.","scene":"Hermes waits at a bus stop while a bus approaches in the distance."},"περνάω / περνώ":{"gr":"Περνάω τον δρόμο.","ru":"Я перехожу дорогу.","en":"I cross the road.","scene":"Hermes crosses a street at a zebra crossing."},"πέφτω":{"gr":"Πέφτω από το ποδήλατο.","ru":"Я падаю с велосипеда.","en":"I fall off the bicycle.","scene":"Hermes gently falls off a bicycle, no injury."},"πίνω":{"gr":"Πίνω ένα ποτήρι νερό.","ru":"Я пью стакан воды.","en":"I drink a glass of water.","scene":"Hermes drinks water from a glass."},"πλένω":{"gr":"Πλένω τα χέρια μου.","ru":"Я мою руки.","en":"I wash my hands.","scene":"Hermes washes his hands at a sink."},"πληρώνω":{"gr":"Πληρώνω τον λογαριασμό.","ru":"Я оплачиваю счёт.","en":"I pay the bill.","scene":"Hermes pays a bill at a cafe counter."},"πονάω / πονώ":{"gr":"Πονάει το κεφάλι μου.","ru":"У меня болит голова.","en":"My head hurts.","scene":"Hermes gently holds his aching head."},"προσέχω":{"gr":"Προσέχω στον δρόμο.","ru":"Я внимателен на дороге.","en":"I am careful on the road.","scene":"Hermes looks both ways before crossing the street."},"σηκώνομαι":{"gr":"Σηκώνομαι από το κρεβάτι.","ru":"Я встаю с кровати.","en":"I get out of bed.","scene":"Hermes gets out of bed in the morning."},"σκέφτομαι":{"gr":"Σκέφτομαι τις διακοπές.","ru":"Я думаю об отпуске.","en":"I think about the holidays.","scene":"Hermes thinking about a beach holiday in a thought bubble."},"στέλνω":{"gr":"Στέλνω ένα μήνυμα.","ru":"Я отправляю сообщение.","en":"I send a message.","scene":"Hermes presses send on a message on his phone."},"συνεχίζω":{"gr":"Συνεχίζω να διαβάζω.","ru":"Я продолжаю читать.","en":"I continue reading.","scene":"Hermes continues reading a book with a bookmark."},"ταξιδεύω":{"gr":"Ταξιδεύω με αεροπλάνο.","ru":"Я путешествую на самолёте.","en":"I travel by plane.","scene":"Hermes travels on an airplane looking out the window."},"τηλεφωνώ":{"gr":"Τηλεφωνώ στη μητέρα μου.","ru":"Я звоню маме.","en":"I call my mother.","scene":"Hermes speaks to his mother on a phone."},"τρέχω":{"gr":"Τρέχω στο πάρκο.","ru":"Я бегаю в парке.","en":"I run in the park.","scene":"Hermes runs through a green park."},"φέρνω":{"gr":"Φέρνω ένα ποτήρι νερό.","ru":"Я приношу стакан воды.","en":"I bring a glass of water.","scene":"Hermes brings a glass of water to a friend."},"φεύγω":{"gr":"Φεύγω από το σπίτι.","ru":"Я ухожу из дома.","en":"I leave the house.","scene":"Hermes leaves his home carrying a bag."},"φοράω / φορώ":{"gr":"Φοράω ένα κόκκινο παλτό.","ru":"Я ношу красное пальто.","en":"I wear a red coat.","scene":"Hermes wears a red coat."},"φτάνω":{"gr":"Φτάνω στο ξενοδοχείο.","ru":"Я приезжаю в отель.","en":"I arrive at the hotel.","scene":"Hermes arrives at a hotel carrying a suitcase."},"φτιάχνω":{"gr":"Φτιάχνω έναν καφέ.","ru":"Я готовлю кофе.","en":"I make a coffee.","scene":"Hermes prepares a cup of coffee."},"χρειάζομαι":{"gr":"Χρειάζομαι βοήθεια.","ru":"Мне нужна помощь.","en":"I need help.","scene":"Hermes asks a friend for help carrying a heavy box."},"ψάχνω":{"gr":"Ψάχνω τα κλειδιά μου.","ru":"Я ищу свои ключи.","en":"I look for my keys.","scene":"Hermes searches a room for his keys."},"βλέπω":{"gr":"Βλέπω τη θάλασσα.","ru":"Я вижу море.","en":"I see the sea.","scene":"Hermes looks at the sea from the shore."},"είμαι":{"gr":"Είμαι μαθητής.","ru":"Я ученик.","en":"I am a student.","scene":"Hermes is a student sitting at a school desk."},"έχω":{"gr":"Έχω μια γάτα.","ru":"У меня есть кошка.","en":"I have a cat.","scene":"Hermes gently holds his pet cat."},"θέλω":{"gr":"Θέλω νερό.","ru":"Я хочу воды.","en":"I want water.","scene":"Hermes wants a glass of water on the table."},"κάνω":{"gr":"Κάνω γυμναστική.","ru":"Я занимаюсь спортом.","en":"I exercise.","scene":"Hermes exercises on a yoga mat."},"λέω":{"gr":"Τι λες;","ru":"Что ты говоришь?","en":"What do you say?","scene":"Hermes listens to a friend who is speaking."},"μπορώ":{"gr":"Μπορώ να βοηθήσω.","ru":"Я могу помочь.","en":"I can help.","scene":"Hermes helps a friend carry a box."},"πηγαίνω":{"gr":"Πηγαίνω στη δουλειά.","ru":"Я иду на работу.","en":"I go to work.","scene":"Hermes walks toward an office building."},"τρώω":{"gr":"Τρώω ψωμί.","ru":"Я ем хлеб.","en":"I eat bread.","scene":"Hermes eats bread."},"ξέρω":{"gr":"Ξέρω ελληνικά.","ru":"Я знаю греческий.","en":"I know Greek.","scene":"Hermes confidently reads a Greek book."}};
const FC_IMAGE_INDEX={"αγοράζω":"00","αλλάζω":"01","ανεβαίνω":"02","ανοίγω":"03","αργώ":"04","βάζω":"05","βγάζω":"06","βγαίνω":"07","βρίσκω":"08","γίνομαι":"09","γράφω":"10","διαβάζω":"11","δίνω":"12","διψώ":"13","δουλεύω":"14","έρχομαι":"15","ζητάω / ζητώ":"16","κάθομαι":"17","καταλαβαίνω":"18","κατεβαίνω":"19","κλέβω":"20","κολυμπάω / κολυμπώ":"21","λείπω":"22","μαθαίνω":"23","μένω":"24","μιλάω / μιλώ":"25","μπαίνω":"26","ξεχνάω / ξεχνώ":"27","παίρνω":"28","παίρνω μέρος":"29","παραγγέλνω":"30","περιμένω":"31","περνάω / περνώ":"32","πέφτω":"33","πίνω":"34","πλένω":"35","πληρώνω":"36","πονάω / πονώ":"37","προσέχω":"38","σηκώνομαι":"39","σκέφτομαι":"40","στέλνω":"41","συνεχίζω":"42","ταξιδεύω":"43","τηλεφωνώ":"44","τρέχω":"45","φέρνω":"46","φεύγω":"47","φοράω / φορώ":"48","φτάνω":"49","φτιάχνω":"50","χρειάζομαι":"51","ψάχνω":"52","βλέπω":"53","είμαι":"54","έχω":"55","θέλω":"56","κάνω":"57","λέω":"58","μπορώ":"59","πηγαίνω":"60","τρώω":"61","ξέρω":"62"};
FC_EXAMPLES['κλείνω']={gr:'Κλείνω την πόρτα.',ru:'Я закрываю дверь.',en:'I close the door.'};
const dancePreview={id:'preview-dance',greek:'χορεύω',past:'χόρεψα',future:'θα χορέψω',aoristSupported:true,russian:'танцевать',english:'to dance',ex_gr:'Χορεύω.',ex_ru:'Я танцую.',ex_en:'I dance.',topics:[],group:'a'};
let fcDeck = dictionaryVerbs(), fcIdx = 0, fcRevealed = false;
let fcPicturesEnabled=appStorage.getItem('flashcards-show-pictures')!=='off';
const fcSessionMarks=new Map();let fcReviewing=false;
function renderCombinedProgress(){
 const el=document.getElementById('fcCombinedProgress');if(!el)return;const ru=lang==='ru',total=fcDeck.length,known=fcDeck.filter(v=>(progress.flashcards?.marks?.[v.id] || fcSessionMarks.get(v.id))==='known').length,learning=fcDeck.filter(v=>(progress.flashcards?.marks?.[v.id] || fcSessionMarks.get(v.id))==='learning').length;
 const card=total?`${ru?'Карточка':'Card'} ${fcIdx+1} ${ru?'из':'of'} ${total}`:(ru?'Нет карточек':'No cards');
 const label=ru?`Знаю: ${known} · Повторить: ${learning}`:`Know: ${known} · Review: ${learning}`;
 const done=total>0&&known+learning===total&&!fcReviewing;
 el.innerHTML=`<div class="fc-progress-head"><span>${card}</span><span>${label}</span></div><div class="fc-progress-track" role="img" aria-label="${label}"><span class="fc-progress-known" style="width:${total?known/total*100:0}%"></span><span class="fc-progress-learning" style="width:${total?learning/total*100:0}%"></span></div>${done?`<div class="fc-progress-complete">${ru?'Все карточки отмечены!':'All cards marked!'} ${learning?`<button type="button" class="fc-review-btn" onclick="reviewSessionCards()">${ru?'Повторить слова':'Review words'} · ${learning}</button>`:''}</div>`:''}`;
}
function reviewSessionCards(){const review=fcDeck.filter(v=>(progress.flashcards?.marks?.[v.id] || fcSessionMarks.get(v.id))==='learning');if(!review.length)return;fcDeck=review;fcIdx=0;fcReviewing=true;renderFC();}

function toggleFCFilters(){const content=document.getElementById('fcFilterContent'),button=document.getElementById('fcFilterToggle'),open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));content.classList.toggle('is-open',open)}
function keepFCCardVisible(){
 const card=document.getElementById('fcCard'),progress=document.getElementById('fcCombinedProgress'),bar=document.querySelector('#sec-flashcards .flash-tools'),nav=document.querySelector('body > nav'),controls=document.querySelector('#sec-flashcards .fc-navigation');
 if(!card||!bar||!nav)return;
 requestAnimationFrame(()=>{
  const topInset=Math.max(0,Math.min(nav.getBoundingClientRect().bottom,nav.getBoundingClientRect().height))+bar.getBoundingClientRect().height+10;
  const cardRect=card.getBoundingClientRect(),progressTop=progress?.getBoundingClientRect().top??cardRect.top,bottom=controls?.getBoundingClientRect().bottom||cardRect.bottom;
  const mobileNav=document.querySelector('body > nav .nav-links');
  const bottomInset=mobileNav&&getComputedStyle(mobileNav).position==='fixed'?mobileNav.getBoundingClientRect().height:0;
  if(progressTop<topInset||bottom>window.innerHeight-bottomInset){
   const target=window.scrollY+progressTop-topInset;
   window.scrollTo({top:Math.max(0,target),behavior:'smooth'});
  }
 });
}
function setFCPictures(enabled){fcPicturesEnabled=enabled;appStorage.setItem('flashcards-show-pictures',enabled?'on':'off');updateFCControls()}
let fcMeaningIndex=0;
const fcMeanings=[{image:'close.png',gr:'Κλείνω την πόρτα.',ru:'Я закрываю дверь.',en:'I close the door.',altRu:'Гермес закрывает дверь',altEn:'Hermes closes a door'},{image:'book.png',gr:'Κλείνω ένα δωμάτιο.',ru:'Я бронирую номер.',en:'I book a room.',altRu:'Гермес бронирует номер',altEn:'Hermes books a room'}];
function renderFCMeaning(){
 const v=fcDeck[fcIdx];if(!v)return;
 const demo=v.greek==='κλείνω',dance=v===dancePreview,box=document.getElementById('fcMeanings'),img=document.getElementById('fcPreviewImage'),backImg=document.getElementById('fcBackImage'),imageIndex=FC_IMAGE_INDEX[v.greek],illustration=VERB_ILLUSTRATIONS[v.greek],hasIllustration=demo||dance||!!illustration||imageIndex!==undefined;
 box.hidden=!demo;img.hidden=!hasIllustration;backImg.hidden=demo||!hasIllustration;
 const frontImages=document.getElementById('fcFrontImages'), second=document.getElementById('fcPreviewImageSecond');frontImages.hidden=!hasIllustration;second.hidden=!demo;frontImages.classList.toggle('has-two',demo);if(demo){second.src='/assets/flashcard-preview/book.png';second.alt=lang==='ru'?'Гермес бронирует номер':'Hermes books a room';}
 if(imageIndex!==undefined&&!dance&&!demo){const src='/assets/flashcard-preview/generated-'+imageIndex+'.png';img.src=backImg.src=src;img.alt=backImg.alt=lang==='ru'?FC_EXAMPLES[v.greek].ru:FC_EXAMPLES[v.greek].en;img.onerror=()=>{img.hidden=true;frontImages.hidden=true;};backImg.onerror=()=>{backImg.hidden=true;};}else{img.onerror=null;backImg.onerror=null;}
 if(dance){img.src=backImg.src='/assets/flashcard-preview/dance.png';img.alt=backImg.alt=lang==='ru'?'Афродита танцует':'Aphrodite is dancing';}
 if(illustration&&!demo){img.src=backImg.src='/'+illustration.image;img.alt=backImg.alt=lang==='ru'?illustration.ru:illustration.en;img.onerror=()=>{img.hidden=true;frontImages.hidden=true};backImg.onerror=()=>{backImg.hidden=true};}
 document.getElementById('fcTranslation').hidden=demo;
 document.querySelector('.fc-example-block').hidden=demo;
 if(demo){
  const front=fcMeanings[0];img.src='/assets/flashcard-preview/'+front.image;img.alt=lang==='ru'?front.altRu:front.altEn;
  box.innerHTML=fcMeanings.map((m,i)=>`<div class="fc-meaning-example"><strong>${(lang==='ru'?['Закрывать','Бронировать']:['Close','Book'])[i]}</strong><img src="/assets/flashcard-preview/${m.image}" alt="${lang==='ru'?m.altRu:m.altEn}"><div class="fc-meaning-greek">${m.gr} <button type="button" class="audio-btn" data-example="${i}" aria-label="${lang==='ru'?'Прослушать предложение':'Listen to the sentence'}">🔊</button></div><div class="fc-meaning-translation">${lang==='ru'?m.ru:m.en}</div></div>`).join('');
  box.querySelectorAll('[data-example]').forEach(b=>b.addEventListener('click',e=>speakGreek(fcMeanings[Number(b.dataset.example)].gr,e)));
 }
 const audio=document.getElementById('fcExampleAudio');audio.setAttribute('aria-label',lang==='ru'?'Прослушать предложение':'Listen to the sentence');audio.onclick=e=>speakGreek(document.getElementById('fcExampleGreek').textContent,e);
 document.getElementById('fcRevealAction').textContent=lang==='ru'?'Нажмите, чтобы открыть':'Click to reveal';
}

function renderFC() {
  const restoreKey='greekFlashcardView';
  if(!renderFC.restored&&document.getElementById('flashTopic').options.length){renderFC.restored=true;try{const view=JSON.parse(sessionStorage.getItem(restoreKey)||'null');if(view&&view.set===selectedLearningSet){document.getElementById('flashTopic').value=view.topic||'all';document.getElementById('flashGroup').value=view.group||'all';difficultMode=!!view.difficult;applyFlashFilter();const idx=fcDeck.findIndex(v=>v.id===view.verb);if(idx>=0)fcIdx=idx;}}catch{}}
  try{if(renderFC.restored)sessionStorage.setItem(restoreKey,JSON.stringify({set:selectedLearningSet,topic:document.getElementById('flashTopic').value,group:document.getElementById('flashGroup').value,difficult:difficultMode,verb:fcDeck[fcIdx]?.id}));}catch{}
  fcRevealed = false;
  updateFCControls();
  renderCombinedProgress();
  const v = fcDeck[fcIdx];
  const formNote = document.getElementById('fcFormNote');
  if (formNote) {
    formNote.textContent = v?.formNotes?.[lang] || '';
    formNote.hidden = !formNote.textContent;
  }
  if(!v){ document.getElementById('fcFrontImages').hidden=true;document.getElementById('fcMeanings').hidden=true;document.getElementById('fcPreviewImage').hidden=true;document.getElementById('fcBackImage').hidden=true;
    document.getElementById('fcCounter').textContent='0 / 0';
    document.getElementById('fcVerb').textContent=t('empty_practice');
    document.getElementById('fcCard').classList.remove('revealed');
    ['fcPrevBtn','fcKnownBtn','fcNextBtn','markDifficultBtn','fcAudioBtn'].forEach(id=>document.getElementById(id).hidden=true);
    return;
  }
  ['fcPrevBtn','fcKnownBtn','markDifficultBtn','fcAudioBtn'].forEach(id=>document.getElementById(id).hidden=false);
  document.getElementById('fcNextBtn').hidden=false;
  document.getElementById('fcCard').classList.remove('revealed');
  document.getElementById('fcCounter').textContent = `${fcIdx+1} / ${fcDeck.length}`;
  document.getElementById('fcVerb').textContent = v.greek;
  document.getElementById('fcFrontLabel').textContent = t('fc_front_label');
  document.getElementById('fcTranslation').textContent = verbTrans(v);
  const pastLabel = v.pastAspect === 'shared'
    ? (lang === 'ru' ? 'Аорист / имперфект:' : 'Aorist / imperfect:')
    : t('fc_past');
  document.getElementById('fcPastLbl').textContent = pastLabel + ' ' + v.past;
  document.getElementById('fcPresLbl').textContent  = t('fc_pres') + ' ' + v.greek;
  document.getElementById('fcFutLbl').textContent   = t('fc_fut')  + ' ' + v.future;
  const cardParams=new URLSearchParams(location.search);
  const cardLevel=cardParams.get('verbLevel')||cardParams.get('verbSet')||(selectedLearningSet==='b1'?'b1':cardParams.get('level'))||'a2';
  const imperfectChip=document.getElementById('fcImperfectLbl');
  if(imperfectChip){
    const isB1=cardLevel==='b1'||cardLevel==='all'&&v.learningSet==='b1';
    imperfectChip.hidden=!isB1;
    imperfectChip.textContent=isB1?(lang==='ru'?'Длит. прош. (παρατατικός): ':'Imperfect (παρατατικός): ')+(v.imperfect||A2_IMPERFECT_DICTIONARY[v.greek]||'—'):'';
  }

  const illustration=VERB_ILLUSTRATIONS[v.greek], example=FC_EXAMPLES[v.greek];
  document.getElementById('fcExampleGreek').textContent = illustration?.sentence || example?.gr || verbExGreek(v);
  document.getElementById('fcExample').textContent = illustration?.[lang] || example?.[lang] || verbExTranslation(v);
  renderFCMeaning();

  document.getElementById('fcNextBtn').textContent = '→';
  document.getElementById('fcPrevBtn').setAttribute('aria-label',lang==='ru'?'Предыдущая карточка':'Previous card');
  document.getElementById('fcNextBtn').setAttribute('aria-label',lang==='ru'?'Следующая карточка':'Next card');
  document.getElementById('fcAudioBtn').textContent = t('fc_audio');
  document.getElementById('fcAudioBtn').onclick = event => speakGreek(v.greek,event);
  document.getElementById('markDifficultBtn').classList.toggle('selected',difficultIds.has(v.id));
  document.getElementById('markDifficultBtn').setAttribute('aria-pressed',String(difficultIds.has(v.id)));


}

function fcShow(granted=false) {
  if(!granted&&window.Subscriptions?.use){const card=fcDeck[fcIdx];return Subscriptions.use('cards',Subscriptions.task(card),()=>{if(fcDeck[fcIdx]===card)fcShow(true);});}
  fcRevealed = true;
  document.getElementById('fcCard').classList.add('revealed');
  keepFCCardVisible();

  document.getElementById('fcNextBtn').style.display = 'inline-block';
}

function fcHide() {
  fcRevealed = false;
  document.getElementById('fcCard').classList.remove('revealed');
  keepFCCardVisible();
}

function fcFlip() {
  fcRevealed ? fcHide() : fcShow();
}

function fcNext() {
  if (fcIdx < fcDeck.length-1) fcIdx++;
  else { fcDeck = [...fcDeck].sort(()=>Math.random()-0.5); fcIdx = 0; }
  renderFC();
  keepFCCardVisible();
}

function fcShuffle() {
  fcDeck = [...fcDeck].sort(()=>Math.random()-0.5);
  fcIdx = 0; renderFC();
}

function applyFlashFilter() {
  fcReviewing=false;
  const topic=document.getElementById('flashTopic').value;
  const group=document.getElementById('flashGroup').value;
  const matches=v=>(topic==='all'||(topic.startsWith('verb:')?v.id===topic.slice(5):v.topics.includes(topic)))&&(group==='all'||(group==='special-past'?!v.aoristSupported:group==='irregular'?v.irregular:v.group===group));
  fcDeck=dictionaryVerbs().filter(v=>matches(v)&&(!difficultMode||difficultIds.has(v.id)));
  fcIdx=0; renderFC();
  window.dispatchEvent(new Event('verb-filters-changed'));
}
function toggleDifficultMode(){setFCMode(!difficultMode)}
function updateFCControls(){
  const ru=lang==='ru';
  const filterTitle=document.getElementById('fcFilterTitle'), filterSummary=document.getElementById('fcFilterSummary'), topic=document.getElementById('flashTopic');
  if(filterTitle)filterTitle.textContent=ru?'Фильтры':'Filters';
  if(filterSummary)filterSummary.textContent=(topic?.selectedOptions?.[0]?.textContent||'')+' · '+(ru?(fcPicturesEnabled?'С картинками':'Без картинок'):(fcPicturesEnabled?'With pictures':'Without pictures'));
  const section=document.getElementById('sec-flashcards');
  if(section)section.classList.toggle('fc-images-off',!fcPicturesEnabled);
  for(const [id,enabled,label] of [['fcPicturesOn',true,ru?'С картинками':'With pictures'],['fcPicturesOff',false,ru?'Без картинок':'Without pictures']]){
    const button=document.getElementById(id);if(button){button.textContent=label;button.classList.toggle('active',fcPicturesEnabled===enabled);button.setAttribute('aria-pressed',String(fcPicturesEnabled===enabled))}
  }

  const labels={fcAllBtn:ru?'Все слова':'All words',difficultBtn:(ru?'Ещё учу':'Still learning')+' · '+difficultIds.size,fcKnownBtn:ru?'✓ Знаю':'✓ I know',markDifficultBtn:ru?'✕ Ещё учу':'✕ Still learning',fcPrevBtn:'←'};
  for(const [id,text] of Object.entries(labels)){const e=document.getElementById(id);if(e)e.textContent=text}
  for(const [id,selected] of [['fcAllBtn',!difficultMode],['difficultBtn',difficultMode]]){const e=document.getElementById(id);if(e){e.classList.toggle('active',selected);e.setAttribute('aria-pressed',String(selected))}}
}
function setFCMode(learning){difficultMode=learning;applyFlashFilter()}
function fcPrevious(){if(!fcDeck.length)return;fcIdx=(fcIdx+fcDeck.length-1)%fcDeck.length;renderFC();keepFCCardVisible()}
function markCurrentFC(learning){
  const v=fcDeck[fcIdx];if(!v)return;
  fcSessionMarks.set(v.id,learning?'learning':'known');
  progress.flashcards ||= {marks:{}};progress.flashcards.marks ||= {};progress.flashcards.marks[v.id]=learning?'learning':'known';
  learning?difficultIds.add(v.id):difficultIds.delete(v.id);saveProgress();
  if(difficultMode&&!learning){fcDeck=fcDeck.filter(card=>card.id!==v.id);if(fcIdx>=fcDeck.length)fcIdx=0;renderFC()}
  else fcNext();
}
function toggleCurrentDifficult(){const v=fcDeck[fcIdx];if(v)markCurrentFC(!difficultIds.has(v.id))}


document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('fcCard')?.addEventListener('click', fcFlip);
  document.getElementById('fcRevealAction')?.addEventListener('click',e=>{e.stopPropagation();fcShow()});
});

/* ── Generic scored MC helper ──────────────────────── */
function renderMC(opts, correctAnswer, containerId, onSelect) {
  const grid = document.getElementById(containerId);
  grid.innerHTML = '';
  const allowanceTask={};
  opts.forEach(opt => {
    const b = document.createElement('button');
    b.className = 'opt-btn';
    b.textContent = opt;
    b.dataset.key = opt;
    b.onclick = () => {
      const answer=()=>{if(b.isConnected&&!b.disabled)onSelect(b,opt,correctAnswer);};
      if(window.Subscriptions?.use){const format={qOpts:'quiz',tOpts:'tense',cjOpts:'conj',ctOpts:'change'}[containerId];Subscriptions.use(format,Subscriptions.task(allowanceTask),answer);}else answer();
    };
    grid.appendChild(b);
  });
}

function lockMC(containerId, correctAnswer, chosenBtn) {
  document.querySelectorAll('#' + containerId + ' .opt-btn').forEach(b => {
    b.disabled = true;
    if (b.dataset.key === correctAnswer) b.classList.add('correct');
  });
}

const practiceRailStates={qScore:[],tScore:[],cjScore:[],ctScore:[]};
let answerSoundsEnabled=appStorage.getItem('greekAnswerSounds')!=='off';
function toggleAnswerSounds(){answerSoundsEnabled=!answerSoundsEnabled;appStorage.setItem('greekAnswerSounds',answerSoundsEnabled?'on':'off');document.querySelectorAll('.answer-sound-toggle').forEach(button=>{button.setAttribute('aria-pressed',String(answerSoundsEnabled));button.textContent=answerSoundsEnabled?(lang==='ru'?'🔊 Звук: вкл.':'🔊 Sound: on'):(lang==='ru'?'🔇 Звук: выкл.':'🔇 Sound: off');});}
function playAnswerSound(ok,soft=false){if(!answerSoundsEnabled)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const ctx=new C(),gain=ctx.createGain(),now=ctx.currentTime;gain.connect(ctx.destination);gain.gain.setValueAtTime(soft&&!ok?.018:.035,now);gain.gain.exponentialRampToValueAtTime(.001,now+.24);(ok?[660,880]:soft?[440,392]:[350,260]).forEach((frequency,i)=>{const tone=ctx.createOscillator();tone.frequency.value=frequency;tone.connect(gain);tone.start(now+i*.1);tone.stop(now+i*.1+.12);if(i===1)tone.onended=()=>ctx.close();});}catch(_){}}

const practiceReview={tScore:{queue:[],review:false,count:0},cjScore:{queue:[],review:false,count:0},ctScore:{queue:[],review:false,count:0}};
function resetPracticeReview(id){practiceRailStates[id]=[];practiceReview[id]={queue:[],review:false,count:0};}
function recordPracticeReview(id,index,ok){const r=practiceReview[id];if(!r.review&&!ok){r.queue.push(index);r.count++;}else if(r.review&&!ok)r.queue.push(index);practiceRailStates[id][index]=ok;}
function nextPracticeItem(id,index,total){const r=practiceReview[id];if(!r.review&&index+1<total)return index+1;if(r.queue.length){r.review=true;return r.queue.shift();}return null;}
function trainingProgressHTML(completed,total,review=false){
  total=Math.max(0,Number(total)||0);completed=Math.max(0,Math.min(total,Number(completed)||0));
  const ru=lang==='ru',label=(ru?'Выполнено ':'Completed ')+completed+(ru?' из ':' of ')+total;
  return `<div class="training-progress"><div class="training-progress-heading"><span>${label}${review?(ru?' · повторение':' · review'):''}</span><button type="button" class="answer-sound-toggle" aria-pressed="${answerSoundsEnabled}" onclick="toggleAnswerSounds()">${answerSoundsEnabled?(ru?'🔊 Звук':'🔊 Sound'):(ru?'🔇 Звук':'🔇 Sound')}</button></div><progress max="${total||1}" value="${completed}" aria-label="${label}">${completed} / ${total}</progress></div>`;
}
function permanentPracticeHelp(containerId,item){
  const container=document.getElementById(containerId);if(!container||!item?.v)return;
  let button=container.querySelector('.permanent-practice-help');
  if(!button){button=document.createElement('button');button.type='button';button.className='tool-btn permanent-practice-help';const word=container.querySelector('.ex-verb');if(word)word.after(button);else container.appendChild(button);}
  button.textContent=lang==='ru'?'Справка по глаголу':'Verb reference';button.onclick=()=>openPracticeHelp(item,button);
}

function renderPracticeProgress(id,total){const el=document.getElementById(id);if(!el)return;const states=practiceRailStates[id]||[];el.innerHTML=trainingProgressHTML(states.filter(value=>value===true||value===false).length,total,practiceReview[id]?.review);}
function practiceReviewFeedback(id,ok,answer){if(ok)return practiceReview[id].review?(lang==='ru'?'Отлично, теперь получилось!':'Great, you got it this time!'):t('correct');return (lang==='ru'?'Почти! Правильный ответ: ':'Almost! The correct answer: ')+answer+'. '+(lang==='ru'?'Попробуем ещё раз в конце тренировки.':'We will try again at the end.');}

/* ── Quiz (translation) ──────────────────────────── */
let qDeck=[], qIdx=0, qCorrect=0, qAnswered=false, qDir='gr',qReviewQueue=[],qReviewMode=false,qReviewCount=0;
function resetQuizReview(){practiceRailStates.qScore=[];qReviewQueue=[];qReviewMode=false;qReviewCount=0;}
function renderQuizProgress(){const el=document.getElementById('qScore');if(el)el.innerHTML=trainingProgressHTML(practiceRailStates.qScore.filter(value=>value===true||value===false).length,qDeck.length,qReviewMode);}
function renderQuizFeedback(v,ok){const fb=document.getElementById('qFeedback');fb.replaceChildren();fb.className='feedback '+(ok?'correct':'wrong');if(ok){fb.textContent=qReviewMode?(lang==='ru'?'Отлично, теперь получилось!':'Great, you got it this time!'):t('correct')+' '+verbEx(v);return;}const line=document.createElement('div');line.textContent=(lang==='ru'?'Почти! ':'Almost! ')+v.greek+' — '+verbTrans(v)+'.';const hint=document.createElement('div');hint.textContent=lang==='ru'?'Попробуем это слово ещё раз в конце тренировки.':'We will practise this word again at the end.';const audio=document.createElement('button');audio.type='button';audio.className='audio-btn quiz-feedback-audio';audio.textContent=lang==='ru'?'🔊 Послушать слово':'🔊 Listen to the word';audio.onclick=event=>speakGreek(v.greek,event);fb.append(line,audio,hint);}

function initQuiz() {
  resetQuizReview();
  qDeck = [...practicePool].sort(()=>Math.random()-0.5).slice(0,SESSION_SIZE);
  qIdx=0; qCorrect=0; qAnswered=false;
  document.getElementById('qDirBtn').textContent = qDir === 'gr' ? t('dir_gr_lang') : t('dir_lang_gr');
  renderQuiz();
}

function renderQuiz() {
  qAnswered = false;
  const v = qDeck[qIdx];
  const audioBtn=document.getElementById('qAudioBtn');
  document.getElementById('qFeedback').className = 'feedback';
  document.getElementById('qFeedback').replaceChildren();
  document.getElementById('qNext').classList.remove('show');
  renderQuizProgress();

  const others = practicePool.filter(x=>x!==v).sort(()=>Math.random()-0.5).slice(0,3);
  if (qDir === 'gr') {
    document.getElementById('qPrompt').textContent = t('q_gr_to_lang');
    document.getElementById('qVerb').textContent   = v.greek;
    document.getElementById('qSub').textContent    = '';
    audioBtn.hidden=false;
    audioBtn.setAttribute('aria-label',t('fc_audio'));
    audioBtn.onclick=event=>speakGreek(v.greek,event);
    const opts = [v,...others].sort(()=>Math.random()-0.5).map(x=>verbTrans(x));
    renderMC(opts, verbTrans(v), 'qOpts', (btn, chosen, correct) => handleQuizAnswer(btn, chosen, verbTrans(v), v));
  } else {
    document.getElementById('qPrompt').textContent = t('q_lang_to_gr');
    document.getElementById('qVerb').textContent   = verbTrans(v);
    document.getElementById('qSub').textContent    = '';
    audioBtn.hidden=true;
    const opts = [v,...others].sort(()=>Math.random()-0.5).map(x=>x.greek);
    renderMC(opts, v.greek, 'qOpts', (btn, chosen, correct) => handleQuizAnswer(btn, chosen, v.greek, v));
  }
}

function handleQuizAnswer(btn, chosen, correct, v) {
  if (qAnswered) return; qAnswered = true;
  const ok = chosen === correct;
  if(!qReviewMode){if(ok)qCorrect++;else{qReviewQueue.push(qIdx);qReviewCount++;}}else if(!ok)qReviewQueue.push(qIdx);
  practiceRailStates.qScore[qIdx]=ok; playAnswerSound(ok,true); recordAnswer(v,'translation',ok);
  lockMC('qOpts', correct, btn);
  if (!ok) btn.classList.add('wrong');
  renderQuizFeedback(v,ok);
  document.getElementById('qNext').classList.add('show');
  renderQuizProgress();
}

function toggleQDir() {
  qDir = qDir === 'gr' ? 'lang' : 'gr';
  document.getElementById('qDirBtn').textContent = qDir === 'gr' ? t('dir_gr_lang') : t('dir_lang_gr');
  qIdx=0; qCorrect=0; resetQuizReview(); renderQuiz();
}

function nextQuiz() { if(!qAnswered)return;if(!qReviewMode&&qIdx+1<qDeck.length){qIdx++;renderQuiz();return;}if(qReviewQueue.length){qReviewMode=true;qIdx=qReviewQueue.shift();renderQuiz();return;}showResults('quiz',qCorrect,qDeck.length); }

function answerProgressHTML(states,current){return trainingProgressHTML(states.filter(value=>value===true||value===false).length,states.length);}
/* ── Matching (verb ↔ translation) ──────────────── */
let matchSel=null, matchPaired=0, matchTotal=0,matchKeys=[],matchResults={};
function renderMatchProgress(){const target=document.getElementById('matchScore');if(target)target.innerHTML=trainingProgressHTML(matchKeys.filter(key=>matchResults[key]===true).length,matchKeys.length);}

function initMatch() {
  matchSel=null; matchPaired=0;
  const sample = [...practicePool].sort(()=>Math.random()-0.5).slice(0,6);
  matchTotal=sample.length;matchKeys=sample.map(v=>v.id);matchResults={};renderMatchProgress();
  const lItems = [...sample].sort(()=>Math.random()-0.5);
  const rItems = [...sample].sort(()=>Math.random()-0.5);
  const lCol = document.getElementById('matchLeft');
  const rCol = document.getElementById('matchRight');
  document.getElementById('matchColL').textContent = t('match_col_l');
  document.getElementById('matchColR').textContent = t('match_col_r');
  lCol.innerHTML=''; rCol.innerHTML='';
  document.getElementById('matchInfo').textContent = t('match_info');
  document.getElementById('matchRestart').classList.remove('show');
  const matchForm=v=>selectedPracticeTense==='past'?v.past:selectedPracticeTense==='fut'?v.future:v.greek;
  lItems.forEach(v => {
    const el = mkEl('button','match-item',matchForm(v)); el.dataset.key=v.id; el.dataset.side='left';
    el.onclick = ()=>handleMatch(el); lCol.appendChild(el);
  });
  rItems.forEach(v => {
    const el = mkEl('button','match-item ru',verbTrans(v)); el.dataset.key=v.id; el.dataset.side='right';
    el.onclick = ()=>handleMatch(el); rCol.appendChild(el);
  });
}

function mkEl(tag,cls,text) { const e=document.createElement(tag); e.className=cls; e.textContent=text; return e; }

function handleMatch(el) {
  if (el.classList.contains('matched')) return;
  if (!matchSel) {
    if (el.dataset.side==='right') return;
    el.classList.add('selected'); matchSel=el; renderMatchProgress(); return;
  }
  if (el.dataset.side==='left') { matchSel.classList.remove('selected'); el.classList.add('selected'); matchSel=el; renderMatchProgress(); return; }
  if(!arguments[1]&&window.Subscriptions?.use){const selected=matchSel;return Subscriptions.use('match',Subscriptions.task(selected),()=>{if(el.isConnected&&matchSel===selected)handleMatch(el,true);});}
  if (el.dataset.key===matchSel.dataset.key) {
    [el,matchSel].forEach(e=>{ e.classList.remove('selected'); e.classList.add('matched'); });
    matchPaired++;matchResults[matchSel.dataset.key]=true;
    playAnswerSound(true,true); recordAnswer(ALL_VERBS.find(v=>v.id===el.dataset.key),selectedPracticeTense,true);
    if (matchPaired===matchTotal) { document.getElementById('matchInfo').textContent=t('match_all'); document.getElementById('matchRestart').classList.add('show'); }
  } else {
    matchResults[matchSel.dataset.key]=false;
    playAnswerSound(false,true); recordAnswer(ALL_VERBS.find(v=>v.id===matchSel.dataset.key),selectedPracticeTense,false);
    [el,matchSel].forEach(e=>e.classList.add('wrong-flash'));
    const old=matchSel;
    setTimeout(()=>{ [el,old].forEach(e=>e.classList.remove('wrong-flash','selected')); },500);
  }
  matchSel=null;renderMatchProgress();
}

/* ── Tense Identification ────────────────────────── */
let tItems=[], tIdx=0, tCorrect=0, tAnswered=false;

function buildTItems() {
  const a=[];
  practicePool.forEach(v=>{
    if(selectedPracticeTense==='mixed'||selectedPracticeTense==='pres')a.push({form:v.greek,tense:'pres',v});
    if(v.past&&(selectedPracticeTense==='mixed'||selectedPracticeTense==='past'))a.push({form:v.past,tense:'past',v});
    if(selectedPracticeTense==='mixed'||selectedPracticeTense==='fut')a.push({form:v.future,tense:'fut',v});
  });
  return a.sort(()=>Math.random()-0.5);
}

function initTense() { resetPracticeReview('tScore'); tItems=buildTItems().slice(0,SESSION_SIZE); tIdx=0; tCorrect=0; renderTense(); }

function renderTense() {
  tAnswered=false;
  const item=tItems[tIdx];
  document.getElementById('tPrompt').textContent = t('q_tense');
  document.getElementById('tForm').textContent   = item.form;
  const audioBtn=document.getElementById('tAudioBtn');
  audioBtn.hidden=false;
  audioBtn.setAttribute('aria-label',t('fc_audio'));
  audioBtn.onclick=event=>speakGreek(item.form,event);
  document.getElementById('tSub').textContent    = `(${verbTrans(item.v)})`;
  document.getElementById('tFeedback').className = 'feedback';
  document.getElementById('tNext').classList.remove('show');
  renderPracticeProgress('tScore',tItems.length);
  const tenseMap = {pres:t('pres_t'), past:t('past_t'), fut:t('fut_t')};
  const correctLabel = tenseMap[item.tense];
  const opts = [t('pres_t'),t('past_t'),t('fut_t')];
  renderMC(opts, correctLabel, 'tOpts', (btn, chosen) => {
    if (tAnswered) return; tAnswered=true;
    const ok = chosen===correctLabel;
    if (ok&&!practiceReview.tScore.review) tCorrect++;
    recordPracticeReview('tScore',tIdx,ok); playAnswerSound(ok,true); recordAnswer(item.v,item.tense,ok);
    lockMC('tOpts', correctLabel, btn);
    if (!ok) btn.classList.add('wrong');
    const fb=document.getElementById('tFeedback');
    fb.className='feedback '+(ok?'correct':'wrong');
    fb.textContent = practiceReviewFeedback('tScore',ok,correctLabel);
    if(!ok)addPracticeHelp(fb,item);
    document.getElementById('tNext').classList.add('show');
    renderPracticeProgress('tScore',tItems.length);
  });
}

function nextTense() {const next=nextPracticeItem('tScore',tIdx,tItems.length);if(next===null)showResults('tense',tCorrect,tItems.length);else{tIdx=next;renderTense();}}

/* ── Conjugation ─────────────────────────────────── */
let cjDeck=[], cjIdx=0, cjCorrect=0, cjAnswered=false;

function buildCjItems() {
  const a=[];
  practicePool.forEach(v=>{ [0,1,2,3,4,5].forEach(p=>{
    if(v.conj_pres[p]&&(selectedPracticeTense==='mixed'||selectedPracticeTense==='pres'))a.push({v,p,tense:'pres',correct:v.conj_pres[p]});
    if(v.conj_past[p]&&(selectedPracticeTense==='mixed'||selectedPracticeTense==='past'))a.push({v,p,tense:'past',correct:v.conj_past[p]});
    if(v.conj_fut[p]&&(selectedPracticeTense==='mixed'||selectedPracticeTense==='fut'))a.push({v,p,tense:'fut',correct:v.conj_fut[p]});
  }); });
  return a.sort(()=>Math.random()-0.5);
}

function initConj() { resetPracticeReview('cjScore'); cjDeck=buildCjItems().slice(0,SESSION_SIZE); cjIdx=0; cjCorrect=0; renderConj(); }

function renderConj() {
  cjAnswered=false;
  const item=cjDeck[cjIdx];
  permanentPracticeHelp('ex-conj',item);
  document.getElementById('cjPrompt').textContent = t('q_conj');
  document.getElementById('cjVerb').textContent   = `${practicePersonLabel(item.v,item.p)} + ${item.v.greek} · ${t(item.tense+'_t')} (${verbTrans(item.v)})`;
  document.getElementById('cjFeedback').className = 'feedback';
  document.getElementById('cjNext').classList.remove('show');
  renderPracticeProgress('cjScore',cjDeck.length);
  // Wrong options: other persons of same verb + one from another verb
  const forms=item.tense==='pres'?item.v.conj_pres:item.tense==='past'?item.v.conj_past:item.v.conj_fut;
  const wrongPool = [...new Set(forms.filter(form=>form&&form!==item.correct))];
  const otherVerbs=practicePool.filter(v=>v!==item.v&&(item.tense==='pres'?v.conj_pres:item.tense==='past'?v.conj_past:v.conj_fut)?.[item.p]);
  const other=otherVerbs[Math.floor(Math.random()*otherVerbs.length)]||item.v;
  const extra = (item.tense==='pres'?other.conj_pres:item.tense==='past'?other.conj_past:other.conj_fut)?.[item.p];
  const opts = [...new Set([item.correct, ...wrongPool.sort(()=>Math.random()-0.5), extra].filter(Boolean))].slice(0,4).sort(()=>Math.random()-0.5);
  renderMC(opts, item.correct, 'cjOpts', (btn, chosen, correct) => {
    if (cjAnswered) return; cjAnswered=true;
    const ok = chosen===correct;
    if (ok&&!practiceReview.cjScore.review) cjCorrect++;
    recordPracticeReview('cjScore',cjIdx,ok); playAnswerSound(ok,true); recordAnswer(item.v,item.tense,ok);
    lockMC('cjOpts', correct, btn);
    if (!ok) btn.classList.add('wrong');
    const fb=document.getElementById('cjFeedback');
    fb.className='feedback '+(ok?'correct':'wrong');
    fb.textContent = practiceReviewFeedback('cjScore',ok,correct);
    if(!ok)addPracticeHelp(fb,item);
    document.getElementById('cjNext').classList.add('show');
    renderPracticeProgress('cjScore',cjDeck.length);
  });
}

function nextConj() {const next=nextPracticeItem('cjScore',cjIdx,cjDeck.length);if(next===null)showResults('conj',cjCorrect,cjDeck.length);else{cjIdx=next;renderConj();}}

/* ── Fill in Blank ───────────────────────────────── */
let fDeck=[], fIdx=0, fCorrect=0, fAnswered=false, fStates=[];
let autoAdvanceTimer=null, autoAdvanceGeneration=0;
function cancelAutoAdvance(){ clearTimeout(autoAdvanceTimer); autoAdvanceGeneration++; }
function scheduleAutoAdvance(exId,index,advance){
  cancelAutoAdvance(); const generation=autoAdvanceGeneration;
  const go=()=>{
    if(generation!==autoAdvanceGeneration || !document.getElementById('sec-practice').classList.contains('active') || !document.getElementById('ex-'+exId).classList.contains('active'))return;
    if((exId==='fill'?fIdx:situationIdx)!==index)return;
    const reward=document.getElementById('rewardDialog');
    if(reward.open){reward.addEventListener('close',go,{once:true});return;}
    advance();
  };
  autoAdvanceTimer=setTimeout(go,1000);
}
function returnToLast(id){
  cancelAutoAdvance(); const exercise=document.getElementById('ex-'+id);
  exercise.querySelector('.results-wrap')?.remove();
  [...exercise.children].forEach(child=>{child.hidden=false;});
  if(id==='fill'){fIdx=fDeck.length-1;renderFill();}
  else {situationIdx=situationDeck.length-1;renderSituation();}
}

function buildFillItems() {
  const items=[];
  practicePool.forEach(v=>[0,1,2,3,4,5].forEach(p=>{
    const add=(tense,forms)=>{
      const fullAnswer=forms?.[p];
      if(!fullAnswer)return;
      const tokens=fullAnswer.split(/\s+/); const token=tokens.reduce((a,b)=>b.length>a.length?b:a,'');
      const start=Math.max(1,Math.floor(token.length*.45));
      const hiddenLength=Math.max(1,Math.min(3,token.length-start-(token.length>4?1:0)));
      const missing=token.slice(start,start+hiddenLength);
      const maskedToken=token.slice(0,start)+'_'.repeat(hiddenLength)+token.slice(start+hiddenLength);
      const masked=fullAnswer.replace(token,maskedToken);
      items.push({masked,answer:missing,fullAnswer,v,p,tense});
    };
    if(selectedPracticeTense==='mixed'||selectedPracticeTense==='pres')add('pres',v.conj_pres);
    if(v.past&&(selectedPracticeTense==='mixed'||selectedPracticeTense==='past'))add('past',v.conj_past);
    if(selectedPracticeTense==='mixed'||selectedPracticeTense==='fut')add('fut',v.conj_fut);
  }));
  return items.sort(()=>Math.random()-0.5);
}
function renderFillProgress(){const el=document.getElementById('fillScore');if(!el)return;const states=Array.from({length:fDeck.length},(_,i)=>fStates[i]?.solved?true:fStates[i]?.attempted?false:null);el.innerHTML=answerProgressHTML(states,fIdx);}
function initFill() { cancelAutoAdvance(); fDeck=buildFillItems().slice(0,SESSION_SIZE); fIdx=0; fCorrect=0; fAnswered=false; fStates=[]; renderFill(); }

function renderFill() {
  const item=fDeck[fIdx], state=fStates[fIdx]||{};
  fAnswered=Boolean(state.solved);
  document.getElementById('fillPrompt').textContent=t('q_fill');
  const gap=item.masked.match(/_+/);
  document.getElementById('fillPerson').textContent=practicePersonLabel(item.v,item.p);
  document.getElementById('fillWordBefore').textContent=item.masked.slice(0,gap.index);
  document.getElementById('fillWordAfter').textContent=item.masked.slice(gap.index+gap[0].length);
  const audio=document.getElementById('fillAudio');
  audio.hidden=!('speechSynthesis' in window);
  audio.setAttribute('aria-label',t('fc_audio'));
  audio.onclick=event=>speakGreek(item.fullAnswer,event);
  document.getElementById('fillHint').textContent=`${t('hint')} ${verbTrans(item.v)} · ${t(item.tense+'_t')}`;
  document.getElementById('fillTip').textContent=accentHelpText();
  const input=document.getElementById('fillInput'); input.value=state.input||''; input.className='fill-input'+(state.solved?' correct':state.attempted?' wrong':'');
  input.readOnly=Boolean(state.solved);
  document.getElementById('fillInputMeasure').textContent=input.value||'_'.repeat(item.answer.length);
  const feedback=document.getElementById('fillFeedback'); feedback.dataset.result=state.result||'';
  feedback.className='feedback'+(state.solved?' correct':state.attempted?' wrong':'');
  feedback.textContent=state.solved?`${lang==='ru'?'Отлично, получилось!':'Great, you got it!'} ${item.fullAnswer}`:state.attempted?`${state.result==='almost'?(lang==='ru'?'Почти! Проверь ударение.':'Almost! Check the accent.'):(lang==='ru'?'Почти! Попробуй ещё раз.':'Almost! Try again.')} ${lang==='ru'?'Подсказка':'Hint'}: ${item.answer} → ${item.fullAnswer}`:'';
  if(state.attempted&&!state.solved)addPracticeHelp(feedback,item);
  document.getElementById('fillNext').classList.toggle('show',Boolean(state.solved));
  document.getElementById('fillPrev').disabled=fIdx===0;
  document.getElementById('fillCheck').textContent=t(state.attempted&&!state.solved?'try_again':'check');
  document.getElementById('fillCheck').disabled=Boolean(state.solved);
  renderFillProgress();
}

function checkFill(granted=false) {
  const input=document.getElementById('fillInput'); if(!input.value.trim()||fAnswered)return;
  const item=fDeck[fIdx], state=fStates[fIdx]||(fStates[fIdx]={});
  if(!granted&&window.Subscriptions?.use)return Subscriptions.use('fill',Subscriptions.task(item),()=>{if(fDeck[fIdx]===item)checkFill(true);});
  const result=checkStr(input.value,item.answer), ok=result==='correct';
  playAnswerSound(ok,true); recordAnswer(item.v,item.tense,ok); if(ok)fCorrect++;
  state.attempted=true; state.input=input.value; state.result=result; state.solved=ok;
  renderFill();
  if(ok)scheduleAutoAdvance('fill',fIdx,nextFill); else { input.focus(); input.select(); }
}

document.addEventListener('DOMContentLoaded', ()=>{
  document.documentElement.lang = lang;
  document.title = t('document_title');
  updateAccentHelp();
  document.getElementById('fillInput')?.addEventListener('keydown', e=>{ if(e.key==='Enter') checkFill(); });
  document.getElementById('fillInput')?.addEventListener('input', e=>{ (fStates[fIdx]||(fStates[fIdx]={})).input=e.target.value; document.getElementById('fillInputMeasure').textContent=e.target.value||'_'.repeat(fDeck[fIdx].answer.length); });
  document.getElementById('situationInput')?.addEventListener('keydown', e=>{ if(e.key==='Enter') checkSituation(); });
  document.getElementById('situationInput')?.addEventListener('input', e=>{ (situationStates[situationIdx]||(situationStates[situationIdx]={})).input=e.target.value; });
});

function nextFill() { if(!fStates[fIdx]?.solved)return; cancelAutoAdvance(); fIdx++; fIdx>=fDeck.length ? showResults('fill',fCorrect,fDeck.length) : renderFill(); }
function previousFill(){ if(fIdx<=0)return; cancelAutoAdvance(); fIdx--; renderFill(); }

/* ── Change the Tense ────────────────────────────── */
let ctDeck=[], ctIdx=0, ctCorrect=0, ctAnswered=false;

function buildChangeItems() {
  const labels={pres:['Present','Настоящее'],past:['Past','Прошедшее'],fut:['Simple future','Простое будущее']};
  const items=[];
  practicePool.forEach(v=>[0,1,2,3,4,5].forEach(p=>{
    const forms={pres:v.conj_pres,past:v.conj_past,fut:v.conj_fut};
    const available=['pres','fut',...(v.past?['past']:[])];
    available.forEach(from=>available.filter(to=>to!==from&&(selectedPracticeTense==='mixed'||to===selectedPracticeTense)).forEach(to=>{
      const answer=forms[to]?.[p];
      if(!answer||!forms[from]?.[p])return;
      const distractors=[forms[from][p],...forms[to].filter((_,i)=>i!==p)].filter((x,i,a)=>x&&x!==answer&&a.indexOf(x)===i).slice(0,3);
      if(!distractors.length)return;
      items.push({person:practicePersonLabel(v,p),dir_en:`${labels[from][0]} → ${labels[to][0]}`,dir_ru:`${labels[from][1]} → ${labels[to][1]}`,form:forms[from][p],opts:[answer,...distractors].sort(()=>Math.random()-0.5),answer,v,tense:to});
    }));
  }));
  return items.sort(()=>Math.random()-0.5);
}
function initChange() { resetPracticeReview('ctScore'); ctDeck=buildChangeItems().slice(0,SESSION_SIZE); ctIdx=0; ctCorrect=0; renderChange(); }

function renderChange() {
  ctAnswered=false;
  const item=ctDeck[ctIdx];
  permanentPracticeHelp('ex-change',item);
  const dir = lang==='en'? item.dir_en : item.dir_ru;
  document.getElementById('ctPrompt').textContent = t('q_change');
  document.getElementById('ctDir').textContent    = dir;
  document.getElementById('ctForm').textContent   = `${item.person} ${item.form}`;
  document.getElementById('ctFeedback').className = 'feedback';
  document.getElementById('ctNext').classList.remove('show');
  renderPracticeProgress('ctScore',ctDeck.length);
  renderMC(item.opts, item.answer, 'ctOpts', (btn, chosen, correct) => {
    if (ctAnswered) return; ctAnswered=true;
    const ok = chosen===correct;
    if (ok&&!practiceReview.ctScore.review) ctCorrect++;
    recordPracticeReview('ctScore',ctIdx,ok); playAnswerSound(ok,true); recordAnswer(item.v,item.tense,ok);
    lockMC('ctOpts', correct, btn);
    if (!ok) btn.classList.add('wrong');
    const fb=document.getElementById('ctFeedback');
    fb.className='feedback '+(ok?'correct':'wrong');
    fb.textContent = practiceReviewFeedback('ctScore',ok,correct);
    if(!ok)addPracticeHelp(fb,item);
    document.getElementById('ctNext').classList.add('show');
    renderPracticeProgress('ctScore',ctDeck.length);
  });
}

function nextChange() {const next=nextPracticeItem('ctScore',ctIdx,ctDeck.length);if(next===null)showResults('change',ctCorrect,ctDeck.length);else{ctIdx=next;renderChange();}}

/* ── Picture situations & dialogues ─────────────── */
let situationDeck=[], situationIdx=0, situationCorrect=0, situationAnswered=false, situationStates=[];
let situationMode='drag', situationCategory='all', situationSelectedWord=null;
const SITUATION_LABELS={food:['Café & restaurant','Кафе и ресторан'],travel:['City & transport','Город и транспорт'],shopping:['Shopping','Покупки'],doctor:['At the doctor','У врача'],hotel:['Hotel','Отель'],lost:['Lost items','Потерянные вещи'],work:['Work & study','Работа и учёба'],social:['Meeting friends','Встречи с друзьями'],daily:['Daily routine','Распорядок дня'],visa:['Documents','Документы']};
const situationText=(en,ru)=>lang==='ru'?ru:en;
const escapeSituationValue=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const normalizeSituationLine=value=>String(value).replace(/^—\s*/,'').replace(/[.!;?]+$/,'').trim().toLocaleLowerCase('el');
function situationLineTranslation(item,lineIndex){
  const explicit=item.translations?.[lang]?.[lineIndex];
  if(explicit)return explicit;
  const complete=item.full?.[lineIndex]||'';
  const match=EXAM_PHRASES.find(phrase=>normalizeSituationLine(phrase.gr)===normalizeSituationLine(complete));
  return match?.[lang]||'';
}
const situationAnswers=item=>item.answers||[item.answer];
// Extra choices for the breakfast dialogue: other dialogues keep their existing choices.
const situationChoices=item=>{const answers=situationAnswers(item);const extras=item.full?.some(line=>line.includes('Έναν καφέ και ένα τοστ'))?['χυμό','ζάχαρη']:[];return [...answers,...extras.filter(word=>!answers.includes(word))]};
function initSituation(){
  cancelAutoAdvance();
  const categories=Object.keys(SITUATION_LABELS).filter(cat=>situationCategory==='all'||cat===situationCategory);
  const allowedIds=new Set(practicePool.map(v=>v.id));
  const topic=document.getElementById('practiceTopic')?.value||'all';
  const matching=SITUATIONS.filter(item=>{
    if(item.verbIds)return item.verbIds.some(id=>allowedIds.has(id));
    if(window.CardPractice?.active()||window.TeacherLessons?.current())return false;
    if(selectedLearningSet==='additional')return false;
    if(topic.startsWith('verb:')||topic==='mistakes')return false;
    if(topic!=='all')return item.cat===(A2_TOPIC_TO_SITUATION[topic]||topic);
    return true;
  });
  situationDeck=categories.flatMap(cat=>matching.filter(item=>item.cat===cat));
  situationIdx=0; situationCorrect=0; situationAnswered=false; situationStates=[]; situationSelectedWord=null;
  renderSituation();
}
function changeSituationTopic(category){situationCategory=category;initSituation();}
function setSituationMode(mode){
  if(!['type','drag'].includes(mode))return;
  situationMode=mode; situationSelectedWord=null; renderSituation(true);
}
function situationState(){
  const state=situationStates[situationIdx]||(situationStates[situationIdx]={});
  if(!state.slots)state.slots=situationAnswers(situationDeck[situationIdx]).map(()=>null);
  if(!state.inputs)state.inputs=situationAnswers(situationDeck[situationIdx]).map(()=>"");
  if(!state.bankOrder)state.bankOrder=situationChoices(situationDeck[situationIdx]).map((_,i)=>i).sort(()=>Math.random()-.5);
  return state;
}
function placeSituationWord(slot,word){
  const state=situationState(), answers=situationAnswers(situationDeck[situationIdx]), choices=situationChoices(situationDeck[situationIdx]);
  if(state.solved||!Number.isInteger(slot)||slot<0||slot>=answers.length||!Number.isInteger(word)||word<0||word>=choices.length)return;
  state.slots=state.slots.map(value=>value===word?null:value);
  state.slots[slot]=word;state.attempted=false;situationSelectedWord=null;
  renderSituation(true);
}
function selectSituationGap(slot){
  const state=situationState();if(state.solved)return;
  if(situationSelectedWord!==null){placeSituationWord(slot,situationSelectedWord);return;}
  state.slots[slot]=null;state.attempted=false;renderSituation(true);
}
function selectSituationWord(word){
  if(situationState().solved)return;
  situationSelectedWord=situationSelectedWord===word?null:word;renderSituation(true);
}
function renderSituation(preserveAudio=false){
  if(!preserveAudio)stopDialogue();
  let item=situationDeck[situationIdx];
  if(!item&&situationCategory!=='all'){situationCategory='all';initSituation();return;}
  if(!item)return;
  const state=situationState(),answers=situationAnswers(item),choices=situationChoices(item),drag=situationMode==='drag';
  situationAnswered=Boolean(state.solved);
  const topic=document.getElementById('situationTopic');
  topic.innerHTML='<option value="all">'+t('topic_all')+'</option>'+Object.entries(SITUATION_LABELS).map(([cat,label])=>`<option value="${cat}">${label[lang==='ru'?1:0]}</option>`).join('');
  topic.value=situationCategory;
  document.getElementById('situationTopicLabel').textContent=situationText('Situation','Ситуация');
  document.getElementById('situationModeLabel').textContent=situationText('Answer mode','Режим ответа');
  for(const mode of ['drag','type']){
    const button=document.getElementById(mode==='drag'?'situationDragMode':'situationTypeMode');
    button.textContent=mode==='drag'?situationText('Drag words','Перетащить слова'):situationText('Type words','Вписать слова');
    button.setAttribute('aria-pressed',String(mode===situationMode));button.classList.toggle('active',mode===situationMode);
  }
  document.querySelector('.situation-card').classList.toggle('is-solved',situationAnswered);
  document.querySelector('.situation-card').classList.toggle('is-context',item.kind==='context');
  const visual=document.querySelector('.situation-visual');if(visual)visual.hidden=item.kind==='context';
  document.getElementById('situationImage').src=item.image;
  document.getElementById('situationImage').alt=lang==='en'?item.en:item.ru;
  document.getElementById('situationPrompt').textContent=item.kind==='context'?situationText('Complete the sentence for this situation.','Дополните фразу для этой ситуации.'):t('situation_prompt');
  document.getElementById('situationContext').textContent=`${SITUATION_LABELS[item.cat][lang==='ru'?1:0]} · ${lang==='en'?item.en:item.ru}`;
  document.getElementById('situationInstructions').textContent=drag
    ?situationText('Drag words into the gaps, or select a word and then a gap. Select a filled gap to clear it.','Выберите слово и нажмите на пропуск.')
    :situationText('Type each missing word directly into its gap.','Введите каждое пропущенное слово прямо в соответствующий пропуск.');
  let gap=0;
  document.getElementById('situationDialogue').innerHTML=item.lines.map((line,lineIndex)=>'<p tabindex="0"><span class="situation-speaker">'+item.speakers[item.lineSpeakers[lineIndex]][lang]+'</span>'+line.replaceAll('___',()=>{
    const slot=gap++, value=state.solved?answers[slot]:(drag&&state.slots[slot]!==null?choices[state.slots[slot]]:'');
    if(!drag){
      const answerWidth=Math.max(9,answers[slot].length+3);
      return `<input class="situation-inline-input${state.solved?' correct':state.attempted?' wrong':''}" style="--answer-width:${answerWidth}ch" data-input-slot="${slot}" value="${escapeSituationValue(state.inputs[slot]||'')}" ${state.solved?'readonly':''} autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="${situationText('Gap','Пропуск')} ${slot+1}" placeholder="${slot+1} …">`;
    }
    return `<button type="button" class="situation-blank ${value?'filled':''}" data-slot="${slot}" ${state.solved?'disabled':''} aria-label="${situationText('Gap','Пропуск')} ${slot+1}">${value||String(slot+1)+' …'}</button>`;
  })+(()=>{const translation=situationLineTranslation(item,lineIndex);return translation?`<span class="situation-line-translation">${escapeSituationValue(translation)}</span>`:'';})()+'</p>').join('');
  if(state.solved){
    const rows=document.getElementById('situationDialogue').querySelectorAll(':scope > p');
    rows.forEach((row,lineIndex)=>{const full=item.full?.[lineIndex];if(!full)return;const button=document.createElement('button');button.type='button';button.className='situation-line-audio';button.textContent=lang==='ru'?'🔊 Послушать':'🔊 Listen';button.setAttribute('aria-label',lang==='ru'?'Послушать реплику':'Listen to this line');button.onclick=event=>speakGreek(full.replace(/^—\s*/,''),event);row.append(button)});
  }
  if(item.lines.some(line=>line.includes('Τι ώρα ξυπνάς τις καθημερινές;'))){
    const box=document.createElement('div');box.className='situation-extra-lines';
    const lines=[['— Τι ώρα αρχίζεις τη δουλειά;','Во сколько ты начинаешь работу?','What time do you start work?'],['— Αρχίζω στις εννιά.','Я начинаю в девять.','I start at nine.'],['— Τι κάνεις μετά τη δουλειά;','Что ты делаешь после работы?','What do you do after work?'],['— Γυρίζω σπίτι και ξεκουράζομαι.','Я возвращаюсь домой и отдыхаю.','I go home and rest.']];
    const heading=document.createElement('strong');heading.textContent=lang==='ru'?'Ещё фразы по теме':'More phrases on this topic';box.append(heading);
    lines.forEach(([greek,ru,en])=>{const p=document.createElement('p');const phrase=document.createElement('span');phrase.textContent=greek+' ';const button=document.createElement('button');button.type='button';button.className='audio-btn';button.textContent='🔊';button.setAttribute('aria-label',lang==='ru'?'Прослушать фразу':'Listen to the phrase');button.onclick=event=>speakGreek(greek.replace(/^—\s*/,''),event);const translation=document.createElement('span');translation.className='situation-line-translation';translation.textContent=lang==='ru'?ru:en;p.append(phrase,button,translation);box.append(p)});document.getElementById('situationDialogue').append(box);
  }
  document.getElementById('situationDialogue').querySelectorAll('[data-slot]').forEach(button=>{
    button.onclick=()=>selectSituationGap(Number(button.dataset.slot));
    button.ondragover=event=>{if(drag&&!state.solved)event.preventDefault();};
    button.ondrop=event=>{event.preventDefault();const value=event.dataTransfer.getData('text/plain');if(/^\d+$/.test(value))placeSituationWord(Number(button.dataset.slot),Number(value));};
  });
  document.getElementById('situationDialogue').querySelectorAll('[data-input-slot]').forEach(input=>{
    input.oninput=()=>{state.inputs[Number(input.dataset.inputSlot)]=input.value;state.attempted=false;};
    input.onkeydown=event=>{if(event.key==='Enter'){event.preventDefault();checkSituation();}};
  });
  const bank=document.getElementById('situationWordBank');bank.hidden=!drag;
  bank.setAttribute('aria-label',situationText('Words for the gaps','Слова для пропусков'));
  bank.innerHTML=drag?state.bankOrder.map(index=>`<button type="button" class="tool-btn situation-word ${situationSelectedWord===index?'active':''}" data-word="${index}" draggable="${!state.solved}" aria-pressed="${situationSelectedWord===index}" ${state.solved||state.slots.includes(index)?'disabled':''}>${escapeSituationValue(choices[index])}</button>`).join(''):'';
  bank.querySelectorAll('[data-word]').forEach(button=>{
    button.onclick=()=>selectSituationWord(Number(button.dataset.word));
    button.ondragstart=event=>{event.dataTransfer.setData('text/plain',button.dataset.word);event.dataTransfer.effectAllowed='move';};
  });
  const audio=document.getElementById('situationAudio');
  const voiceStatus=document.getElementById('situationVoiceStatus');
  const recording=SITUATION_RECORDINGS[item.id];
  const recordingReady=recording&&recording.fingerprint===situationAudioFingerprint(item);
  const audioSource=recordingReady?`${recording.src}?v=${recording.fingerprint}`:'';
  if(audio.dataset.source!==audioSource){audio.pause();audio.dataset.source=audioSource;if(audioSource)audio.src=audioSource;else audio.removeAttribute('src');audio.load();}
  audio.hidden=!recordingReady;
  dialogueAudio=recordingReady?audio:null;
  if(!preserveAudio)voiceStatus.textContent=recordingReady?'':situationText('The recording needs updating for this dialogue.','Запись этого диалога нужно обновить.');
  if(item.id==='preview-introduction'){voiceStatus.textContent='';const listen=document.createElement('button');listen.type='button';listen.className='tool-btn';listen.textContent=situationText('🔊 Listen to the dialogue','🔊 Послушать диалог');listen.onclick=event=>speakGreek(item.full.join(' ').replaceAll('—',''),event);voiceStatus.append(listen)}
  const topicControl=topic.closest('label');if(topicControl)topicControl.hidden=item.id==='preview-introduction';
  audio.onerror=()=>{voiceStatus.textContent=situationText('Could not load the dialogue. Please try again.','Не удалось загрузить диалог. Попробуйте ещё раз.');};
  document.getElementById('situationAccentTip').textContent=accentHelpText();
  document.getElementById('situationAccentTip').hidden=drag;
  document.getElementById('situationAccentSlot').hidden=drag;
  const input=document.getElementById('situationInput');input.value=state.inputs.join(' ');
  const feedback=document.getElementById('situationFeedback');feedback.dataset.result=state.result||'';
  feedback.className='feedback'+(state.solved?' correct':state.attempted?' wrong':'');
  feedback.textContent=state.solved?`${t('correct')} ${item.answer}`:state.attempted?`${t(state.result==='almost'?'retry_accent':'retry')} ${t('ans_correct')} ${item.answer}`:'';
  document.getElementById('situationCheck').textContent=t(state.attempted&&!state.solved?'try_again':'check');
  document.getElementById('situationCheck').disabled=Boolean(state.solved);
  document.getElementById('situationPrev').disabled=situationIdx===0;
  document.getElementById('situationPrev').textContent=situationText('← Previous dialogue','← Предыдущий диалог');
  const categoryItems=situationDeck.filter(other=>other.cat===item.cat), number=categoryItems.indexOf(item)+1;
  document.getElementById('situationNext').textContent=number===categoryItems.length&&situationIdx<situationDeck.length-1?situationText('Next situation →','Следующая ситуация →'):t('next');
  document.getElementById('situationNext').classList.toggle('show',Boolean(state.solved));
  const score=document.getElementById('situationScore');
  score.innerHTML=trainingProgressHTML(categoryItems.filter(other=>situationStates[situationDeck.indexOf(other)]?.solved).length,categoryItems.length);
  const phraseBack=document.querySelector('#ex-situation .phrase-return');
  if(phraseBack&&!phraseBack.hidden)phraseBack.after(score);else document.getElementById('ex-situation').prepend(score);
}
function checkSituation(granted=false){
  if(situationAnswered)return;
  const item=situationDeck[situationIdx],state=situationState(),answers=situationAnswers(item),choices=situationChoices(item);
  const given=situationMode==='drag'?state.slots.map(index=>index===null?'':choices[index]).join(' '):state.inputs.join(' ');
  if(situationMode==='drag'?state.slots.some(index=>index===null):state.inputs.some(value=>!value.trim()))return;
  if(!granted&&window.Subscriptions?.use){const task=Subscriptions.task(item);return Subscriptions.use('situation',task,()=>{if(situationDeck[situationIdx]===item)checkSituation(true);});}
  const result=checkStr(given,item.answer),ok=result==='correct';
  recordAnswer(item.verbIds?ALL_VERBS.find(v=>v.id===item.verbIds[0]):null,'situation',ok);if(ok)situationCorrect++;
  state.attempted=true;state.result=result;state.solved=ok;
  renderSituation();
  if(ok)document.getElementById('situationNext').focus();else if(situationMode==='type'){const first=document.querySelector('.situation-inline-input');if(first){first.focus();first.select();}}
}
function nextSituation(){
  if(!situationStates[situationIdx]?.solved)return;cancelAutoAdvance();situationIdx++;situationSelectedWord=null;
  situationIdx>=situationDeck.length?showResults('situation',situationCorrect,situationDeck.length):renderSituation();
}
function previousSituation(){if(situationIdx<=0)return;cancelAutoAdvance();situationIdx--;situationSelectedWord=null;renderSituation();}

/* ── Image Matching ──────────────────────────────── */
let imgSel=null, imgPaired=0;

function initImage() {
  imgSel=null; imgPaired=0;
  const lCol=document.getElementById('imgLeft');
  const rCol=document.getElementById('imgRight');
  const shuffledL=[...IMAGE_EXERCISES].sort(()=>Math.random()-0.5);
  const shuffledR=[...IMAGE_EXERCISES].sort(()=>Math.random()-0.5);
  lCol.innerHTML=''; rCol.innerHTML='';
  document.getElementById('imgInfo').textContent=t('q_image');
  document.getElementById('imgRestart').classList.remove('show');
  shuffledL.forEach(img=>{
    const el=document.createElement('button'); el.type='button'; el.className='img-card'; el.dataset.key=img.answer; el.dataset.side='left';
    el.innerHTML=`<div class="img-emoji">${img.emoji}</div><div class="img-label">${lang==='en'?img.label_en:img.label_ru}</div>`;
    el.onclick=()=>handleImg(el); lCol.appendChild(el);
  });
  shuffledR.forEach(img=>{
    const el=document.createElement('button'); el.type='button'; el.className='match-item ru'; el.dataset.key=img.answer; el.dataset.side='right';
    el.textContent=img.sentence; el.onclick=()=>handleImg(el); rCol.appendChild(el);
  });
}

function handleImg(el) {
  if (el.classList.contains('matched')) return;
  if (!imgSel) {
    if (el.dataset.side==='right') return;
    el.classList.add('selected'); imgSel=el; return;
  }
  if (el.dataset.side==='left') { imgSel.classList.remove('selected'); el.classList.add('selected'); imgSel=el; return; }
  if(!arguments[1]&&window.Subscriptions?.use){const selected=imgSel;return Subscriptions.use('match',Subscriptions.task(selected),()=>{if(el.isConnected&&imgSel===selected)handleImg(el,true);});}
  if (el.dataset.key===imgSel.dataset.key) {
    [el,imgSel].forEach(e=>{ e.classList.remove('selected'); e.classList.add('matched'); });
    imgPaired++;
    if (imgPaired===IMAGE_EXERCISES.length) { document.getElementById('imgInfo').textContent=t('match_all'); document.getElementById('imgRestart').classList.add('show'); }
  } else {
    [el,imgSel].forEach(e=>e.classList.add('wrong-flash'));
    const old=imgSel;
    setTimeout(()=>{ [el,old].forEach(e=>e.classList.remove('wrong-flash','selected')); },500);
  }
  imgSel=null;
}

/* ── A2 exam phrasebook ──────────────────────────── */
const PHRASE_CATEGORY_MAP = {
  daily:['daily'], food:['food'], home:['personal'], work:['work'], travel:['directions'], shopping:['shopping'],
  health:['health','doctor'], social:['greetings','plans','opinion'], picnic:['picnic'], doctor:['doctor'], hotel:['hotel'],
  holiday:['holiday','plans'], visa:['visa'], lost:['lost']
};
let phraseCategory = 'daily';

const PHRASE_CATEGORY_EMOJI={daily:'⏰',food:'🍽️',personal:'🏠',greetings:'👋',directions:'🚌',shopping:'🛍️',health:'💊',doctor:'🩺',plans:'📅',opinion:'💬',work:'💼',picnic:'🧺',hotel:'🧳',holiday:'🏖️',visa:'📄',lost:'🎒'};
function phraseEmoji(item){
  const s=item.gr.toLowerCase();
  const rules=[
    [/λεωφορεί|στάση|κέντρο|ευθεία|στρίψ/, '🚌'],[/καφέ|πρωινό/, '☕'],[/νερό|χυμό/, '🥤'],[/φαγη|παραγγ|λογαριασμό|κρεμμύδι/, '🍽️'],
    [/κάρτα|πληρώσ/, '💳'],[/μήλα|σούπερ|ψων/, '🛒'],[/γιατρ|πυρετό|πονά|λαιμός/, '🩺'],[/φαρμακ/, '💊'],[/ξενοδοχ|δωμάτιο|κράτηση|πετσέτες/, '🧳'],
    [/διαβατ|έγγραφα|δικαιολογητικά|αίτησ|άδεια παραμονής/, '📄'],[/έχασα|τσάντα/, '🎒'],[/έκλεψαν|πορτοφόλι/, '👛'],[/δουλει|εργασία|συναδέλφ/, '💼'],
    [/μήνυμα|τηλεφων/, '📱'],[/θάλασσα|παραλία|κολυμπ/, '🏖️'],[/πικνίκ/, '🧺'],[/σπίτι/, '🏠'],[/ώρα|επτά|οκτώ/, '🕗'],[/διαβάζ|ελληνικά|εξέταση|άσκηση/, '📚']
  ];
  return rules.find(([re])=>re.test(s))?.[1]||PHRASE_CATEGORY_EMOJI[item.cat]||'💬';
}

const PHRASE_VISUALS={
  daily:['daily','center','⏰'],food:['food','center','🍽️'],home:['home','center','🏠'],work:['work','center','💼'],travel:['travel','center','🚌'],shopping:['shopping','center','🛍️'],health:['health','center','💊'],social:['social','center','💬'],picnic:['picnic','center','🧺'],doctor:['doctor','center','🩺'],hotel:['hotel','center','🧳'],holiday:['holiday','center','🏖️'],visa:['visa','center','📄'],lost:['lost','center','🎒']
};
function renderPhraseScene(){
  const scene=document.getElementById('phraseScene'); if(!scene)return;
  const [asset,position,emoji]=PHRASE_VISUALS[phraseCategory]||PHRASE_VISUALS.daily;
  const image=document.getElementById('phraseSceneImage');
  image.src=`assets/phrases/topics/${asset}.png`;
  image.alt=topicLabel(phraseCategory);
  document.getElementById('phraseSceneEmoji').textContent=emoji;
}

function renderPhraseSelect() {
  const sel=document.getElementById('phraseSelect');
  sel.innerHTML='';
  TOPICS.forEach(topic=>{
    const o=document.createElement('option');
    o.value=topic.id; o.textContent=topic[lang]; sel.appendChild(o);
  });
  sel.value=phraseCategory;
}

function renderPhrases() {
  phraseCategory = document.getElementById('phraseSelect').value || phraseCategory;
  renderPhraseScene();
  document.getElementById('phrasesTitle').textContent=t('phrases_title');
  const tbody=document.getElementById('phrasesTbody');
  tbody.innerHTML='';
  const sourceCats=PHRASE_CATEGORY_MAP[phraseCategory]||[phraseCategory];
  EXAM_PHRASES.filter(item=>sourceCats.includes(item.cat)&&(!item.verbId||learningVerbs().some(v=>v.id===item.verbId))).filter((item,index,items)=>items.findIndex(other=>other.gr===item.gr)===index).forEach(item=>{
    const tr=document.createElement('tr');
    const reveal=()=>{
      tr.replaceChildren();
      const greek=document.createElement('td');greek.className='td-phrase-greek';
      const audio=document.createElement('button');audio.className='audio-btn';audio.textContent='🔊';audio.ariaLabel=t('fc_audio');audio.onclick=event=>speakGreek(item.gr,event);
      const text=document.createElement('span');text.textContent=item.gr;greek.append(audio,text);
      const meaning=document.createElement('td');meaning.textContent=lang==='en'?item.en:item.ru;
      const context=document.createElement('td');context.textContent=topicLabel(phraseCategory);tr.append(greek,meaning,context);
    };
    if(!window.Subscriptions?.use||Subscriptions.plan()!=='free'||Subscriptions.openPhrases?.has(item.gr))reveal();
    else {
      const cell=document.createElement('td');cell.colSpan=3;
      const button=document.createElement('button');button.className='tool-btn';button.textContent=lang==='ru'?'Открыть фразу':'Open phrase';
      const hint=document.createElement('span');hint.textContent=' · '+(lang==='en'?item.en:item.ru);
      button.onclick=()=>Subscriptions.use('phrases',Subscriptions.task(item),()=>{(Subscriptions.openPhrases||=new Set()).add(item.gr);if(tr.isConnected)reveal();});
      cell.append(button,hint);tr.append(cell);
    }
    tbody.appendChild(tr);
  });
}

function fillSelect(select, options, current) {
  if(!select)return;
  select.innerHTML='';
  options.forEach(([value,label])=>{const o=document.createElement('option');o.value=value;o.textContent=label;select.appendChild(o)});
  if(options.some(([value])=>value===current))select.value=current;
}

function updatePracticeSetup(type=document.getElementById('practiceType').value) {
  const isSituation=type==='situation'||type==='forms';
  document.getElementById('practiceTenseField').hidden=isSituation;
  document.getElementById('practiceTense').disabled=isSituation;
  document.getElementById('practiceSetup').classList.toggle('without-tense',isSituation);
}

function setupControls() {
  if(typeof renderB1VerbList==='function')renderB1VerbList();
  const intro=document.getElementById('practiceDashboardIntro');
  if(intro)intro.textContent=lang==='ru'?'Выбери упражнение и начни заниматься.':'Choose an exercise and start practising.';
  const back=document.getElementById('practiceBack');
  if(back)back.textContent=lang==='ru'?'← Все упражнения':'← All exercises';
  renderLearningSetControl();
  const translation=document.getElementById('verbTranslation');
  const translations=[...new Set(dictionaryVerbs().map(verbTrans))].sort((a,b)=>a.localeCompare(b,lang));
  fillSelect(translation,[['all',lang==='ru'?'Перевод: А–Я':'Translation: A–Z'],...translations.map(value=>[value,value])],translation?.value||'all');
  translation?.setAttribute('aria-label',lang==='ru'?'Выбрать перевод по алфавиту':'Choose translation alphabetically');
  const group=document.getElementById('verbGroup');
  const count=key=>key==='special-past'?dictionaryVerbs().filter(v=>!v.aoristSupported).length:key==='irregular'?dictionaryVerbs().filter(v=>v.irregular).length:dictionaryVerbs().filter(v=>v.group===key).length;
  fillSelect(group,[['all',`${t('filter_all')} (${dictionaryVerbs().length})`],['a',`${t('group_a')} (${count('a')})`],['b1',`${t('group_b1')} (${count('b1')})`],['b2',`${t('group_b2')} (${count('b2')})`],['omai',`${t('group_omai')} (${count('omai')})`],['irregular',`${t('group_irregular')} (${count('irregular')})`],['special-past',`${t('group_special_past')} (${count('special-past')})`]],group?.value||'all');
  const topicOptions=[['all',t('topic_all')],...TOPICS.map(topic=>[topic.id,topic[lang]])];
  const targetVerb=ALL_VERBS.find(v=>v.id===new URLSearchParams(location.search).get('verb'));
  if(targetVerb)topicOptions.push(['verb:'+targetVerb.id, targetVerb.greek+' · '+verbTrans(targetVerb)]);
  const flash=document.getElementById('flashTopic');
  const flashTopics=[topicOptions[0],...TOPICS.map(topic=>({topic,count:dictionaryVerbs().filter(v=>v.topics.includes(topic.id)).length})).filter(item=>item.count>0).map(({topic,count})=>[topic.id,`${topic[lang]} (${count})`])];
  if(targetVerb&&dictionaryVerbs().some(v=>v.id===targetVerb.id))flashTopics.push(['verb:'+targetVerb.id,targetVerb.greek+' · '+verbTrans(targetVerb)]);
  fillSelect(flash,flashTopics,flash?.value||'all');
  const groupOptions=[['all',t('filter_all')],['a',t('group_a')],['b1',t('group_b1')],['b2',t('group_b2')],['omai',t('group_omai')],['irregular',t('group_irregular')],['special-past',t('group_special_past')]];
  const flashGroup=document.getElementById('flashGroup'); fillSelect(flashGroup,groupOptions,flashGroup?.value||'all');
  const pTopic=document.getElementById('practiceTopic'); fillSelect(pTopic,[...topicOptions,['mistakes',t('my_mistakes')]],pTopic?.value||'all');
  const pTense=document.getElementById('practiceTense'); fillSelect(pTense,[['mixed',t('mixed')],['pres',t('pres_t')],['past',t('past_t')],['fut',t('fut_t')]],pTense?.value||'mixed');
  const pType=document.getElementById('practiceType'); fillSelect(pType,[['quiz',t('sub_quiz')],['match',t('sub_match')],['tense',t('sub_tense')],['change',t('sub_change')],['conj',t('sub_conj')],['forms',t('sub_forms')],['situation',t('sub_situation')]],pType?.value||'quiz');
  updatePracticeSetup();
  updateFCControls();
  renderTable();
}

function startConfiguredPractice() {
  const topic=document.getElementById('practiceTopic').value;
  const requested=document.getElementById('practiceType').value;
  const candidateTense=['situation','forms'].includes(requested)?'mixed':document.getElementById('practiceTense').value;
  const candidatePool=learningVerbs().filter(v=>v.conj_pres).filter(v=>{
    if(topic.startsWith('verb:'))return v.id===topic.slice(5);
    if(topic==='all')return true;
    if(topic==='mistakes')return (progress.mistakes[v.id]||0)>0;
    return v.topics.includes(topic);
  }).filter(v=>candidateTense!=='past'||Boolean(v.past));
  const message=document.getElementById('practiceMessage');
  if(requested!=='situation' && candidatePool.length<(requested==='forms'?1:2)) { message.textContent=t('empty_practice'); message.className='setup-message show'; return; }
  practicePool=candidatePool; selectedPracticeTense=candidateTense;
  message.className='setup-message';
  let type=requested;
  if(type==='person')type='conj';
  if(type==='mixed'){const modes=['quiz','match','tense','conj','change','situation'];type=modes[Math.floor(Math.random()*modes.length)];}
  document.getElementById('sec-practice').classList.add('practice-exercise-open');
  switchExercise(type);
  document.getElementById('ex-'+type).scrollIntoView({behavior:'smooth',block:'start'});
}

/* ── Init ─────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', async ()=>{
  // Translate the shell before network requests, including when storage is unavailable.
  document.querySelectorAll('[data-i18n]').forEach(el=>{ el.textContent=t(el.dataset.i18n).replace('{count}',ALL_VERBS.length); });
  document.getElementById('langBtn').textContent=t('lang_toggle');
  document.querySelector('.wrap').inert = true;
  document.querySelector('nav').inert = true;
  try { await initAccount(); } catch { learningNotice('storage'); renderAuth(); routeAccount(); }
  if(window.Subscriptions?.refresh)await Subscriptions.refresh();
  document.querySelector('.wrap').inert = false;
  document.querySelector('nav').inert = false;
  if(!isExamPage()){
    renderFC();switchExercise(new URLSearchParams(location.search).get('section')==='practice'?(new URLSearchParams(location.search).get('exercise')||'quiz'):'quiz');renderPhraseSelect();renderPhrases();setupControls();renderFC();
    const listParams = new URLSearchParams(location.search);
    const requestedVerb=ALL_VERBS.find(v=>v.id===listParams.get('verb'));
    if(requestedVerb&&selectedLearningSet!=='all'&&requestedVerb.learningSet!==selectedLearningSet){
      selectedLearningSet=requestedVerb.learningSet;appStorage.setItem('greekLearningSet',selectedLearningSet);
      practicePool=learningVerbs().filter(v=>v.conj_pres);setupControls();applyFlashFilter();
    }
    if (listParams.has('search') && !accountRoute()) {
      for (const [id, key] of [['verbSearch','search'],['verbGroup','group'],['verbTranslation','translation']]) {
        if (listParams.has(key)) document.getElementById(id).value = listParams.get(key);
      }
      renderTable();
      const savedScroll = Number(listParams.get('listScroll'));
      requestAnimationFrame(() => window.scrollTo({top: Number.isFinite(savedScroll) ? savedScroll : 0, behavior:'instant'}));
    }
    const section=new URLSearchParams(location.search).get('section');
    if(['verbs','flashcards','practice','phrases'].includes(section) && !accountRoute())switchSection(section, {restore:true});
  }
  if(!('speechSynthesis' in window)) document.querySelectorAll('.audio-btn').forEach(button=>button.hidden=true);
  updateAccessibleNames();
  showStorageNotice();
  document.getElementById('langBtn').textContent=t('lang_toggle');
  // apply initial i18n
  document.querySelectorAll('[data-i18n]').forEach(el=>{ el.textContent=t(el.dataset.i18n).replace('{count}',ALL_VERBS.length); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{ el.placeholder=t(el.dataset.i18nPh); });
  if(isExamPage())initExamPage();
  if(!isExamPage()&&new URLSearchParams(location.search).get('exercise')==='situation')openPracticeExercise('situation');
  if(!isExamPage()&&!accountRoute()&&new URLSearchParams(location.search).get('exercise')==='forms') {
    const params=new URLSearchParams(location.search);
    const target=ALL_VERBS.find(v=>v.id===params.get('verb'));
    document.getElementById('practiceTopic').value=target?'verb:'+target.id:'all';
    document.getElementById('practiceType').value='forms';
    startConfiguredPractice();
  }
  if(!isExamPage()&&!accountRoute()&&new URLSearchParams(location.search).get('section')==='practice'&&new URLSearchParams(location.search).get('review')==='mistakes') {
    selectedLearningSet='all';practicePool=learningVerbs().filter(v=>v.conj_pres);setupControls();
    document.getElementById('practiceTopic').value='mistakes';
    document.getElementById('practiceType').value='forms';
    startConfiguredPractice();
  }
  const directOlympus = !isExamPage() && new URLSearchParams(location.search).get('view') === 'olympus';
  if(directOlympus && !accountRoute()){
    showOlympus();
  } else if(!isExamPage() && !accountRoute() && window.StudyLevel?.current() !== 'b1'){
    setTimeout(()=>startOnboarding(new URLSearchParams(location.search).get('onboarding')==='1'),0);
  }
});

// Flush account-scoped learning data before moving between the two trainers.
async function navigateLearningPage(path){
  if(isExamPage()&&typeof flushExamDrafts==='function')flushExamDrafts();
  try{await LearningStore.flush();}catch{learningNotice('storage');return;}
  location.href=path;
}

let refreshingLearning=false;
async function refreshSharedLearning(){
  if(!accountReady||authBusy||refreshingLearning)return;
  refreshingLearning=true;
  try{
    if(isExamPage()&&typeof flushExamDrafts==='function')flushExamDrafts();
    await LearningStore.flush();
    applyLearning(await LearningStore.load(currentUser));
    if(isExamPage())renderExam();
  }catch{learningNotice('storage');}finally{refreshingLearning=false;}
}
window.addEventListener?.('pageshow',event=>{if(event.persisted)refreshSharedLearning();});
window.addEventListener?.('focus',refreshSharedLearning);

/* Home page and provisional Ελληνικά Α΄ lesson selections, layered on live release. */
(() => {
  const params=new URLSearchParams(location.search);
  const home=()=>!document.body.dataset.page && !accountRoute() && (!params.get('section')||params.get('section')==='home');
  let selectingHomeLevel=false;
  const originalSwitchSection=switchSection;
  switchSection=function(id,options){if(selectingHomeLevel&&document.body.classList.contains('home-landing'))return;return originalSwitchSection(id,options)};
  document.addEventListener('click',event=>{if(event.target.closest('nav .level-options button')&&document.body.classList.contains('home-landing')){selectingHomeLevel=true;queueMicrotask(()=>{selectingHomeLevel=false})}},true);
  const originalOnboarding=startOnboarding;
  startOnboarding=function(replay=false){if(home()&&!replay&&params.get('onboarding')!=='1')return;return originalOnboarding(replay)};
  const ru=()=>document.documentElement.lang!=='en';
  const pick=(a,b)=>ru()?a:b;
  const level=()=>{const current=window.StudyLevel?.current();if(current==='a2'||current==='b1')return current;return params.get('level')==='b1'?'b1':'a2'};
  const route=(section,lesson,from)=>{const p=new URLSearchParams({section,level:level()});if(lesson){const unit=(window.TEXTBOOK_LESSONS||[]).find(l=>l.id===lesson);if(unit){p.set('verbLevel',unit.level.toLowerCase());p.set('verbSubset','all');p.set('verbLesson',unit.id.replace('-',':'));}else p.set('lesson',lesson);}if(from)p.set('from',from);return 'index.html?'+p};
  const lessonLabels=(window.TEXTBOOK_LESSONS||[]).filter(l=>l.level==='A2').map(l=>l.name);
  function card(label,detail,icon,href){const a=document.createElement('a');a.className='home-new-card';a.href=href;const img=document.createElement('span');img.className='home-new-icon';img.setAttribute('aria-hidden','true');img.textContent=icon;const text=document.createElement('span');text.className='home-new-card-copy';const strong=document.createElement('strong');strong.textContent=label;const small=document.createElement('small');small.textContent=detail;text.append(strong,small);const arrow=document.createElement('span');arrow.className='home-new-arrow';arrow.textContent='→';arrow.setAttribute('aria-hidden','true');a.append(img,text,arrow);return a}
  function openView(view){const url=new URL(location.href);url.searchParams.set('section','home');url.searchParams.set('level',level());if(view)url.searchParams.set('view',view);else url.searchParams.delete('view');history.pushState(null,'',url);params.set('section','home');if(view)params.set('view',view);else params.delete('view');renderHome();window.scrollTo(0,0)}
  function navCard(label,detail,icon,fn){const a=card(label,detail,icon,'#');a.addEventListener('click',e=>{e.preventDefault();fn()});return a}
  function renderHome(){const el=document.getElementById('homeLanding');if(!el||!home())return;document.body.classList.add('home-landing');el.hidden=false;const isB1=level()==='b1', view=params.get('view')||'', lesson=params.get('lessonHome')||'', titles={verbs:pick('Глаголы','Verbs'),lessons:pick('Лексика по урокам учебника','Textbook vocabulary by lesson'),unit:pick('Урок','Lesson')+' '+lesson};
    if(view){el.innerHTML='';const back=document.createElement('button');back.className='home-new-back';back.type='button';back.textContent=pick('← На главную','← Home');back.onclick=()=>{params.delete('lessonHome');openView('')};el.append(back);const heading=document.createElement('h1');heading.textContent=titles[view]||titles.lessons;el.append(heading);const intro=document.createElement('p');intro.className='home-new-intro';intro.textContent=view==='verbs'?pick('Выбери, как заниматься','Choose how to practise'):pick('Предварительные подборки глаголов по урокам.','For now, these are preliminary verb lists by lesson.');el.append(intro);const grid=document.createElement('div');grid.className='home-new-grid home-new-subgrid';el.append(grid);
      if(view==='verbs'){grid.append(card(pick('Список глаголов','Verb list'),pick('Поиск, перевод и формы','Search, meaning and forms'),'📖',route('verbs',null,'verbs')),card(pick('Карточки','Flashcards'),pick('Учи и переворачивай','Learn and flip'),'🃏',route('flashcards',null,'verbs')),card(pick('Практика','Practice'),isB1?pick('B1 · скоро','B1 · coming soon'):pick('Тренируй глаголы','Practise verbs'),'🎯',route('practice',null,'verbs')))}
      else if(view==='unit'&&/^([1-9]|1\d|20)$/.test(lesson)&&!isB1){const prev=pick('Глаголы урока · предварительно','Lesson verbs · preliminary');grid.append(card(pick('Все глаголы урока','Lesson verbs'),prev,'📖',route('verbs',lesson)),card(pick('Карточки','Flashcards'),prev,'🃏',route('flashcards',lesson)),card(pick('Игры','Games'),prev,'🎯',route('practice',lesson)))}
      else {intro.textContent=pick('Выбери урок учебника','Choose a textbook lesson');for(const unit of (window.TEXTBOOK_LESSONS||[]).filter(l=>l.level.toLowerCase()===level())){grid.append(navCard(pick('Урок ','Lesson ')+unit.number+' — '+unit.name+' · '+unit.book,unit.title,'📚',()=>location.assign(route('verbs',unit.id,'lessons'))))}}return;}
    params.delete('lessonHome');el.innerHTML='';const hero=document.createElement('div');hero.className='home-new-hero';const copy=document.createElement('div');copy.innerHTML='<p class="home-new-brand">GREEK MASTER</p><h1></h1><p class="home-new-description"></p><p class="home-new-slogan"></p>';copy.querySelector('h1').textContent=pick('Греческий для жизни и экзамена','Greek for life and exams');copy.querySelector('.home-new-description').textContent=pick('Всё для подготовки к экзамену по греческому — в одном тренажёре','Everything for your Greek exam in one trainer.');copy.querySelector('.home-new-slogan').textContent=pick('Подготовься к экзамену по греческому быстрее с GreekMaster.','Prepare for your Greek exam faster with GreekMaster.');const img=document.createElement('img');img.src='assets/landing/cyprus-campus-levels.png';img.alt=pick('Ученики с результатами A2 и B1 на фоне университета','Learners with A2 and B1 results outside the university');hero.append(copy,img);el.append(hero);const levels=document.createElement('div');levels.className='home-new-levels';const levelCaption=document.createElement('span');levelCaption.textContent=pick('Ваш уровень','Your level');levels.append(levelCaption);for(const v of ['a2','b1']){const a=document.createElement('a');a.href='?section=home&level='+v;a.textContent=v.toUpperCase();a.setAttribute('aria-current',String(v===level()));levels.append(a)}el.append(levels);const grid=document.createElement('div');grid.className='home-new-grid';el.append(grid);
    grid.append(navCard(pick('Глаголы','Verbs'),isB1?pick('B1 · скоро','B1 · coming soon'):pick('Карточки · учи · играй · переворачивай','Cards · learn · play · flip'),'📖',()=>openView('verbs')),navCard(pick('Лексика по урокам учебника','Textbook vocabulary by lesson'),pick('Выбирай урок · тренируй лексику · быстрее запоминай','Choose a lesson · practise vocabulary · remember faster'),'📚',()=>openView('lessons')),card(pick('Фразы для жизни','Everyday phrases'),isB1?pick('B1 · скоро','B1 · coming soon'):pick('Кафе · врач · документы','Café · doctor · documents'),'💬',route('phrases')),card(pick('Практика','Practice'),isB1?pick('B1 · скоро','B1 · coming soon'):pick('Готовься к экзамену в короткие сроки','Prepare for the exam in a short time'),'🧩',route('practice')),...['a2','b1'].map(examLevel=>card(pick('Готовиться к ','Prepare for ')+examLevel.toUpperCase(),pick('Экзамен по греческому','Greek exam'),'🎯','exam.html?module=past&examLevel='+examLevel)),card(pick('Грамматика','Grammar'),isB1?pick('B1 · скоро','B1 · coming soon'):pick('Повторяй только то, что нужно тебе','Review just what you need'),'✍️',isB1?route('exam'):'exam.html?module=grammar&level=a2'));
  }
  document.addEventListener('DOMContentLoaded',()=>{if(home()){renderHome();document.querySelector('.level-menu')?.addEventListener('click',e=>{if(e.target.closest('.level-options button'))queueMicrotask(()=>{params.set('level',level());renderHome()})});document.querySelectorAll('.nav-link').forEach(x=>x.classList.remove('active'));const logo=document.querySelector('nav .nav-logo');if(logo){logo.style.cursor='pointer';logo.setAttribute('role','link');logo.setAttribute('tabindex','0');logo.addEventListener('click',()=>location.assign('index.html?section=home&level='+level()));logo.addEventListener('keydown',e=>{if(e.key==='Enter')logo.click()})}document.addEventListener('click',e=>{if(e.target.closest('nav .nav-links .nav-link')){document.body.classList.remove('home-landing');document.getElementById('homeLanding').hidden=true}},true)}
    {for(const id of ['sec-verbs','sec-flashcards','sec-practice']){const section=document.getElementById(id);if(!section)continue;const label=document.createElement('label');label.className='home-lesson-filter';label.dataset.lessonFilter='true';label.textContent=pick('Уроки A2','A2 lessons');const select=document.createElement('select');select.className='phrase-select';const all=document.createElement('option');all.value='';all.textContent=pick('Все уроки','All lessons');select.append(all);for(let n=1;n<=20;n++){const opt=document.createElement('option');opt.value=String(n);opt.textContent=pick('Урок ','Lesson ')+n+' · '+(ru()?lessonLabels[n-1]:'Ελληνικά Α΄');select.append(opt)}select.value=params.get('lesson')||'';select.onchange=()=>{const url=new URL(location.href);if(select.value){url.searchParams.set('lesson',select.value);url.searchParams.set('level','a2');url.searchParams.set('verbSet','a2');}else url.searchParams.delete('lesson');url.searchParams.delete('exercise');url.searchParams.delete('verb');location.assign(url)};label.append(select);section.prepend(label)}}
  });
  new MutationObserver(()=>{if(home())renderHome();document.querySelectorAll('[data-lesson-filter]').forEach(label=>{const select=label.querySelector('select');label.firstChild.textContent=pick('Уроки A2','A2 lessons');select.options[0].text=pick('Все уроки','All lessons');for(let n=1;n<=20;n++)select.options[n].text=pick('Урок ','Lesson ')+n+' · '+(ru()?lessonLabels[n-1]:'Ελληνικά Α΄')})}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('popstate',()=>{if(home()||new URLSearchParams(location.search).get('section')==='home')location.reload()});
})();

/* Local navigation review: preserve the current site's sections and context. */
(() => {
  let cardContext=null;
  const text=(r,e)=>lang==='ru'?r:e;
  const currentLevel=()=>window.StudyLevel?.current()==='b1'?'b1':'a2';
  const go=(section,lesson,from)=>{const p=new URLSearchParams({section,level:currentLevel()});if(lesson){const unit=(window.TEXTBOOK_LESSONS||[]).find(l=>l.id===lesson);if(unit){p.set('verbLevel',unit.level.toLowerCase());p.set('verbSubset','all');p.set('verbLesson',unit.id.replace('-',':'));}else p.set('lesson',lesson);}if(from)p.set('from',from);return 'index.html?'+p};
  function refreshLinks(){const query=new URLSearchParams(location.search),from=query.get('from'),lesson=query.get('lesson');
    for(const id of ['verbs','flashcards','practice','phrases']){const a=document.getElementById('navContextBack-'+id);if(!a)continue;
      if(from==='lessons'&&lesson&&id!=='verbs'){a.textContent=text('← К глаголам урока','← Back to lesson verbs');a.href=go('verbs',lesson,'lessons')}
      else if(from==='lessons'){a.textContent=text('← К выбору урока','← Back to lessons');a.href='?section=home&level='+currentLevel()+'&view=lessons'}
      else if(from==='verbs'){a.textContent=text('← К глаголам','← Back to verbs');a.href='?section=home&level='+currentLevel()+'&view=verbs'}
      else {a.textContent=text('← На главную','← Home');a.href='?section=home&level='+currentLevel()}}
    const links=document.getElementById('lessonQuickLinks');if(links){links.hidden=!lesson;if(lesson){const [cards,practice]=links.querySelectorAll('a');cards.textContent=text('Карточки урока →','Lesson flashcards →');cards.href=go('flashcards',lesson,'lessons');practice.textContent=text('Практика урока →','Lesson practice →');practice.href=go('practice',lesson,'lessons')}}
    const btn=document.getElementById('cardPracticeSummary');if(btn)btn.textContent=text('🎯 Тренировать этот глагол','🎯 Practise this verb');
    document.querySelectorAll('#cardPracticeMenu [data-game]').forEach(b=>b.textContent=t('sub_'+b.dataset.game));
    const deck=document.getElementById('cardDeckPractice');if(deck){const n=fcDeck.filter(v=>v.conj_pres).length;deck.textContent=text('Тренировать набор карточек','Practise this set of cards')+' ('+n+')';deck.hidden=n<2}
    const back=document.getElementById('navCardReturn');if(back)back.textContent=cardContext?.scope==='deck'?text('← К карточкам','← Back to cards'):text('← К карточке','← Back to card')+(cardContext?.pool?.[0]?' · '+cardContext.pool[0].greek:'');
    const placeholder=document.querySelector('.study-level-placeholder');const pb=placeholder?.querySelector('.context-back');if(pb){pb.textContent=from==='verbs'?text('← К глаголам','← Back to verbs'):text('← На главную','← Home');pb.href='?section=home&level=b1'+(from==='verbs'?'&view=verbs':'')}
  }
  const oldSwitch=switchSection;
  switchSection=function(id,opts){const result=oldSwitch(id,opts);if(id!=='practice'&&id!=='flashcards')cardContext=null;requestAnimationFrame(refreshLinks);return result};
  function showCardReturn(){const back=document.getElementById('navCardReturn');if(back)back.hidden=false;refreshLinks()}
  function startCardGame(game){const verb=fcDeck[fcIdx];if(!verb?.conj_pres)return;const menu=document.getElementById('cardPracticeMenu');if(menu)menu.open=false;cardContext={scope:'single',pool:[verb],deck:[...fcDeck],index:fcIdx,revealed:fcRevealed,scroll:window.scrollY};switchSection('practice');practicePool=[verb];selectedPracticeTense='mixed';document.getElementById('sec-practice').classList.add('practice-exercise-open');switchExercise(game);showCardReturn();window.scrollTo({top:0,behavior:'instant'})}
  function startCardDeck(){const pool=fcDeck.filter(v=>v.conj_pres);if(pool.length<2)return;cardContext={scope:'deck',pool,deck:[...fcDeck],index:fcIdx,revealed:fcRevealed,scroll:window.scrollY};switchSection('practice');practicePool=pool;showPracticeDashboard();showCardReturn()}
  const oldOpenPractice=openPracticeExercise;
  openPracticeExercise=function(id){if(!cardContext?.pool)return oldOpenPractice(id);practicePool=cardContext.pool.filter(v=>v.conj_pres);selectedPracticeTense='mixed';document.getElementById('practiceTopic').value='all';document.getElementById('practiceTense').value='mixed';if(id!=='situation'&&practicePool.length<(SINGLE_VERB_GAMES.includes(id)?1:2)){const message=document.getElementById('practiceMessage');message.textContent=t('empty_practice');message.className='setup-message show';return}document.getElementById('sec-practice').classList.add('practice-exercise-open');switchExercise(id);window.scrollTo({top:0,behavior:'smooth'})};
  window.CardPractice={active:()=>Boolean(cardContext)};
  const oldRenderFC=renderFC;
  renderFC=function(...args){const result=oldRenderFC.apply(this,args);refreshLinks();return result};
  function returnCard(){if(!cardContext)return;const saved=cardContext;cardContext=null;document.getElementById('navCardReturn').hidden=true;switchSection('flashcards');fcDeck=saved.deck;fcIdx=saved.index;renderFC();if(saved.revealed){fcRevealed=true;document.getElementById('fcCard').classList.add('revealed')}requestAnimationFrame(()=>window.scrollTo({top:saved.scroll,behavior:'instant'}))}
  document.addEventListener('DOMContentLoaded',()=>{
    for(const id of ['verbs','flashcards','practice','phrases']){const section=document.getElementById('sec-'+id);if(!section)continue;const a=document.createElement('a');a.className='context-back';a.id='navContextBack-'+id;section.prepend(a)}
    const verbSection=document.getElementById('sec-verbs');if(verbSection){const quick=document.createElement('div');quick.id='lessonQuickLinks';quick.className='context-lesson-links';quick.hidden=true;quick.append(document.createElement('a'),document.createElement('a'));verbSection.querySelector('.context-back').after(quick)}
    const area=document.querySelector('#sec-flashcards .fc-area');const fc=document.getElementById('fcCard');if(area&&fc){const controls=document.createElement('div');controls.className='card-practice-controls';const menu=document.createElement('details');menu.id='cardPracticeMenu';const summary=document.createElement('summary');summary.id='cardPracticeSummary';const games=document.createElement('div');games.className='card-practice-games';for(const game of SINGLE_VERB_GAMES){const b=document.createElement('button');b.type='button';b.className='tool-btn';b.dataset.game=game;b.onclick=()=>startCardGame(game);games.append(b)}menu.append(summary,games);const deck=document.createElement('button');deck.type='button';deck.id='cardDeckPractice';deck.className='tool-btn card-deck-practice';deck.onclick=startCardDeck;controls.append(menu,deck);fc.after(controls)}
    const practice=document.getElementById('sec-practice');if(practice){const button=document.createElement('button');button.type='button';button.id='navCardReturn';button.className='tool-btn context-card-return';button.hidden=true;button.onclick=returnCard;practice.prepend(button)}
    const placeholder=document.querySelector('.study-level-placeholder');if(placeholder){const a=document.createElement('a');a.className='context-back';placeholder.prepend(a)}
    document.addEventListener('click',event=>{const nav=event.target.closest('nav .nav-links .nav-link');if(!nav)return;cardContext=null;const back=document.getElementById('navCardReturn');if(back)back.hidden=true;const url=new URL(location.href);url.searchParams.delete('from');history.replaceState(history.state,'',url);requestAnimationFrame(refreshLinks)},true);
    refreshLinks();
  });
  new MutationObserver(refreshLinks).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  document.addEventListener('DOMContentLoaded',()=>window.TeacherLessons?.mount());
})();

/* Local-only UX review of the verb sections. */
(() => {
 const tr=(ru,en)=>lang==='ru'?ru:en;
 function summaryText(){const lesson=new URLSearchParams(location.search).get('lesson');return tr('Фильтры','Filters')+(lesson?' · '+tr('Урок ','Lesson ')+lesson:'')}
 function makeSettings(section, content){const details=document.createElement('details');details.className='verb-ux-settings';const summary=document.createElement('summary');summary.textContent=summaryText();details.append(summary,content);const back=section.querySelector(':scope > .context-back');if(back)back.after(details);else section.prepend(details);return details}
 function makeSet(){const label=document.createElement('label');label.className='verb-ux-field';const caption=document.createElement('span');caption.dataset.uxCaption='set';caption.textContent=tr('Набор глаголов','Verb set');const clone=document.createElement('select');clone.className='phrase-select';const original=document.getElementById('learningSet');const sync=()=>{clone.replaceChildren(...[...original.options].map(o=>o.cloneNode(true)));clone.value=original.value};sync();new MutationObserver(sync).observe(original,{childList:true,subtree:true,attributes:true});clone.addEventListener('change',()=>{original.value=clone.value;setLearningSet(clone.value);document.querySelectorAll('.verb-ux-field select').forEach(e=>{if(e.dataset.uxSet==='1')e.value=clone.value})});clone.dataset.uxSet='1';label.append(caption,clone);return label}
 function wrapExisting(el,captionRu,captionEn){const label=document.createElement('label');label.className='verb-ux-field';const caption=document.createElement('span');caption.textContent=tr(captionRu,captionEn);caption.dataset.uxRu=captionRu;caption.dataset.uxEn=captionEn;label.append(caption,el);return label}
 document.addEventListener('DOMContentLoaded',()=>{
   document.getElementById('trainCurrentCard')?.remove();
   const header=document.querySelector('.wrap > header');if(header)header.classList.add('verb-ux-original-header');
   const verbs=document.getElementById('sec-verbs'), verbTools=verbs?.querySelector('.verb-tools');
   if(verbs&&verbTools){const inner=document.createElement('div');inner.className='verb-ux-fields';inner.append(makeSet());const lesson=verbs.querySelector('.home-lesson-filter');if(lesson)inner.append(lesson);const group=document.getElementById('verbGroup'),trans=document.getElementById('verbTranslation');if(group)inner.append(wrapExisting(group,'Тип глагола','Verb type'));if(trans)inner.append(wrapExisting(trans,'Перевод','Translation'));const details=makeSettings(verbs,inner);const quick=verbs.querySelector('#lessonQuickLinks');if(quick&&!quick.hidden)quick.after(details)}
   const cards=document.getElementById('sec-flashcards'),area=cards?.querySelector('.fc-area');
   if(cards&&area){const bar=area.querySelector('.flash-tools'),contents=document.getElementById('fcFilterContent'),lesson=cards.querySelector('.home-lesson-filter');if(bar&&contents){const details=document.createElement('details');details.className='verb-ux-settings card-ux-settings';const summary=document.createElement('summary');summary.textContent=summaryText();const choices=document.createElement('div');choices.className='card-ux-choices';if(lesson)choices.append(lesson);choices.append(makeSet());bar.before(choices,details);summary.textContent=tr('Дополнительные настройки','More options');details.append(summary,bar);const topic=document.getElementById('flashTopic');if(topic)contents.prepend(wrapExisting(topic,'Тема','Topic'));const shuffle=area.querySelector('.fc-shuffle-btn');if(shuffle)contents.append(shuffle)}const nav=area.querySelector('.fc-navigation'),marks=area.querySelector('.fc-marks');if(nav&&marks)marks.before(nav);const count=document.getElementById('fcCounter');if(count)count.hidden=true}
   const practice=document.getElementById('sec-practice');if(practice){const inner=document.createElement('div');inner.className='verb-ux-fields';inner.append(makeSet());const lesson=practice.querySelector('.home-lesson-filter');if(lesson)inner.append(lesson);makeSettings(practice,inner)}
 });
 new MutationObserver(()=>{document.querySelectorAll('.verb-ux-settings>summary').forEach(x=>x.textContent=x.parentElement.classList.contains('card-ux-settings')?tr('Дополнительные настройки','More options'):summaryText());document.querySelectorAll('[data-ux-caption="set"]').forEach(x=>x.textContent=tr('Набор глаголов','Verb set'));document.querySelectorAll('[data-ux-ru]').forEach(x=>x.textContent=lang==='ru'?x.dataset.uxRu:x.dataset.uxEn)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
/* Local preview of suggested practice improvements. */
(()=>{
 const pick=(ru,en)=>lang==='ru'?ru:en;
 const supported={food:'food',travel:'travel',shopping:'shopping',health:'doctor',doctor:'doctor',hotel:'hotel',visa:'visa',lost:'lost',work:'work',social:'social',daily:'daily'};
 document.addEventListener('DOMContentLoaded',()=>{
  const area=document.querySelector('#sec-flashcards .fc-area');
  if(area){
   const example=document.createElement('div');example.className='verb-example-game';const launch=document.createElement('button');launch.type='button';launch.className='tool-btn';launch.textContent=pick('Глагол в предложении','Verb in a sentence');const game=document.createElement('div');game.hidden=true;launch.onclick=()=>{const v=fcDeck[fcIdx],item=v&&FC_EXAMPLES[v.greek];game.replaceChildren();game.hidden=false;if(!item){game.textContent=pick('Для этого глагола задание пока готовится.','An example for this verb is coming soon.');return}const prompt=document.createElement('p');prompt.textContent=pick('Выбери перевод: ','Choose the translation: ')+item.gr;game.append(prompt);const key=lang==='ru'?'ru':'en';const options=[item,...Object.values(FC_EXAMPLES).filter(x=>x.gr!==item.gr&&x[key]!==item[key]).sort(()=>Math.random()-.5).slice(0,2)].sort(()=>Math.random()-.5);const feedback=document.createElement('p');feedback.setAttribute('aria-live','polite');options.forEach(choice=>{const answer=document.createElement('button');answer.type='button';answer.className='tool-btn';answer.textContent=choice[key];answer.onclick=()=>{feedback.textContent=choice===item?pick('Верно!','Correct!'):pick('Попробуй ещё раз','Try again');};game.append(answer)});game.append(feedback)};example.append(launch,game);area.querySelector('.fc-marks')?.after(example);for(const id of ['fcPrevBtn','fcNextBtn','fcKnownBtn','markDifficultBtn'])document.getElementById(id)?.addEventListener('click',()=>{game.hidden=true});
  }
  const phrases=document.getElementById('sec-phrases');
  if(phrases){
   const button=document.createElement('button');button.className='phrase-practice-link tool-btn';button.type='button';button.textContent=pick('Тренировать фразы →','Practise these phrases →');
   const info=document.createElement('p');info.className='phrase-practice-note';info.textContent=pick('Попробуй фразы в похожей ситуации','Try the phrases in a related situation');
   phrases.querySelector('.phrases-controls')?.after(info,button);
   const sync=()=>{const cat=supported[document.getElementById('phraseSelect').value||phraseCategory];button.hidden=!cat;info.hidden=!cat;};
   document.getElementById('phraseSelect').addEventListener('change',sync);sync();
   const back=document.createElement('button');back.type='button';back.className='tool-btn phrase-return';back.hidden=true;back.textContent=pick('← К фразам','← Back to phrases');document.getElementById('ex-situation').prepend(back);
   back.onclick=()=>{back.hidden=true;switchSection('phrases');window.scrollTo({top:0,behavior:'instant'});};
   button.onclick=()=>{const cat=supported[document.getElementById('phraseSelect').value||phraseCategory];if(!cat)return;switchSection('practice');openPracticeExercise('situation');situationCategory=cat;initSituation();back.hidden=false;};
  }
 });
})();
