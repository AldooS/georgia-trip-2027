'use strict';
/* ============ ΤΙΜΕΣ, ΣΗΜΕΙΑ, ΠΡΟΓΡΑΜΜΑ. Άλλαξε μόνο εδώ για αλλαγές στο περιεχόμενο. ============ */
const RATE = 2.8; // GEL ανά €
const SITE = 'https://aldoos.github.io/georgia-trip-2027/';

const SPOTS = {
  kut: { n: 'Αεροδρόμιο Κουταΐσι', r: 'KUT', q: 'Kutaisi International Airport', ic: 'plane',
    t: 'Μικρό αεροδρόμιο, 3,5–4 ώρες από την Τιφλίδα. Το λεωφορείο περιμένει έξω από την έξοδο αφίξεων.',
    tips: ['Η ώρα της Γεωργίας είναι 2 ώρες μπροστά από την Ελλάδα.', 'ATM και ανταλλακτήριο στην αίθουσα αφίξεων: πάρτε λίγα GEL για τα πρώτα έξοδα.', 'Για την πτήση της Κυριακής 06:55 φτάστε από τις 03:30.', 'Στην επιστροφή περνάτε υποχρεωτικά από το γκισέ check-in για χάρτινη κάρτα επιβίβασης, ακόμα κι αν κάνατε online check-in.'] },
  bus: { n: 'Λεωφορείο Georgian Bus', r: 'TBS', q: 'Station Square Tbilisi', ic: 'bus', g: 30,
    t: 'Αεροδρόμιο Κουταΐσι ↔ Station Square Τιφλίδας. Περίπου 4 ώρες, με μία βαλίτσα και ένα backpack μέσα στην τιμή.',
    tips: ['Κλείστε online και για τις δύο διαδρομές μόλις ανέβουν τα δρομολόγια Φεβρουαρίου.', 'Το 23:00 της επιστροφής υπήρχε τον Δεκέμβριο: επιβεβαιώστε ότι ισχύει και τον Φεβρουάριο.', 'Η στάση στην Τιφλίδα είναι στην πλευρά της οδού Tsotne Dadiani.', 'Εφεδρεία: Omnibus Express από Ortachala, 23:40 και 00:30.'],
    phone: '+995322806060', site: 'https://georgianbus.com/en/schedule' },
  locker: { n: 'Locker Smartcase', r: 'TBS', q: 'Smartcase luggage storage Liberty Square Tbilisi', ic: 'bag', g: 20,
    t: 'Liberty Square 4, στο κέντρο. Ανοιχτό 24 ώρες, 20 GEL για 8 ώρες.',
    tips: ['Η θήκη είναι 49 × 28 × 70 cm: μετρήστε τις βαλίτσες των 20 κιλών πριν φύγετε.', 'Αν δεν χωράνε, το Bounce έχει σημεία στο κέντρο από 3,50 € τη μέρα (ελέγξτε ώρες).'],
    phone: '+995599473232', site: 'https://smartcase.ge/' },
  old: { n: 'Παλιά Τιφλίδα', r: 'TBS', q: 'Abanotubani Tbilisi',
    t: 'Ξύλινα μπαλκόνια πάνω στον βράχο, οι τρούλοι των λουτρών, στενά σοκάκια που ανεβαίνουν στο φρούριο Ναρικάλα.',
    tips: ['Το πρωί είναι άδεια και έχει το καλύτερο φως για φωτογραφίες.', 'Αποφύγετε τα εστιατόρια της οδού Shardeni: ακριβά και τουριστικά.', 'Το τελεφερίκ στη Ναρικάλα ξεκινάει από το πάρκο Rike, δίπλα στη Γέφυρα της Ειρήνης.'] },
  peace: { n: 'Γέφυρα της Ειρήνης', r: 'TBS', q: 'Bridge of Peace Tbilisi',
    t: 'Γυάλινη πεζογέφυρα πάνω από τον Κούρα, ανάμεσα στην Παλιά Πόλη και το πάρκο Rike.',
    tips: ['Το βράδυ ανάβουν χιλιάδες LED: αξίζει και δεύτερη φορά το Σάββατο.', 'Για φωτογραφία με τη γέφυρα και την Παλιά Πόλη, σταθείτε στην όχθη του πάρκου Rike.'] },
  car: { n: 'Αυτοκίνητο 4x4 (Geolander)', r: 'TBS', q: 'Geolander car rental Tbilisi', ic: 'car',
    t: 'Subaru Forester ή Mitsubishi Outlander 4x4 από 20–29 € τη μέρα, χειμερινά λάστιχα μέσα στην τιμή.',
    tips: ['Ζητήστε γραπτά: χώρο για 4 βαλίτσες των 20 κιλών, αλυσίδες, άδεια για Γκουνταούρι και Τσάλκα.', 'Κανονίστε παράδοση Σάββατο βράδυ, όσο πιο αργά γίνεται.', 'Φωτογραφίστε το αυτοκίνητο γύρω-γύρω πριν φύγετε.', 'Μηδέν αλκοόλ για όποιον οδηγεί.'],
    site: 'https://geo-lander.com/' },
  sameba: { n: 'Καθεδρικός Αγίας Τριάδας', r: 'TBS', q: 'Holy Trinity Cathedral of Tbilisi Sameba',
    t: 'Ο μεγαλύτερος ναός της Γεωργίας, σε λόφο πάνω από την πόλη. Τον λένε Sameba.',
    tips: ['Μακρύ παντελόνι για όλους. Οι γυναίκες καλύπτουν το κεφάλι (υπάρχουν μαντίλια στην είσοδο).', 'Πάρκινγκ ακριβώς έξω από τον περίβολο.'] },
  chron: { n: 'Chronicle of Georgia', r: 'TBS', q: 'Chronicle of Georgia monument Tbilisi',
    t: 'Τεράστιοι πέτρινοι πύργοι με ανάγλυφα από τη γεωργιανή ιστορία, με θέα στη Θάλασσα της Τιφλίδας.',
    tips: ['Είναι 20 λεπτά έξω από το κέντρο: μόνο με αυτοκίνητο.', 'Δωρεάν και πάντα ανοιχτό.', 'Φυσάει πολύ, έχετε ζεστά ρούχα πρόχειρα.'] },
  sulfur: { n: 'Θειούχα λουτρά Chreli Abano', r: 'TBS', q: 'Chreli Abano Tbilisi',
    t: 'Ιδιωτικό δωμάτιο με ζεστό θειούχο νερό για όλη την παρέα, 130–200 GEL την ώρα.',
    tips: ['Κλείστε από πριν με τηλέφωνο, ειδικά για Σάββατο βράδυ.', 'Μαγιό και σαγιονάρες μαζί σας. Πετσέτες δίνουν.', 'Το νερό μυρίζει θειάφι: είναι φυσιολογικό.'],
    phone: '+995322930093' },
  jvari: { n: 'Μονή Τζβάρι', r: 'MTS', q: 'Jvari Monastery Mtskheta',
    t: 'Εκκλησία του 6ου αιώνα πάνω σε λόφο, με θέα στη συμβολή δύο ποταμών και στη Μτσχέτα.',
    tips: ['Μισή ώρα αρκεί.', 'Ο δρόμος ανεβαίνει ως την πόρτα, με πάρκινγκ.', 'Ίδιοι κανόνες ντυσίματος με τη Sameba.'] },
  sveti: { n: 'Καθεδρικός Svetitskhoveli', r: 'MTS', q: 'Svetitskhoveli Cathedral Mtskheta',
    t: 'Μνημείο UNESCO στην παλιά πρωτεύουσα Μτσχέτα, με πεζόδρομο από καφέ και ταβέρνες γύρω.',
    tips: ['Φάτε εδώ πριν τον δρόμο για το βουνό: khinkali και khachapuri.', 'Από εδώ ως το Γκουνταούρι είναι περίπου 2 ώρες.'] },
  ananuri: { n: 'Φρούριο Ανανούρι', r: 'ANA', q: 'Ananuri Fortress',
    t: 'Φρούριο με δύο εκκλησίες πάνω από τη λίμνη Zhinvali, ακριβώς στον δρόμο για το Γκουνταούρι.',
    tips: ['Δωρεάν στάση 20–30 λεπτών.', 'Αξίζει μόνο με φως: αν περάσει η ώρα, κρατήστε το για το Σάββατο (Plan B).'] },
  gud: { n: 'Χιονοδρομικό Γκουνταούρι', r: 'GUD', q: 'Gudauri Ski Resort', g: 305,
    t: 'Στα 2.200–3.300 μέτρα, με πλατιές πίστες και πολύ off-piste. Τριήμερη κάρτα 305 GEL (2026/27).',
    tips: ['Η τριήμερη βγαίνει φθηνότερη από 3 ημερήσιες (3 × 120 = 360 GEL).', 'Το πρωί η ορατότητα είναι συνήθως καλύτερη, το απόγευμα σηκώνει αέρα.', 'Δυνατός ήλιος στο υψόμετρο: αντηλιακό και μάσκα και με συννεφιά.', 'Αν κλείσουν τα πάνω λιφτ από αέρα, οι χαμηλές πίστες μένουν συνήθως ανοιχτές.'],
    site: 'https://gudauri.com/' },
  rent: { n: 'Εξοπλισμός Sundance', r: 'GUD', q: 'Sundance Ski Rental Gudauri',
    t: 'Redco Loft 2, New Gudauri. Snowboard και μπότες 70 GEL τη μέρα. Μπουφάν, παντελόνι, μάσκα 10 GEL το καθένα.',
    tips: ['Στείλτε WhatsApp από πριν με νούμερο παπουτσιού, ύψος και βάρος.', 'Περάστε το βράδυ της Τρίτης, ώστε την Τετάρτη να ανεβείτε κατευθείαν.', 'Φθηνότερη εναλλακτική: Gudauri School, 65 GEL board και μπότες.'],
    phone: '+995599364647', site: 'https://sundanceski.ge/' },
  spa: { n: 'GoodAura Spa', r: 'GUD', q: 'GoodAura Spa Gudauri',
    t: 'Ιδιωτικός χώρος με jacuzzi και σάουνα για 4–7 άτομα, 400 GEL την ώρα.',
    tips: ['Μοιρασμένο σε 4 βγαίνει 100 GEL ο καθένας.', 'Κλείστε 1–2 μέρες πριν.', 'Χωρίς αλκοόλ πριν από τη σάουνα.'] },
  para: { n: 'Paragliding', r: 'GUD', q: 'Gudauri paragliding',
    t: 'Tandem πτήση με πιστοποιημένο πιλότο πάνω από τις πίστες και το φαράγγι. Από 349 GEL, συν 40 GEL το λιφτ.',
    tips: ['Πετάνε μόνο με ήπιο άνεμο: κλείστε για Πέμπτη και κρατήστε Τετάρτη ή Παρασκευή εφεδρεία.', 'Βίντεο από GoPro συνήθως κοστίζει έξτρα.', 'Η ασφάλειά σας πρέπει να γράφει ρητά paragliding.'],
    phone: '+995597699922', site: 'https://georgiaparagliding.com/paragliding-gudauri/' },
  snow: { n: 'Snowmobile', r: 'GUD', q: 'Gudauri snowmobile',
    t: 'Τιμή ανά μηχάνημα με δύο άτομα (έως 130 κιλά μαζί). Σύντομη βόλτα 149 GEL, διαδρομή 6 km 299 GEL.',
    tips: ['Δύο μηχανήματα για την παρέα των 4.', 'Δίπλωμα αυτοκινήτου μαζί σας.', 'Καλύτερα το απόγευμα, μετά το board.'],
    phone: '+995597699922', site: 'https://skyatlantida.com/snowmobiling-in-gudauri/' },
  free: { n: 'Freeride με οδηγό', r: 'GUD', q: 'Gudauri freeride guide',
    t: 'Βουνό εκτός πίστας με τοπικό οδηγό, συνήθως στην κοιλάδα Kobi. Από 220 GEL το άτομο.',
    tips: ['Ο οδηγός δίνει εξοπλισμό χιονοστιβάδας (beacon, φτυάρι, sonda).', 'Ζητήστε τιμή για παρέα 4: βγαίνει φθηνότερα.', 'Η ασφάλεια πρέπει να καλύπτει εκτός πίστας.'],
    site: 'https://bord.ge/en/activity/freeride-kobi-valley.html' },
  bridgeD: { n: 'Diamond Bridge', r: 'DASH', q: 'Diamond Bridge Dashbashi Tsalka',
    t: 'Γυάλινη γέφυρα 240 μέτρων, 280 μέτρα πάνω από το φαράγγι Dashbashi. Είσοδος 59–79 GEL (οι πηγές διαφωνούν).',
    tips: ['Ανοίγει 10:00.', 'Κλείνει με χιόνι, δυνατή βροχή ή ομίχλη: μάθετε αν είναι ανοιχτό πριν φύγετε από το Γκουνταούρι.', 'Αν είναι κλειστό, πάτε στο Plan B (Ανανούρι, Μτσχέτα, Τιφλίδα).'] },
  stg: { n: 'Άγιος Γεώργιος Dashbashi', r: 'DASH', q: 'Dashbashi Tsalka St George church', ic: 'church',
    t: 'Πέτρινη εκκλησία του 10ου αιώνα στην άκρη του φαραγγιού, με την καλύτερη θέα στη γέφυρα.',
    tips: ['Περίπου 1 km με τα πόδια από την πύλη της γέφυρας.', 'Μπότες με καλό πάτημα: το μονοπάτι παγώνει.'] },
  fall: { n: 'Καταρράκτης Bestasheni', r: 'DASH', q: 'Bestasheni waterfall Tsalka',
    t: 'Μικρός καταρράκτης κοντά στην Τσάλκα, που τον χειμώνα συχνά παγώνει.',
    tips: ['Ρωτήστε στην είσοδο της γέφυρας αν ο δρόμος είναι καθαρός.', 'Αν αργήσετε, παραλείψτε τον: το λεωφορείο των 23:00 έχει προτεραιότητα.'] }
};
const REG = {
  KUT: { n: 'Κουταΐσι', lat: 42.18, lon: 42.48 },
  TBS: { n: 'Τιφλίδα', lat: 41.715, lon: 44.83 },
  MTS: { n: 'Μτσχέτα', lat: 41.84, lon: 44.73 },
  ANA: { n: 'Ανανούρι', lat: 42.16, lon: 44.70 },
  GUD: { n: 'Γκουνταούρι', lat: 42.48, lon: 44.49 },
  DASH: { n: 'Dashbashi', lat: 41.59, lon: 44.09 }
};

Object.assign(SPOTS, {
  pasanauri: { n: 'Pasanauri, χωριό του khinkali', r: 'ANA', q: 'Pasanauri',
    t: 'Χωριό πάνω στον δρόμο για το Γκουνταούρι, φημισμένο για τα khinkali του.',
    tips: ['Ιδανικό για μεσημεριανό αντί για τη Μτσχέτα, αν έχετε καθυστερήσει.', 'Παραγγείλετε khinkali με το κομμάτι: 2–3 GEL το ένα.'] },
  narikala: { n: 'Τελεφερίκ Ναρικάλα και Μητέρα Γεωργία', r: 'TBS', q: 'Rike Park cable car Tbilisi', g: 5,
    t: 'Από το πάρκο Rike, δίπλα στη Γέφυρα της Ειρήνης, ανεβαίνετε σε 2,5 λεπτά πάνω από τα λουτρά. Πάνω είναι το άγαλμα «Μητέρα Γεωργία» και θέα σε όλη την πόλη.',
    tips: ['2,50 GEL κάθε διαδρομή, με κάρτα Metromoney ή ανέπαφη κάρτα τράπεζας.', 'Το ίδιο το φρούριο είναι κλειστό για αναστήλωση, ο λόφος και η θέα όχι.', 'Κατεβείτε με τα πόδια μέσα από την Παλιά Πόλη.'] },
  fabrika: { n: 'Fabrika', r: 'TBS', q: 'Fabrika Tbilisi',
    t: 'Παλιό σοβιετικό εργοστάσιο ραπτικής που έγινε αυλή με μπαρ, street food και κόσμο. Το πιο εύκολο «βγαίνουμε χωρίς σχέδιο» της Τιφλίδας.',
    tips: ['Είναι στη γειτονιά Chugureti, κοντά στη στάση του λεωφορείου: ταιριάζει πριν το 23:00.', 'Από τα πιο φθηνά σημεία για ποτό στο κέντρο.', 'Αφήστε τις βαλίτσες στο locker πριν έρθετε.'] },
  winebar: { n: 'Wine bar με γεωργιανό κρασί', r: 'TBS', q: 'natural wine bar Tbilisi old town',
    t: 'Κρασί από πιθάρι (qvevri) σε μπαράκι της Παλιάς Πόλης, 8–15 GEL το ποτήρι.',
    tips: ['Ζητήστε «amber» ή «qvevri» κρασί: η γεωργιανή σπεσιαλιτέ.', 'Το Σαββατοκύριακο κάποια έχουν ζωντανή παραδοσιακή μουσική.'] },
  mtats: { n: 'Mtatsminda: η πόλη από ψηλά το βράδυ', r: 'TBS', q: 'Mtatsminda Park', g: 26,
    t: 'Το λούνα παρκ πάνω από την πόλη, με τη ρόδα στην άκρη του γκρεμού και την καλύτερη νυχτερινή θέα της Τιφλίδας.',
    tips: ['Funicular ή τελεφερίκ 12 GEL κάθε διαδρομή, συν 2 GEL κάρτα του πάρκου (όχι Metromoney).', 'Ανοιχτό ως τα μεσάνυχτα.'] },
  friendship: { n: 'Μνημείο Φιλίας, θέα στο Devil’s Valley', r: 'GUD', q: 'Russia–Georgia Friendship Monument Gudauri',
    t: 'Πολύχρωμο σοβιετικό μωσαϊκό σε μισό κύκλο, κρεμασμένο πάνω από ένα βαθύ φαράγγι, λίγα λεπτά με το αυτοκίνητο μετά το Γκουνταούρι.',
    tips: ['Πάτε στο ηλιοβασίλεμα για τις καλύτερες φωτογραφίες.', 'Είναι στον δρόμο προς Kobi, που κλείνει συχνά τον χειμώνα: δείτε το georoad.gov.ge.', 'Φυσάει πολύ: σκουφί και γάντια.'] },
  kobicab: { n: 'Τελεφερίκ Kobi–Γκουνταούρι', r: 'GUD', q: 'Kobi Gudauri cable car',
    t: 'Από τα μεγαλύτερα τελεφερίκ της περιοχής: περνάει πάνω από το πέρασμα Jvari, πάνω από άδεια χιονισμένα χωράφια.',
    tips: ['Ρωτήστε στο ταμείο αν καλύπτεται από την κάρτα λιφτ.', 'Μόνο με καλό καιρό: με αέρα σταματάει.'] },
  tubing: { n: 'Tubing και έλκηθρο', r: 'GUD', q: 'New Gudauri snow tubing',
    t: 'Φουσκωτά και έλκηθρα νοικιάζονται σε New και Old Gudauri. Γέλιο εγγυημένο για το τέλος της μέρας.',
    tips: ['Τα μαγαζιά εξοπλισμού νοικιάζουν και έλκηθρα.', 'Ρωτήστε τιμή επιτόπου.'] },
  skating: { n: 'Παγοδρόμιο στο New Gudauri', r: 'GUD', q: 'New Gudauri ice rink',
    t: 'Μικρό παγοδρόμιο στο New Gudauri, για μισή ώρα χαβαλέ μετά το δείπνο.', tips: ['Ρωτήστε τιμή και ώρες επιτόπου.'] },
  snowshoe: { n: 'Πεζοπορία με χιονοπέδιλα, κοιλάδα Khada', r: 'GUD', q: 'Khada valley Gudauri',
    t: 'Κοιλάδα κάτω από το Γκουνταούρι με πέτρινους πύργους, χωριά και παγωμένους καταρράκτες. Καλή ιδέα αν κλείσουν τα λιφτ από αέρα.',
    tips: ['Με χιονοπέδιλα και τοπικό οδηγό.', 'Ρωτήστε στα γραφεία δραστηριοτήτων του New Gudauri.'] },
  heli: { n: 'Heli-ski', r: 'GUD', q: 'Gudauri heliski',
    t: 'Το Γκουνταούρι έχει από τα πιο προσιτά heli-ski στον κόσμο: παρθένο χιόνι με κατεβάσματα πάνω από 2.500 μέτρα.',
    tips: ['Μόνο για καλούς riders με εμπειρία στο φρέσκο χιόνι.', 'Ρωτήστε τιμή και αν υπάρχει θέση στο ελικόπτερο.', 'Η ασφάλεια πρέπει να το καλύπτει ρητά.'] },
  apres: { n: 'Après-ski στην πίστα', r: 'GUD', q: 'Escape Bar Gudauri',
    t: 'Escape Bar στην κορυφή του λιφτ Pirveli και Snow Bar δίπλα στην πίστα: ποτό με θέα, μουσική και DJs όσο κλείνουν τα λιφτ.',
    tips: ['Μπύρα περίπου 8 GEL, κοκτέιλ περίπου 14 GEL.', 'Αν μείνετε ως το σκοτάδι, κατεβείτε μόνο αν νιώθετε σίγουροι.'] },
  blackdog: { n: 'Black Dog Bar', r: 'GUD', q: 'Black Dog Bar New Gudauri', ic: 'music',
    t: 'Το πιο γνωστό πάρτι του New Gudauri, με DJ και γεμάτο κόσμο.', tips: ['Το New Gudauri, γύρω από τη βάση της γόνδολας, είναι το κέντρο της νυχτερινής ζωής.', 'Περπατήστε, μην οδηγήσετε.'] },
  snowtime: { n: 'Snow Time και Eskimos', r: 'GUD', q: 'Snow Time Bar Gudauri', ic: 'music',
    t: 'Δύο μπαρ του New Gudauri με DJ sets και πάρτι.', tips: ['Ξεκινήστε με φαγητό: τα khinkali στο βουνό βοηθάνε.'] },
  canudos: { n: 'Canudos Winter Bar', r: 'GUD', q: 'Canudos Winter Bar Gudauri', ic: 'moon',
    t: 'Δίπλα στο Gudauri Palace. Για αργά τη νύχτα, με DJ και χορό, κυρίως τα Σαββατοκύριακα.', tips: ['Ελέγξτε το Instagram τους εκείνη την εβδομάδα: το πρόγραμμα αλλάζει.'] },
  oldmonkey: { n: 'Old Monkey', r: 'GUD', q: 'Old Monkey Gudauri', ic: 'music',
    t: 'Après-ski μπαρ με ζωντανό rock και κοκτέιλ.', tips: ['Καλό για το πρώτο βράδυ, πριν κουραστείτε.'] }
});

const LL = {
  kut: [42.1764, 42.4825], bus: [41.7218, 44.7980], locker: [41.6933, 44.8017], old: [41.6878, 44.8111],
  peace: [41.6929, 44.8082], car: [41.6990, 44.7960], sameba: [41.6975, 44.8167], chron: [41.7705, 44.8104],
  sulfur: [41.6874, 44.8116], jvari: [41.8386, 44.7339], sveti: [41.8419, 44.7211], ananuri: [42.1636, 44.7039],
  pasanauri: [42.3464, 44.6928], gud: [42.4775, 44.4790], rent: [42.4635, 44.4840], spa: [42.4640, 44.4850],
  para: [42.4700, 44.4760], snow: [42.4690, 44.4810], free: [42.5100, 44.4900], friendship: [42.4920, 44.4527],
  kobicab: [42.5300, 44.4950], tubing: [42.4630, 44.4860], skating: [42.4625, 44.4830], snowshoe: [42.4400, 44.5300],
  apres: [42.4760, 44.4700], blackdog: [42.4628, 44.4845], snowtime: [42.4632, 44.4852], canudos: [42.4790, 44.4810],
  oldmonkey: [42.4636, 44.4838], heli: [42.4770, 44.4800],
  bridgeD: [41.5880, 44.1200], stg: [41.5872, 44.1232], fall: [41.5650, 44.0760],
  narikala: [41.6878, 44.8086], fabrika: [41.7096, 44.8027], winebar: [41.6905, 44.8040], mtats: [41.6933, 44.7802]
};
const TAGS = {
  gud: 'gudauri', rent: 'gudauri', spa: 'gudauri', para: 'gudauriparagliding', snow: 'gudauri', free: 'gudaurifreeride',
  heli: 'heliskigeorgia', old: 'oldtbilisi', peace: 'bridgeofpeace', sameba: 'sameba', chron: 'chronicleofgeorgia',
  sulfur: 'abanotubani', jvari: 'jvari', sveti: 'svetitskhoveli', ananuri: 'ananuri', pasanauri: 'pasanauri',
  bridgeD: 'diamondbridge', stg: 'dashbashi', fall: 'dashbashi', narikala: 'narikala', fabrika: 'fabrikatbilisi',
  mtats: 'mtatsminda', winebar: 'tbilisiwine', friendship: 'friendshipmonument', apres: 'gudauri', blackdog: 'gudauri',
  snowtime: 'gudauri', canudos: 'gudauri', oldmonkey: 'gudauri', tubing: 'gudauri', snowshoe: 'gudauri', kobicab: 'gudauri',
  skating: 'gudauri', kut: 'kutaisiairport', bus: 'tbilisi', locker: 'tbilisi', car: 'georgiaroadtrip'
};


/* Θέση στον χάρτη κατά προσέγγιση */
const APPROX = new Set(['bus','car','rent','spa','para','snow','free','heli','tubing','skating','snowshoe','kobicab','apres','blackdog','snowtime','canudos','oldmonkey','bridgeD','stg','fall','fabrika','winebar','sulfur','gud']);

/* Φωτογραφίες ανά σημείο (img/ μεγάλες, t/ μικρές) */
const GAL = {
  kut: ['wWizz'], bus: ['wWizz'], old: ['cliff', 'wNight', 'wCable'], peace: ['wKura', 'bridge', 'wHoliday'], locker: ['wNight'],
  car: ['wPas'], sameba: ['sameba', 'wHoliday'], chron: ['chron'], sulfur: ['bath', 'wNight'], jvari: ['jvari'], sveti: ['sveti', 'adjar'],
  ananuri: ['ananuri'], gud: ['wGud13', 'gud_pano', 'wGud25', 'wGud10'], rent: ['piste', 'wGud25'], spa: ['wGud10'], para: ['para2', 'para1'],
  snow: ['wSnowmo'], free: ['wTurn', 'wUns', 'peaks'], heli: ['wUns', 'wPowder'], bridgeD: ['skybike', 'fall'], stg: ['fall'], fall: ['fall'],
  pasanauri: ['wKhin', 'wPas'], narikala: ['wCable', 'cliff'], fabrika: ['wFab'], winebar: ['wWine', 'wNight'], mtats: ['wMtats', 'wHoliday'],
  friendship: ['wFriend'], kobicab: ['lift'], tubing: ['wTube'], skating: ['wGud10'], snowshoe: ['wPath'], apres: ['wGud13', 'lift'],
  blackdog: ['wGud10'], snowtime: ['wGud10'], canudos: ['gud_pano'], oldmonkey: ['peaks']
};
/* Φωτογραφίες που ΔΕΝ δείχνουν το ίδιο το σημείο */
const GENERIC = { locker: 'Παλιά Τιφλίδα', bus: 'Αεροδρόμιο Κουταΐσι', car: 'Χειμώνας στον δρόμο για το βουνό', rent: 'Πίστα στο Γκουνταούρι', spa: 'Γκουνταούρι', snow: 'Ενδεικτική, όχι από τη Γεωργία', free: 'Ενδεικτική, όχι από τη Γεωργία', stg: 'Φαράγγι Dashbashi', fall: 'Καταρράκτης στο Dashbashi', kobicab: 'Λιφτ στο Γκουνταούρι', tubing: 'Ενδεικτική, όχι από τη Γεωργία', skating: 'Γκουνταούρι', snowshoe: 'Μικρός Καύκασος', apres: 'Πίστα στο Γκουνταούρι', blackdog: 'Γκουνταούρι', snowtime: 'Γκουνταούρι', canudos: 'Γκουνταούρι', oldmonkey: 'Γκουνταούρι', bridgeD: 'Το sky bike, με τη γέφυρα πίσω', winebar: 'Κρασί από πιθάρι' };
/* Ιδέες με δική τους φωτογραφία */
const XPIC = { nightski: 'wGud25', skybike: 'skybike', swing: 'fall', canudos: 'gud_pano', oldmonkey: 'peaks', snowtime: 'wGud13', blackdog: 'wGud10', free: 'wTurn', heli: 'wPowder', snowL: 'wSnowmo', snowS: 'wSnowmo', pasanauri: 'wKhin' };
const CREDITS = {
  wFriend: 'Peter from Bern, CC BY-SA 2.0', wCable: 'Bernard Gagnon, CC BY 4.0', wMtats: 'Alexey Komarov, CC BY-SA 4.0', wFab: 'Tabeabenlakehal, CC BY-SA 4.0',
  wKhin: 'Vyacheslav Argenberg, CC BY 4.0', wNight: 'Vyacheslav Argenberg, CC BY 4.0', wKura: 'Vyacheslav Argenberg, CC BY 4.0', wHoliday: 'Vyacheslav Argenberg, CC BY 4.0',
  wPas: 'Mariam Japaridze, CC BY-SA 3.0', wGud10: 'rugbyxm, CC BY 2.0', wGud13: 'rugbyxm, CC BY 2.0', wGud25: 'rugbyxm, CC BY 2.0', wUns: 'Alexander Savonin, CC0',
  wWine: 'Wikimedia Commons, CC BY-SA 4.0', wPath: 'Olag, CC BY-SA 4.0', wWizz: 'Александр Сапожников, CC BY-SA 4.0', wSnowmo: 'U.S. Forest Service, public domain',
  wPowder: 'Sawa-love, CC BY-SA 4.0', wTurn: 'Pittigrilli, Mussklprozz, CC BY-SA 4.0', wTube: 'Robbtronic, CC BY 3.0'
};

/* ============ ΜΕΡΕΣ ============  k: move = μετακίνηση, stop = στάση, board = πίστα, rest = ξεκούραση */
const DAYS = [
  { id: 'mon', s: 'Δε', num: 1, d: 'Δευτέρα 1 Φεβρουαρίου', t: 'Πετάμε για Γεωργία', img: 'wWizz', tz: '+02:00', date: '2027-02-01',
    sum: 'Βραδινή πτήση από Θεσσαλονίκη. Κοιμηθείτε στο αεροπλάνο, γιατί η Τρίτη ξεκινάει στις 02:20.', facts: [['plane', '~2,5 ώρες πτήση'], ['bag', '20 κιλά + backpack']], items: [
    { k: 'stop', tm: '19:00', t: 'Αεροδρόμιο Θεσσαλονίκης', x: 'Check-in Wizz Air.', ic: 'bag', tips: ['Μία βαλίτσα 20 κιλών και ένα backpack ο καθένας.', 'Κράνος και γάντια στο backpack, για να μην πιάνουν βάρος.', 'Ταυτότητα νέου τύπου και ασφάλεια (στα αγγλικά) στο κινητό.'] },
    { k: 'move', tm: '21:45', t: 'Πτήση για Κουταΐσι', x: 'Άφιξη 02:20 ώρα Γεωργίας, 2 ώρες μπροστά.', ic: 'plane', dur: '~2,5 ώρες', tips: ['Κοιμηθείτε στην πτήση: η Τρίτη είναι μεγάλη μέρα.'] }
  ]},
  { id: 'tue', s: 'Τρ', num: 2, d: 'Τρίτη 2 Φεβρουαρίου', t: 'Τιφλίδα και πάνω στο βουνό', img: 'cliff', tz: '+04:00', date: '2027-02-02',
    sum: 'Το πρωί με τα πόδια στην Παλιά Τιφλίδα, μετά παίρνουμε αμάξι, βλέπουμε τέσσερα μνημεία και το απόγευμα ανεβαίνουμε στο Γκουνταούρι.', facts: [['bus', '~4 ώρες λεωφορείο'], ['car', '~2 ώρες ως το βουνό'], ['home', '450 → 2.200 μ.']], items: [
    { k: 'stop', tm: '02:20', t: 'Προσγείωση στο Κουταΐσι', s: 'kut' },
    { k: 'move', tm: '03:00', t: 'Λεωφορείο για Τιφλίδα', s: 'bus', x: 'Ύπνος στη διαδρομή.', ic: 'bus', dur: '~4 ώρες' },
    { k: 'stop', tm: '07:00', t: 'Βαλίτσες στο locker', s: 'locker', x: 'Περπατάτε ελεύθεροι για λίγες ώρες.' },
    { k: 'stop', tm: '08:00', t: 'Βόλτα στην Παλιά Τιφλίδα', s: 'old', x: 'Καφές, πρωινό και φωτογραφίες.' },
    { k: 'stop', tm: '09:30', t: 'Γέφυρα της Ειρήνης', s: 'peace', x: 'Γυάλινη πεζογέφυρα πάνω από το ποτάμι.' },
    { k: 'stop', tm: '10:30', t: 'Βαλίτσες και αυτοκίνητο', s: 'car', x: 'Από εδώ και πέρα όλα με αμάξι.' },
    { k: 'stop', tm: '11:15', t: 'Sameba', s: 'sameba', x: 'Ο μεγαλύτερος ναός της χώρας.' },
    { k: 'stop', tm: '12:15', t: 'Chronicle of Georgia', s: 'chron', x: 'Τεράστιοι πύργοι με ανάγλυφα και θέα.' },
    { k: 'stop', tm: '13:30', t: 'Μονή Τζβάρι', s: 'jvari', x: 'Θέα εκεί που σμίγουν δύο ποτάμια.' },
    { k: 'stop', tm: '14:15', t: 'Svetitskhoveli και φαγητό', s: 'sveti', x: 'Khinkali και khachapuri πριν τον δρόμο.' },
    { k: 'move', tm: '15:30', t: 'Δρόμος για Γκουνταούρι', s: 'gud', ic: 'car', dur: '~2 ώρες', x: 'Οδηγεί ο πιο ξεκούραστος.', tips: ['Οδηγεί ο πιο ξεκούραστος, οι υπόλοιποι κοιμούνται.', 'Ελέγξτε τον δρόμο στο georoad.gov.ge πριν ξεκινήσετε.', 'Βάλτε βενζίνη στην Τιφλίδα ή στη Μτσχέτα.'] },
    { k: 'stop', tm: '17:45', t: 'Κατάλυμα και εξοπλισμός', s: 'rent', x: 'Πάρτε τα boards από απόψε.' }
  ]},
  { id: 'wed', s: 'Τε', num: 3, d: 'Τετάρτη 3 Φεβρουαρίου', t: 'Πρώτη μέρα στο χιόνι', img: 'wGud13', tz: '+04:00', date: '2027-02-03',
    sum: 'Παίρνουμε τριήμερη κάρτα, ζεσταινόμαστε σε εύκολες πίστες και μαθαίνουμε το βουνό.', facts: [['board', 'Όλη μέρα board'], ['home', 'ως ~3.280 μ.'], ['euro', 'Κάρτα 3 ημερών 305 GEL']], items: [
    { k: 'stop', tm: '09:30', t: 'Κάρτα λιφτ', s: 'gud', x: 'Πάρτε την τριήμερη, βγαίνει φθηνότερη.' },
    { k: 'board', tm: '10:00', t: 'Snowboard', s: 'gud', x: 'Ζέσταμα σε εύκολες πίστες, μετά ό,τι θέλει η παρέα.', ic: 'board', dur: 'ως τις 17:00' },
    { k: 'rest', tm: '17:00', t: 'Ξεκούραση και δείπνο', x: 'Πίσω στο κατάλυμα.', ic: 'bed' }
  ]},
  { id: 'thu', s: 'Πε', num: 4, d: 'Πέμπτη 4 Φεβρουαρίου', t: 'Η μεγάλη μέρα', img: 'wTurn', tz: '+04:00', date: '2027-02-04',
    sum: 'Μέρα χωρίς πρόγραμμα, επίτηδες. Εδώ χωράνε paragliding, freeride, jacuzzi και το καλύτερο βράδυ.', facts: [['board', 'Όλη μέρα board'], ['star', 'Χώρος για έξτρα'], ['moon', 'Το βράδυ για πάρτι']], items: [
    { k: 'board', tm: '10:00', t: 'Snowboard', s: 'gud', x: 'Ή ένα από τα extreme, αν ψηθείτε.', ic: 'board', dur: 'ως τις 17:00' },
    { k: 'rest', tm: '17:00', t: 'Ξεκούραση και δείπνο', x: 'Πίσω στο κατάλυμα.', ic: 'bed' }
  ]},
  { id: 'fri', s: 'Πα', num: 5, d: 'Παρασκευή 5 Φεβρουαρίου', t: 'Τελευταίες κατεβασιές', img: 'wGud25', tz: '+04:00', date: '2027-02-05',
    sum: 'Τρίτη και τελευταία μέρα στην πίστα. Το βράδυ επιστρέφουμε τα boards και κοιμόμαστε νωρίς.', facts: [['board', 'Όλη μέρα board'], ['bag', 'Βαλίτσες από το βράδυ']], items: [
    { k: 'board', tm: '10:00', t: 'Snowboard', s: 'gud', x: 'Ό,τι δεν προλάβατε τις δύο πρώτες μέρες.', ic: 'board', dur: 'ως τις 17:00' },
    { k: 'stop', tm: '17:00', t: 'Επιστροφή εξοπλισμού', s: 'rent', x: 'Φορτώστε το αυτοκίνητο από απόψε.', tips: ['Το Σάββατο φεύγετε 06:00: έτοιμες βαλίτσες και ξυπνητήρια από το βράδυ.'] }
  ]},
  { id: 'sat', s: 'Σα', num: 6, d: 'Σάββατο 6 Φεβρουαρίου', t: 'Diamond Bridge και αντίο', img: 'skybike', tz: '+04:00', date: '2027-02-06',
    sum: 'Φεύγουμε χαράματα για τη γυάλινη γέφυρα στο Dashbashi. Το απόγευμα Τιφλίδα, τελευταίο δείπνο και λεωφορείο για το αεροδρόμιο.', facts: [['car', '~6 ώρες οδήγηση συνολικά'], ['warn', 'Η γέφυρα κλείνει με χιόνι'], ['bus', 'Λεωφορείο 23:00']], items: [
    { k: 'move', tm: '06:00', t: 'Δρόμος για Dashbashi', ic: 'car', dur: '4–4,5 ώρες', x: 'Χαράματα, με πάγο στην αρχή.', tips: ['Ελέγξτε τον δρόμο στο georoad.gov.ge.', 'Νωρίς το πρωί έχει πάγο: αργά και με αλυσίδες αν χρειαστεί.', 'Πριν φύγετε, μάθετε αν η γέφυρα είναι ανοιχτή.'] },
    { k: 'stop', tm: '10:30', t: 'Diamond Bridge', s: 'bridgeD', x: 'Γυάλινη γέφυρα πάνω από το φαράγγι.' },
    { k: 'stop', tm: '12:00', t: 'Άγιος Γεώργιος', s: 'stg', x: 'Λίγο περπάτημα, η καλύτερη θέα.' },
    { k: 'stop', tm: '13:00', t: 'Καταρράκτης και φαγητό', s: 'fall', x: 'Μόνο αν ο δρόμος είναι καθαρός.' },
    { k: 'move', tm: '15:30', t: 'Δρόμος για Τιφλίδα', ic: 'car', dur: '~2 ώρες' },
    { k: 'stop', tm: '18:30', t: 'Παράδοση αυτοκινήτου', s: 'car', x: 'Βαλίτσες στο locker για λίγες ώρες.' },
    { k: 'stop', tm: '19:30', t: 'Τελευταίο δείπνο', s: 'peace', x: 'Η γέφυρα με τα φώτα και τραπέζι.' },
    { k: 'stop', tm: '22:15', t: 'Στάση λεωφορείου', s: 'bus', x: '45 λεπτά νωρίτερα, με τις βαλίτσες.' },
    { k: 'move', tm: '23:00', t: 'Λεωφορείο για αεροδρόμιο', s: 'kut', ic: 'bus', dur: '~4 ώρες', x: 'Άφιξη περίπου 03:00.' }
  ]},
  { id: 'sun', s: 'Κυ', num: 7, d: 'Κυριακή 7 Φεβρουαρίου', t: 'Σπίτι', img: 'wHoliday', tz: '+04:00', date: '2027-02-07',
    sum: 'Πρωινή πτήση. Στις 07:45 ώρα Ελλάδας είμαστε Θεσσαλονίκη.', facts: [['plane', '~3 ώρες πτήση'], ['id', 'Check-in στο γκισέ']], items: [
    { k: 'move', tm: '06:55', t: 'Πτήση για Θεσσαλονίκη', s: 'kut', ic: 'plane', dur: '~3 ώρες', x: 'Περάστε πρώτα από το γκισέ check-in.' },
    { k: 'stop', tm: '07:45', gr: true, t: 'Προσγείωση στη Θεσσαλονίκη', x: 'Ώρα Ελλάδας.', ic: 'plane' }
  ]}
];
const DAYOF = Object.fromEntries(DAYS.map(d => [d.id, d]));

/* Υψομετρική γραμμή: x = μέρα × 100, δεύτερος αριθμός = μέτρα (κατά προσέγγιση) */
const ELEV = [[0,10],[62,10],[104,50],[128,300],[142,450],[160,450],[172,650],[182,620],[190,900],[204,2200],[222,2950],[232,2650],[250,3280],[266,2600],[280,2850],[300,2200],[322,2900],[334,2600],[350,3280],[368,2550],[382,2800],[400,2200],[420,2950],[433,2650],[450,3280],[468,2500],[482,2700],[500,2200],[514,900],[526,500],[546,1500],[562,1450],[580,450],[604,450],[622,50],[655,50],[690,10],[700,10]];

/* ============ ΙΔΕΕΣ ============ */
const CATS = { extreme: 'Extreme', night: 'Βράδυ και πάρτι', chill: 'Χαλαρά και θέα', food: 'Φαγητό και ποτό' };
const EXTRAS = [
  { id: 'para', cat: 'extreme', d: 'thu', tm: '12:00', n: 'Paragliding', g: 389, s: 'para', x: 'Πτήση 349 GEL συν 40 GEL λιφτ.' },
  { id: 'free', cat: 'extreme', d: 'thu', tm: '10:00', n: 'Freeride με οδηγό', g: 220, s: 'free', x: 'Μισή μέρα εκτός πίστας με οδηγό.' },
  { id: 'heli', cat: 'extreme', d: 'thu', tm: '09:00', n: 'Heli-ski', g: null, s: 'heli', x: 'Για όσους θέλουν το απόλυτο. Ρωτήστε τιμή.' },
  { id: 'snowS', cat: 'extreme', d: 'wed', tm: '17:00', n: 'Snowmobile, σύντομη βόλτα', g: 75, s: 'snow', x: '149 GEL ανά μηχάνημα, δύο άτομα σε κάθε ένα.' },
  { id: 'snowL', cat: 'extreme', d: 'fri', tm: '16:30', n: 'Snowmobile, διαδρομή 6 km', g: 150, s: 'snow', x: '299 GEL ανά μηχάνημα, δύο άτομα σε κάθε ένα.' },
  { id: 'nightski', cat: 'extreme', d: 'fri', tm: '20:00', n: 'Νυχτερινό snowboard', g: 80, s: 'gud', x: 'Φωτισμένη πίστα 20:00–22:00 τις προηγούμενες σεζόν. Ρωτήστε αν ισχύει φέτος.' },
  { id: 'skybike', cat: 'extreme', d: 'sat', tm: '11:00', n: 'Sky bike', g: 120, s: 'bridgeD', x: 'Ποδήλατο πάνω σε συρματόσχοινο, 280 μέτρα πάνω από το φαράγγι.' },
  { id: 'swing', cat: 'extreme', d: 'sat', tm: '11:30', n: 'Giant Swing', g: 35, s: 'bridgeD', x: 'Τεράστια κούνια στην άκρη του φαραγγιού.' },

  { id: 'apres', cat: 'night', d: 'wed', tm: '15:30', n: 'Après-ski στην πίστα', g: 30, est: true, s: 'apres', x: 'Ποτό με θέα όσο κλείνουν τα λιφτ.' },
  { id: 'oldmonkey', cat: 'night', d: 'wed', tm: '21:00', n: 'Old Monkey, ζωντανό rock', g: 30, est: true, s: 'oldmonkey', x: 'Χαλαρό πρώτο βράδυ με live μουσική.' },
  { id: 'snowtime', cat: 'night', d: 'wed', tm: '22:30', n: 'Snow Time και Eskimos', g: 40, est: true, s: 'snowtime', x: 'DJ sets στο New Gudauri.' },
  { id: 'blackdog', cat: 'night', d: 'thu', tm: '21:30', n: 'Πάρτι στο Black Dog', g: 40, est: true, s: 'blackdog', x: 'Το μεγάλο βράδυ: η Πέμπτη, γιατί την Παρασκευή κοιμάστε νωρίς για τις 06:00.' },
  { id: 'canudos', cat: 'night', d: 'thu', tm: '23:59', n: 'Canudos, μετά τα μεσάνυχτα', g: 40, est: true, s: 'canudos', x: 'Για όσους αντέχουν μετά το Black Dog.' },
  { id: 'fabrika', cat: 'night', d: 'sat', tm: '20:00', n: 'Ποτό στη Fabrika', g: 30, est: true, s: 'fabrika', x: 'Αυλή με μπαρ, κοντά στη στάση του λεωφορείου.' },

  { id: 'friendship', cat: 'chill', d: 'wed', tm: '16:30', n: 'Ηλιοβασίλεμα στο Μνημείο Φιλίας', g: 0, s: 'friendship', x: 'Λίγα λεπτά με το αμάξι, φωτογραφίες πάνω από το φαράγγι.' },
  { id: 'kobicab', cat: 'chill', d: 'wed', tm: '13:00', n: 'Τελεφερίκ προς Kobi', g: null, s: 'kobicab', x: 'Βόλτα πάνω από το πέρασμα Jvari.' },
  { id: 'tubing', cat: 'chill', d: 'thu', tm: '16:30', n: 'Tubing και έλκηθρο', g: null, s: 'tubing', x: 'Χαβαλές για το τέλος της μέρας.' },
  { id: 'spa', cat: 'chill', d: 'thu', tm: '18:00', n: 'Jacuzzi και σάουνα', g: 100, s: 'spa', x: 'Ιδιωτικός χώρος για όλη την παρέα, μία ώρα.' },
  { id: 'skating', cat: 'chill', d: 'wed', tm: '19:30', n: 'Παγοδρόμιο', g: null, s: 'skating', x: 'Μισή ώρα μετά το δείπνο.' },
  { id: 'snowshoe', cat: 'chill', d: 'fri', tm: '10:00', n: 'Χιονοπέδιλα στην Khada (αν κλείσουν τα λιφτ)', g: null, s: 'snowshoe', x: 'Εναλλακτική για μέρα με πολύ αέρα.' },
  { id: 'narikala', cat: 'chill', d: 'tue', tm: '09:45', n: 'Τελεφερίκ Ναρικάλα', g: 5, s: 'narikala', x: 'Δίπλα στη Γέφυρα της Ειρήνης, θέα σε όλη την πόλη.' },
  { id: 'ananuri', cat: 'chill', d: 'tue', tm: '16:15', n: 'Στάση στο Ανανούρι', g: 0, s: 'ananuri', x: 'Μόνο αν φύγετε από τη Μτσχέτα πριν τις 15:30.' },
  { id: 'mtats', cat: 'chill', d: 'sat', tm: '19:00', n: 'Νυχτερινή θέα από Mtatsminda', g: 26, s: 'mtats', x: 'Εναλλακτική για το τελευταίο βράδυ.' },
  { id: 'sulfur', cat: 'chill', d: 'sat', tm: '20:30', n: 'Θειούχα λουτρά', g: 45, s: 'sulfur', x: 'Ζεστό νερό πριν το λεωφορείο. Ιδιωτικό δωμάτιο μοιρασμένο σε 4.' },

  { id: 'pasanauri', cat: 'food', d: 'tue', tm: '16:00', n: 'Khinkali στο Pasanauri', g: 30, est: true, s: 'pasanauri', x: 'Το χωριό του khinkali, πάνω στον δρόμο.' },
  { id: 'winebar', cat: 'food', d: 'sat', tm: '20:45', n: 'Κρασί από πιθάρι', g: 25, est: true, s: 'winebar', x: 'Δύο ποτήρια σε wine bar της Παλιάς Πόλης.' }
];

const COSTS = [
  { n: 'Λεωφορείο, πηγαινέλα', v: 60, c: 60, x: '30 GEL κάθε διαδρομή' },
  { n: 'Locker', v: 40, c: 20, x: 'Οικονομικό: μόνο την Τρίτη' },
  { n: 'Αυτοκίνητο 4x4, 5 μέρες', v: 140, c: 88, x: 'Μερίδιο στα 4, εκτίμηση 40 ή 25 € τη μέρα' },
  { n: 'Βενζίνη', v: 58, c: 58, x: 'Μερίδιο, εκτίμηση για 700 km' },
  { n: 'Κάρτα λιφτ, 3 μέρες', v: 305, c: 305, x: 'Τιμή 2026/27' },
  { n: 'Board και μπότες, 3 μέρες', v: 210, c: 195, x: 'Sundance 70 ή Gudauri School 65 τη μέρα' },
  { n: 'Φαγητό και καφέδες', v: 350, c: 250, x: 'Εκτίμηση 70 ή 50 GEL τη μέρα' },
  { n: 'Diamond Bridge', v: 79, c: 59, x: 'Οι πηγές λένε 59 ή 79' }
];
const OUTFIT = { n: 'Μπουφάν, παντελόνι, μάσκα', v: 90 };

const PHONES = [
  ['Έκτακτη ανάγκη', 'Ασθενοφόρο, αστυνομία, πυροσβεστική', '112', 'sos'],
  ['Πρεσβεία Ελλάδας, Τιφλίδα', 'Και εκτός ωραρίου για έκτακτα', '+995322914970', ''],
  ['Προξενείο Ελλάδας', 'Χαμένο διαβατήριο, νομικά', '+995322938981', ''],
  ['Οδική κατάσταση', 'Ανοιχτοί και κλειστοί δρόμοι', '+995322313076', ''],
  ['Georgian Bus', 'Λεωφορείο αεροδρομίου', '+995322806060', ''],
  ['Smartcase', 'Locker', '+995599473232', ''],
  ['Sundance', 'Εξοπλισμός, και WhatsApp', '+995599364647', ''],
  ['SkyAtlantida', 'Paragliding και snowmobile', '+995597699922', ''],
  ['Chreli Abano', 'Θειούχα λουτρά', '+995322930093', '']
];
const CHECK = [
  ['Έγγραφα', ['Ταυτότητα νέου τύπου σε ισχύ (η παλιά μπλε δεν ισχύει πια για ταξίδια)', 'Ασφάλεια υγείας και ατυχήματος στα αγγλικά', 'Δίπλωμα οδήγησης, ιδανικά και διεθνές', 'Κάρτα και 150–200 GEL μετρητά']],
  ['Βαλίτσα', ['Κράνος και γάντια', 'Ισοθερμικά, fleece, χοντρές κάλτσες', 'Γυαλιά ηλίου και αντηλιακό', 'Μαγιό, σαγιονάρες', 'Μακρύ παντελόνι για τις εκκλησίες', 'Powerbank και καλώδιο αυτοκινήτου']],
  ['Πριν φύγουμε', ['Ασφάλεια που γράφει snowboard εκτός πίστας, paragliding, snowmobile', 'Αυτοκίνητο 4x4 κλεισμένο', 'Εισιτήρια λεωφορείου και για τις δύο διαδρομές', 'Ψηφοφορία για τα έξτρα', 'Offline χάρτες Google για Τιφλίδα και Γκουνταούρι', 'eSIM ή roaming']]
];


/* Η ιστορία του ταξιδιού, σε διαφάνειες */
const STORY = [
  { img: 'wUns', pos: '35% 50%', h: 'Επτά μέρες στον Καύκασο', p: 'Τέσσερις φίλοι, ένα 4x4 και χιόνι ως τα 3.280 μέτρα. Δες σε ένα λεπτό τι θα κάνουμε.' },
  { img: 'wWizz', pos: '72% 50%', day: 'mon', h: 'Δευτέρα βράδυ πετάμε', p: 'Θεσσαλονίκη 21:45, Κουταΐσι 02:20. Από εκεί λεωφορείο για Τιφλίδα, με ύπνο στη διαδρομή.' },
  { img: 'wKura', pos: '38% 50%', day: 'tue', h: 'Ξυπνάμε στην Τιφλίδα', p: 'Παλιά πόλη, καφές, Γέφυρα της Ειρήνης. Μετά παίρνουμε αμάξι.' },
  { img: 'ananuri', pos: '62% 50%', day: 'tue', h: 'Μοναστήρια και κάστρα', p: 'Τζβάρι και Svetitskhoveli στον δρόμο για το βουνό. Το βράδυ είμαστε στο Γκουνταούρι.' },
  { img: 'wPowder', pos: '58% 50%', day: 'wed', h: 'Τρεις μέρες snowboard', p: 'Τετάρτη, Πέμπτη, Παρασκευή. Πλατιές πίστες και πολύ βουνό εκτός πίστας.' },
  { img: 'para1', pos: '40% 50%', day: 'thu', h: 'Και μετά την πίστα;', p: 'Paragliding, snowmobile, jacuzzi, πάρτι στο New Gudauri. Τα διαλέγουμε μαζί.' },
  { img: 'skybike', pos: '50% 40%', day: 'sat', h: 'Φινάλε πάνω από το φαράγγι', p: 'Σάββατο στη γυάλινη Diamond Bridge και με sky bike, αν το λέει η καρδιά σου.' },
  { img: 'wHoliday', pos: '30% 50%', h: 'Εσύ τι ψήνεσαι να κάνεις;', p: 'Πέρασε τις ιδέες μία μία και στείλε στην παρέα τι διάλεξες.', end: true }
];

/* Σύνολα στον χάρτη */
const MAPSETS = {
  all: ['Όλο το ταξίδι', ['kut', 'old', 'jvari', 'ananuri', 'gud', 'bridgeD']],
  tue: ['Τρίτη', ['bus', 'locker', 'old', 'peace', 'car', 'sameba', 'chron', 'jvari', 'sveti', 'gud']],
  sat: ['Σάββατο', ['gud', 'bridgeD', 'stg', 'fall', 'car', 'peace', 'bus']],
  mount: ['Στο βουνό', ['gud', 'rent', 'para', 'free', 'snow', 'heli', 'spa', 'friendship', 'kobicab', 'tubing', 'skating', 'snowshoe']],
  night: ['Βράδυ στο βουνό', ['apres', 'oldmonkey', 'snowtime', 'blackdog', 'canudos', 'spa']],
  city: ['Ιδέες στην Τιφλίδα', ['narikala', 'fabrika', 'winebar', 'mtats', 'sulfur', 'peace']]
};

/* ============ ΕΙΚΟΝΙΔΙΑ ============ */
const IC = {
  nav: '<svg viewBox="0 0 24 24"><path d="M12 2.5 19 20l-7-3.5L5 20 12 2.5Z"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 1 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>',
  call: '<svg viewBox="0 0 24 24"><path d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.9 20 4 13.1 3.5 5.6A1.5 1.5 0 0 1 5 4Z"/></svg>',
  web: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.4 3.6 5.2 3.6 8.5s-1.1 6.1-3.6 8.5c-2.5-2.4-3.6-5.2-3.6-8.5S9.5 5.9 12 3.5Z"/></svg>',
  chev: '<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  plane: '<svg viewBox="0 0 24 24"><path d="M10.5 3.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5V9l7.5 4.5V16l-7.5-2.3V18l2.5 2v1.5L12 20.5l-4 1V20l2.5-2v-4.3L3 16v-2.5L10.5 9V3.5Z"/></svg>',
  bus: '<svg viewBox="0 0 24 24"><rect x="4.5" y="3" width="15" height="15" rx="3"/><path d="M4.5 11h15M8 18v2.5M16 18v2.5"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><rect x="5" y="7" width="14" height="13" rx="2.5"/><path d="M9 7V4.5h6V7M9 11v5M15 11v5"/></svg>',
  car: '<svg viewBox="0 0 24 24"><path d="M4 16.5V12l2-5h12l2 5v4.5H4Z"/><path d="M4 12h16"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/></svg>',
  church: '<svg viewBox="0 0 24 24"><path d="M12 2v4M10 4h4M6 21V11l6-5 6 5v10M10 21v-5h4v5M3 21h18"/></svg>',
  music: '<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></svg>',
  cam: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8.5 6 10 3.5h4L15.5 6"/></svg>',
  bed: '<svg viewBox="0 0 24 24"><path d="M3 18V7M3 14h18v4M21 14v-2.5a3 3 0 0 0-3-3h-7V14"/><circle cx="7" cy="11" r="1.8"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="m2.5 19 6.2-10.5 3.6 5.6 2.2-3.2L21.5 19Z"/><circle cx="17" cy="6" r="1.8"/></svg>',
  days: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  map: '<svg viewBox="0 0 24 24"><path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Zm0 0v14m6-12v14"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4l-5.3 3 1.2-6-4.5-4.1 6-.7L12 3Z"/></svg>',
  more: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>',
  euro: '<svg viewBox="0 0 24 24"><path d="M18 6.5a7 7 0 1 0 0 11M4 10.5h9M4 13.5h9"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="currentColor"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M12 15V3.5M7.5 7.5 12 3l4.5 4.5M5 12v7.5h14V12"/></svg>',
  id: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.6-1.5 1.7-2 3-2s2.4.5 3 2M14 10h4M14 13.5h4"/></svg>',
  food: '<svg viewBox="0 0 24 24"><path d="M7 3v7a2 2 0 0 1-4 0V3M5 12v9M17 21v-7h-3c0-6 1-10 3-11v18Z"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/></svg>',
  board: '<svg viewBox="0 0 24 24"><path d="M4.2 17.2 17.2 4.2a2 2 0 0 1 2.8 2.8L7 20a2 2 0 0 1-2.8-2.8ZM9 11l4 4M12.5 7.5l4 4"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></svg>',
  rise: '<svg viewBox="0 0 24 24"><path d="M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M12 4v4M4.5 10l1.7 1.5M19.5 10l-1.7 1.5"/></svg>',
  warn: '<svg viewBox="0 0 24 24"><path d="M12 4 2.8 19.5h18.4L12 4ZM12 10v4.5M12 17v.2"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 21a6 6 0 0 0 6-6c0-4-3.5-5.5-4-11-3 1.5-4.5 4.5-4 7.5-1-.5-1.7-1.5-1.8-2.5C6.8 10.5 6 12.7 6 15a6 6 0 0 0 6 6Z"/></svg>'
};
