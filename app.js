'use strict';
const RATE = 2.8; // GEL ανά €
const $ = (s, r = document) => r.querySelector(s);
const enc = encodeURIComponent;
const eur = g => Math.round(g / RATE);
const money = (g, est) => g == null ? 'Ρωτήστε τιμή' : g ? `${est ? '~' : ''}${Math.round(g)} GEL <i>~${eur(g)} €</i>` : 'Δωρεάν';
const mapOpen = q => `https://www.google.com/maps/search/?api=1&query=${enc(q)}`;
const mapDir = q => `https://www.google.com/maps/dir/?api=1&destination=${enc(q)}&travelmode=driving`;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- ΣΗΜΕΙΑ ---------- */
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
  old: { n: 'Παλιά Τιφλίδα', r: 'TBS', q: 'Abanotubani Tbilisi', img: 'cliff',
    t: 'Ξύλινα μπαλκόνια πάνω στον βράχο, οι τρούλοι των λουτρών, στενά σοκάκια που ανεβαίνουν στο φρούριο Ναρικάλα.',
    tips: ['Το πρωί είναι άδεια και έχει το καλύτερο φως για φωτογραφίες.', 'Αποφύγετε τα εστιατόρια της οδού Shardeni: ακριβά και τουριστικά.', 'Το τελεφερίκ στη Ναρικάλα ξεκινάει από το πάρκο Rike, δίπλα στη Γέφυρα της Ειρήνης.'] },
  peace: { n: 'Γέφυρα της Ειρήνης', r: 'TBS', q: 'Bridge of Peace Tbilisi', img: 'bridge',
    t: 'Γυάλινη πεζογέφυρα πάνω από τον Κούρα, ανάμεσα στην Παλιά Πόλη και το πάρκο Rike.',
    tips: ['Το βράδυ ανάβουν χιλιάδες LED: αξίζει και δεύτερη φορά το Σάββατο.', 'Για φωτογραφία με τη γέφυρα και την Παλιά Πόλη, σταθείτε στην όχθη του πάρκου Rike.'] },
  car: { n: 'Αυτοκίνητο 4x4 (Geolander)', r: 'TBS', q: 'Geolander car rental Tbilisi', ic: 'car',
    t: 'Subaru Forester ή Mitsubishi Outlander 4x4 από 20–29 € τη μέρα, χειμερινά λάστιχα μέσα στην τιμή.',
    tips: ['Ζητήστε γραπτά: χώρο για 4 βαλίτσες των 20 κιλών, αλυσίδες, άδεια για Γκουνταούρι και Τσάλκα.', 'Κανονίστε παράδοση Σάββατο βράδυ, όσο πιο αργά γίνεται.', 'Φωτογραφίστε το αυτοκίνητο γύρω-γύρω πριν φύγετε.', 'Μηδέν αλκοόλ για όποιον οδηγεί.'],
    site: 'https://geo-lander.com/' },
  sameba: { n: 'Καθεδρικός Αγίας Τριάδας', r: 'TBS', q: 'Holy Trinity Cathedral of Tbilisi Sameba', img: 'sameba',
    t: 'Ο μεγαλύτερος ναός της Γεωργίας, σε λόφο πάνω από την πόλη. Τον λένε Sameba.',
    tips: ['Μακρύ παντελόνι για όλους. Οι γυναίκες καλύπτουν το κεφάλι (υπάρχουν μαντίλια στην είσοδο).', 'Πάρκινγκ ακριβώς έξω από τον περίβολο.'] },
  chron: { n: 'Chronicle of Georgia', r: 'TBS', q: 'Chronicle of Georgia monument Tbilisi', img: 'chron',
    t: 'Τεράστιοι πέτρινοι πύργοι με ανάγλυφα από τη γεωργιανή ιστορία, με θέα στη Θάλασσα της Τιφλίδας.',
    tips: ['Είναι 20 λεπτά έξω από το κέντρο: μόνο με αυτοκίνητο.', 'Δωρεάν και πάντα ανοιχτό.', 'Φυσάει πολύ, έχετε ζεστά ρούχα πρόχειρα.'] },
  sulfur: { n: 'Θειούχα λουτρά Chreli Abano', r: 'TBS', q: 'Chreli Abano Tbilisi', img: 'bath',
    t: 'Ιδιωτικό δωμάτιο με ζεστό θειούχο νερό για όλη την παρέα, 130–200 GEL την ώρα.',
    tips: ['Κλείστε από πριν με τηλέφωνο, ειδικά για Σάββατο βράδυ.', 'Μαγιό και σαγιονάρες μαζί σας. Πετσέτες δίνουν.', 'Το νερό μυρίζει θειάφι: είναι φυσιολογικό.'],
    phone: '+995322930093' },
  jvari: { n: 'Μονή Τζβάρι', r: 'MTS', q: 'Jvari Monastery Mtskheta', img: 'jvari',
    t: 'Εκκλησία του 6ου αιώνα πάνω σε λόφο, με θέα στη συμβολή δύο ποταμών και στη Μτσχέτα.',
    tips: ['Μισή ώρα αρκεί.', 'Ο δρόμος ανεβαίνει ως την πόρτα, με πάρκινγκ.', 'Ίδιοι κανόνες ντυσίματος με τη Sameba.'] },
  sveti: { n: 'Καθεδρικός Svetitskhoveli', r: 'MTS', q: 'Svetitskhoveli Cathedral Mtskheta', img: 'sveti',
    t: 'Μνημείο UNESCO στην παλιά πρωτεύουσα Μτσχέτα, με πεζόδρομο από καφέ και ταβέρνες γύρω.',
    tips: ['Φάτε εδώ πριν τον δρόμο για το βουνό: khinkali και khachapuri.', 'Από εδώ ως το Γκουνταούρι είναι περίπου 2 ώρες.'] },
  ananuri: { n: 'Φρούριο Ανανούρι', r: 'ANA', q: 'Ananuri Fortress', img: 'ananuri',
    t: 'Φρούριο με δύο εκκλησίες πάνω από τη λίμνη Zhinvali, ακριβώς στον δρόμο για το Γκουνταούρι.',
    tips: ['Δωρεάν στάση 20–30 λεπτών.', 'Αξίζει μόνο με φως: αν περάσει η ώρα, κρατήστε το για το Σάββατο (Plan B).'] },
  gud: { n: 'Χιονοδρομικό Γκουνταούρι', r: 'GUD', q: 'Gudauri Ski Resort', img: 'gud_pano', g: 305,
    t: 'Στα 2.200–3.300 μέτρα, με πλατιές πίστες και πολύ off-piste. Τριήμερη κάρτα 305 GEL (2026/27).',
    tips: ['Η τριήμερη βγαίνει φθηνότερη από 3 ημερήσιες (3 × 120 = 360 GEL).', 'Το πρωί η ορατότητα είναι συνήθως καλύτερη, το απόγευμα σηκώνει αέρα.', 'Δυνατός ήλιος στο υψόμετρο: αντηλιακό και μάσκα και με συννεφιά.', 'Αν κλείσουν τα πάνω λιφτ από αέρα, οι χαμηλές πίστες μένουν συνήθως ανοιχτές.'],
    site: 'https://gudauri.com/' },
  rent: { n: 'Εξοπλισμός Sundance', r: 'GUD', q: 'Sundance Ski Rental Gudauri', img: 'piste', imgNote: 'Ενδεικτική φωτογραφία',
    t: 'Redco Loft 2, New Gudauri. Snowboard και μπότες 70 GEL τη μέρα. Μπουφάν, παντελόνι, μάσκα 10 GEL το καθένα.',
    tips: ['Στείλτε WhatsApp από πριν με νούμερο παπουτσιού, ύψος και βάρος.', 'Περάστε το βράδυ της Τρίτης, ώστε την Τετάρτη να ανεβείτε κατευθείαν.', 'Φθηνότερη εναλλακτική: Gudauri School, 65 GEL board και μπότες.'],
    phone: '+995599364647', site: 'https://sundanceski.ge/' },
  spa: { n: 'GoodAura Spa', r: 'GUD', q: 'GoodAura Spa Gudauri', img: 'peaks', imgNote: 'Ενδεικτική φωτογραφία',
    t: 'Ιδιωτικός χώρος με jacuzzi και σάουνα για 4–7 άτομα, 400 GEL την ώρα.',
    tips: ['Μοιρασμένο σε 4 βγαίνει 100 GEL ο καθένας.', 'Κλείστε 1–2 μέρες πριν.', 'Χωρίς αλκοόλ πριν από τη σάουνα.'] },
  para: { n: 'Paragliding', r: 'GUD', q: 'Gudauri paragliding', img: 'para2',
    t: 'Tandem πτήση με πιστοποιημένο πιλότο πάνω από τις πίστες και το φαράγγι. Από 349 GEL, συν 40 GEL το λιφτ.',
    tips: ['Πετάνε μόνο με ήπιο άνεμο: κλείστε για Πέμπτη και κρατήστε Τετάρτη ή Παρασκευή εφεδρεία.', 'Βίντεο από GoPro συνήθως κοστίζει έξτρα.', 'Η ασφάλειά σας πρέπει να γράφει ρητά paragliding.'],
    phone: '+995597699922', site: 'https://georgiaparagliding.com/paragliding-gudauri/' },
  snow: { n: 'Snowmobile', r: 'GUD', q: 'Gudauri snowmobile', img: 'lift', imgNote: 'Ενδεικτική φωτογραφία',
    t: 'Τιμή ανά μηχάνημα με δύο άτομα (έως 130 κιλά μαζί). Σύντομη βόλτα 149 GEL, διαδρομή 6 km 299 GEL.',
    tips: ['Δύο μηχανήματα για την παρέα των 4.', 'Δίπλωμα αυτοκινήτου μαζί σας.', 'Καλύτερα το απόγευμα, μετά το board.'],
    phone: '+995597699922', site: 'https://skyatlantida.com/snowmobiling-in-gudauri/' },
  free: { n: 'Freeride με οδηγό', r: 'GUD', q: 'Gudauri freeride guide', img: 'para1', imgNote: 'Ενδεικτική φωτογραφία',
    t: 'Βουνό εκτός πίστας με τοπικό οδηγό, συνήθως στην κοιλάδα Kobi. Από 220 GEL το άτομο.',
    tips: ['Ο οδηγός δίνει εξοπλισμό χιονοστιβάδας (beacon, φτυάρι, sonda).', 'Ζητήστε τιμή για παρέα 4: βγαίνει φθηνότερα.', 'Η ασφάλεια πρέπει να καλύπτει εκτός πίστας.'],
    site: 'https://bord.ge/en/activity/freeride-kobi-valley.html' },
  bridgeD: { n: 'Diamond Bridge', r: 'DASH', q: 'Diamond Bridge Dashbashi Tsalka', img: 'skybike', imgNote: 'Το sky bike, με τη γέφυρα πίσω',
    t: 'Γυάλινη γέφυρα 240 μέτρων, 280 μέτρα πάνω από το φαράγγι Dashbashi. Είσοδος 59–79 GEL (οι πηγές διαφωνούν).',
    tips: ['Ανοίγει 10:00.', 'Κλείνει με χιόνι, δυνατή βροχή ή ομίχλη: μάθετε αν είναι ανοιχτό πριν φύγετε από το Γκουνταούρι.', 'Αν είναι κλειστό, πάτε στο Plan B (Ανανούρι, Μτσχέτα, Τιφλίδα).'] },
  stg: { n: 'Άγιος Γεώργιος Dashbashi', r: 'DASH', q: 'Dashbashi Tsalka St George church', ic: 'church',
    t: 'Πέτρινη εκκλησία του 10ου αιώνα στην άκρη του φαραγγιού, με την καλύτερη θέα στη γέφυρα.',
    tips: ['Περίπου 1 km με τα πόδια από την πύλη της γέφυρας.', 'Μπότες με καλό πάτημα: το μονοπάτι παγώνει.'] },
  fall: { n: 'Καταρράκτης Bestasheni', r: 'DASH', q: 'Bestasheni waterfall Tsalka', img: 'fall', imgNote: 'Ενδεικτική φωτογραφία',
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

/* ---------- ΠΡΟΓΡΑΜΜΑ ---------- */
const DAYS = [
  { id: 'mon', s: 'Δε', num: 1, d: 'Δευτέρα 1 Φεβρουαρίου', t: 'Πτήση για Γεωργία', img: 'gud_pano', tz: '+02:00', date: '2027-02-01', items: [
    { tm: '19:00', t: 'Αεροδρόμιο Θεσσαλονίκης', x: 'Check-in Wizz Air.', tips: ['Μία βαλίτσα 20 κιλών και ένα backpack ο καθένας.', 'Κράνος και γάντια στο backpack, για να μην πιάνουν βάρος.', 'Ταυτότητα νέου τύπου και ασφάλεια (στα αγγλικά) στο κινητό.'] },
    { tm: '21:45', t: 'Πτήση SKG → KUT', x: 'Άφιξη 02:20 ώρα Γεωργίας.', tips: ['Κοιμηθείτε στην πτήση: η Τρίτη είναι μεγάλη μέρα.'] }
  ]},
  { id: 'tue', s: 'Τρ', num: 2, d: 'Τρίτη 2 Φεβρουαρίου', t: 'Τιφλίδα και δρόμος για το βουνό', img: 'cliff', tz: '+04:00', date: '2027-02-02', items: [
    { tm: '02:20', t: 'Προσγείωση στο Κουταΐσι', s: 'kut' },
    { tm: '03:00', t: 'Λεωφορείο για Τιφλίδα', s: 'bus', x: 'Περίπου 4 ώρες. Ύπνος.' },
    { tm: '07:00', t: 'Βαλίτσες στο locker', s: 'locker', x: 'Περπατάτε ελεύθεροι για λίγες ώρες.' },
    { tm: '08:00', t: 'Βόλτα στην Παλιά Τιφλίδα', s: 'old', x: 'Καφές, πρωινό και φωτογραφίες.' },
    { tm: '09:30', t: 'Γέφυρα της Ειρήνης', s: 'peace' },
    { tm: '10:30', t: 'Βαλίτσες και αυτοκίνητο', s: 'car', x: 'Από εδώ και πέρα όλα με αμάξι.' },
    { tm: '11:15', t: 'Sameba', s: 'sameba' },
    { tm: '12:15', t: 'Chronicle of Georgia', s: 'chron' },
    { tm: '13:30', t: 'Μονή Τζβάρι', s: 'jvari' },
    { tm: '14:15', t: 'Svetitskhoveli και φαγητό', s: 'sveti' },
    { tm: '15:30', t: 'Δρόμος για Γκουνταούρι', s: 'gud', x: 'Περίπου 2 ώρες.', tips: ['Οδηγεί ο πιο ξεκούραστος, οι υπόλοιποι κοιμούνται.', 'Ελέγξτε τον δρόμο στο georoad.gov.ge πριν ξεκινήσετε.', 'Βάλτε βενζίνη στην Τιφλίδα ή στη Μτσχέτα.'] },
    { tm: '17:45', t: 'Κατάλυμα και εξοπλισμός', s: 'rent', x: 'Πάρτε τα boards από απόψε.' }
  ]},
  { id: 'wed', s: 'Τε', num: 3, d: 'Τετάρτη 3 Φεβρουαρίου', t: 'Snowboard, μέρα 1', img: 'piste', tz: '+04:00', date: '2027-02-03', items: [
    { tm: '09:30', t: 'Κάρτα λιφτ', s: 'gud', x: 'Πάρτε την τριήμερη.' },
    { tm: '10:00', t: 'Snowboard', s: 'gud', x: 'Ζέσταμα σε εύκολες πίστες, μετά ό,τι θέλει η παρέα.' },
    { tm: '17:00', t: 'Ξεκούραση και δείπνο', x: 'Πίσω στο κατάλυμα.' }
  ]},
  { id: 'thu', s: 'Πε', num: 4, d: 'Πέμπτη 4 Φεβρουαρίου', t: 'Snowboard, μέρα 2', img: 'peaks', tz: '+04:00', date: '2027-02-04', items: [
    { tm: '10:00', t: 'Snowboard', s: 'gud', x: 'Η μέρα με τα περισσότερα περιθώρια για έξτρα.' },
    { tm: '17:00', t: 'Ξεκούραση και δείπνο', x: 'Πίσω στο κατάλυμα.' }
  ]},
  { id: 'fri', s: 'Πα', num: 5, d: 'Παρασκευή 5 Φεβρουαρίου', t: 'Snowboard, μέρα 3', img: 'lift', tz: '+04:00', date: '2027-02-05', items: [
    { tm: '10:00', t: 'Snowboard', s: 'gud', x: 'Τελευταία μέρα στο βουνό.' },
    { tm: '17:00', t: 'Επιστροφή εξοπλισμού', s: 'rent', x: 'Φορτώστε το αυτοκίνητο από απόψε.', tips: ['Το Σάββατο φεύγετε 06:00: έτοιμες βαλίτσες και ξυπνητήρια από το βράδυ.'] }
  ]},
  { id: 'sat', s: 'Σα', num: 6, d: 'Σάββατο 6 Φεβρουαρίου', t: 'Diamond Bridge και αντίο', img: 'skybike', tz: '+04:00', date: '2027-02-06', items: [
    { tm: '06:00', t: 'Αναχώρηση από Γκουνταούρι', x: 'Περίπου 4–4,5 ώρες ως το Dashbashi.', tips: ['Ελέγξτε τον δρόμο στο georoad.gov.ge.', 'Νωρίς το πρωί έχει πάγο: αργά και με αλυσίδες αν χρειαστεί.', 'Πριν φύγετε, μάθετε αν η γέφυρα είναι ανοιχτή.'] },
    { tm: '10:30', t: 'Diamond Bridge', s: 'bridgeD' },
    { tm: '12:00', t: 'Άγιος Γεώργιος', s: 'stg' },
    { tm: '13:00', t: 'Καταρράκτης και φαγητό', s: 'fall' },
    { tm: '15:30', t: 'Δρόμος για Τιφλίδα', x: 'Περίπου 2 ώρες.' },
    { tm: '18:30', t: 'Παράδοση αυτοκινήτου', s: 'car', x: 'Βαλίτσες στο locker για λίγες ώρες.' },
    { tm: '19:30', t: 'Τελευταίο δείπνο', s: 'peace', x: 'Γέφυρα με φώτα και τραπέζι.' },
    { tm: '22:15', t: 'Στάση λεωφορείου', s: 'bus', x: '45 λεπτά νωρίτερα, με τις βαλίτσες.' },
    { tm: '23:00', t: 'Λεωφορείο για αεροδρόμιο', s: 'kut', x: 'Άφιξη περίπου 03:00.' }
  ]},
  { id: 'sun', s: 'Κυ', num: 7, d: 'Κυριακή 7 Φεβρουαρίου', t: 'Επιστροφή', img: 'adjar', tz: '+04:00', date: '2027-02-07', items: [
    { tm: '06:55', t: 'Πτήση KUT → SKG', s: 'kut' },
    { tm: '09:45', t: 'Θεσσαλονίκη', x: 'Προσγείωση 07:45 ώρα Ελλάδας.' }
  ]}
];

Object.assign(SPOTS, NEW_SPOTS);
const EXTRAS = EXTRAS_V3;
const DAYOF = Object.fromEntries(DAYS.map(d => [d.id, d]));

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

/* ---------- ΚΑΤΑΣΤΑΣΗ ---------- */
let S = { ex: {}, mode: 'normal', outfit: false, ck: {}, day: null };
try { Object.assign(S, JSON.parse(localStorage.getItem('g27') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('g27', JSON.stringify(S)); } catch (e) {} };
const exOn = () => EXTRAS.filter(e => S.ex[e.id]);
const dname = id => DAYOF[id].d.split(' ')[0];

/* ---------- ΕΙΚΟΝΙΔΙΑ ---------- */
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
  bed: '<svg viewBox="0 0 24 24"><path d="M3 18V7M3 14h18v4M21 14v-2.5a3 3 0 0 0-3-3h-7V14"/><circle cx="7" cy="11" r="1.8"/></svg>'
};

/* ---------- ΚΟΜΜΑΤΙΑ ---------- */
const actions = s => {
  let h = `<a class="act act-go" target="_blank" rel="noopener" href="${mapDir(s.q)}">${IC.nav}<span>Πλοήγηση</span></a>`;
  if (s.phone) h += `<a class="act act-call" href="tel:${s.phone}">${IC.call}<span>Κλήση</span></a>`;
  h += `<a class="act" target="_blank" rel="noopener" href="${mapOpen(s.q)}">${IC.pin}<span>Στον χάρτη</span></a>`;
  if (s.site) h += `<a class="act" target="_blank" rel="noopener" href="${s.site}">${IC.web}<span>Σελίδα</span></a>`;
  return `<div class="acts">${h}</div>`;
};
function hero(s, id) {
  const keys = (GAL[id] || (s.img ? [s.img] : [])).filter(Boolean);
  if (!keys.length) return `<figure class="hero hero-ic">${IC[s.ic] || IC.pin}</figure>`;
  const slides = keys.map((k, i) => `<div class="slide"><img src="${pic(k)}" alt="" ${i ? 'loading="lazy"' : ''} onerror="this.parentNode.classList.add('noimg')">${PHOTOS[k] ? `<small class="by">© ${PHOTOS[k].by}</small>` : ''}</div>`).join('');
  return `<figure class="hero"><div class="slides">${slides}</div>${keys.length > 1 ? `<div class="dots">${keys.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}${s.imgNote ? `<figcaption>${s.imgNote}</figcaption>` : ''}</figure>`;
}
const photoLinks = (id, s) => { const tag = TAGS[id] || 'georgia', q = enc(s.q);
  return `<div class="plinks">${IC.cam}<span>Περισσότερες φωτογραφίες:</span><a target="_blank" rel="noopener" href="https://www.instagram.com/explore/tags/${tag}/">Instagram</a><a target="_blank" rel="noopener" href="https://www.pinterest.com/search/pins/?q=${q}">Pinterest</a><a target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q=${q}">Google</a></div>`; };
const tipsList = arr => arr && arr.length ? `<section class="tips"><h4>Καλό να ξέρεις</h4><ul>${arr.map(t => `<li>${t}</li>`).join('')}</ul></section>` : '';

function spotSheet(id, extra = {}) {
  const s = SPOTS[id], meta = [];
  if (extra.when) meta.push(`<div><dt>Πότε</dt><dd>${extra.when}</dd></div>`);
  const price = 'g' in extra ? extra.g : s.g;
  if (price !== undefined) meta.push(`<div><dt>${'g' in extra ? 'Ανά άτομο' : 'Τιμή'}</dt><dd>${money(price, extra.est)}</dd></div>`);
  meta.push(`<div><dt>Περιοχή</dt><dd>${REG[s.r].n}</dd></div>`);
  const tips = [...(extra.tips || []), ...(s.tips || [])];
  return `${hero(s, id)}<div class="sh-in"><h2 class="sh-t">${extra.title || s.n}</h2>${extra.x ? `<p class="lead">${extra.x}</p>` : ''}<p>${s.t}</p><dl class="meta">${meta.join('')}</dl>${extra.toggle || ''}${actions(s)}${photoLinks(id, s)}${tipsList(tips)}</div>`;
}
function itemSheet(day, i) {
  const it = DAYOF[day].items[i], when = `${dname(day)}, ${it.tm}`;
  if (it.s) return spotSheet(it.s, { title: it.t, x: it.x, tips: it.tips, when });
  const ic = day === 'mon' || day === 'sun' ? IC.plane : day === 'sat' ? IC.car : IC.bed;
  return `<figure class="hero hero-ic">${ic}</figure><div class="sh-in"><h2 class="sh-t">${it.t}</h2>${it.x ? `<p class="lead">${it.x}</p>` : ''}<dl class="meta"><div><dt>Πότε</dt><dd>${when}</dd></div></dl>${tipsList(it.tips)}</div>`;
}
function extraSheet(id) {
  const e = EXTRAS.find(x => x.id === id), on = !!S.ex[id];
  const toggle = `<button class="tog ${on ? 'on' : ''}" data-ex="${id}">${on ? IC.check + 'Στο πλάνο, πάτα για αφαίρεση' : IC.plus + 'Προσθήκη στο πλάνο'}</button>`;
  return spotSheet(e.s, { title: e.n, x: e.x, g: e.g, est: e.est, when: `${dname(e.d)}, ${e.tm}`, toggle });
}
function regionSheet(k) {
  const ids = Object.keys(SPOTS).filter(i => SPOTS[i].r === k);
  return `<div class="sh-in"><h2 class="sh-t">${REG[k].n}</h2><p class="lead">${ids.length} ${ids.length === 1 ? 'σημείο' : 'σημεία'}. Πάτα για λεπτομέρειες.</p><div class="list">${ids.map(i => { const s = SPOTS[i]; return `<button class="li" data-spot="${i}">${(GAL[i] || [s.img])[0] ? `<img src="${pic((GAL[i] || [s.img])[0])}" alt="" loading="lazy">` : `<span class="li-ic">${IC[s.ic] || IC.pin}</span>`}<span><b>${s.n}</b><small>${s.g != null ? money(s.g) : (EXTRAS.some(e => e.s === i) ? 'Έξτρα ιδέα' : 'Δωρεάν')}</small></span>${IC.chev}</button>`; }).join('')}</div></div>`;
}
function sosSheet() {
  return `<div class="sh-in"><h2 class="sh-t">Έκτακτη ανάγκη</h2><p class="lead">Στη Γεωργία ένας αριθμός για όλα: ασθενοφόρο, αστυνομία, πυροσβεστική. Μιλάνε και αγγλικά.</p>
  <a class="call112" href="tel:112">${IC.call}<span><b>Κλήση 112</b><small>Πάτα για να καλέσεις τώρα</small></span></a>
  <div class="list">${PHONES.slice(1, 3).map(p => `<a class="li" href="tel:${p[2]}"><span class="li-ic">${IC.call}</span><span><b>${p[0]}</b><small>${p[1]}</small></span>${IC.chev}</a>`).join('')}</div>
  ${tipsList(['Πείτε πού είστε: «Gudauri, ski resort» ή τη διεύθυνση του καταλύματος.', 'Τηλεφωνήστε και στην ασφαλιστική σας: ο αριθμός είναι στο συμβόλαιο.', 'Στην πίστα, ειδοποιήστε τον υπάλληλο του πλησιέστερου λιφτ: η ομάδα διάσωσης του χιονοδρομικού φτάνει πιο γρήγορα.'])}</div>`;
}

/* ---------- ΦΥΛΛΟ ---------- */
const stack = [];
function openSheet(html, push = false) {
  const sh = $('#sheet'), body = $('#sheet-body');
  if (push && !sh.hidden) stack.push(body.innerHTML); else stack.length = 0;
  body.innerHTML = html;
  $('#sheetBack').hidden = !stack.length;
  if (sh.hidden) { sh.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => sh.classList.add('open'))); document.body.classList.add('lock'); }
  $('.sheet-card').scrollTop = 0;
}
function closeSheet() {
  const sh = $('#sheet'); if (sh.hidden) return;
  sh.classList.remove('open'); document.body.classList.remove('lock'); stack.length = 0;
  setTimeout(() => { sh.hidden = true; $('.sheet-card').style.transform = ''; }, reduce ? 0 : 260);
}
function back() { if (stack.length) { $('#sheet-body').innerHTML = stack.pop(); $('#sheetBack').hidden = !stack.length; } }
let toastT;
function toast(msg) { const t = $('#toast'); t.innerHTML = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }

/* ---------- ΟΘΟΝΕΣ ---------- */
function nextUp() {
  const now = Date.now(), all = [];
  DAYS.forEach(d => dayItems(d).forEach(it => all.push({ d, it, at: new Date(`${d.date}T${it.tm}:00${d.tz}`).getTime() })));
  return all.sort((a, b) => a.at - b.at).find(a => a.at > now);
}
function currentDay() {
  if (S.day && DAYOF[S.day]) return S.day;
  const n = nextUp();
  return n && Date.now() > new Date('2027-02-01T00:00:00+02:00').getTime() ? n.d.id : 'mon';
}
function dayItems(d) {
  const base = d.items.map((it, i) => ({ ...it, i }));
  const ex = exOn().filter(e => e.d === d.id).map(e => ({ tm: e.tm, t: e.n, x: e.x, s: e.s, ex: e.id, g: e.g }));
  return base.concat(ex).sort((a, b) => a.tm.localeCompare(b.tm));
}
const rowAttr = (d, it) => it.ex ? `data-extra="${it.ex}"` : `data-item="${d}:${it.i}"`;
function viewDays() {
  const cur = DAYOF[currentDay()], idx = DAYS.indexOf(cur);
  const strip = DAYS.map(d => { const n = exOn().filter(e => e.d === d.id).length; return `<button class="dt ${d.id === cur.id ? 'on' : ''}" data-day="${d.id}" aria-pressed="${d.id === cur.id}"><small>${d.s}</small><b>${d.num}</b>${n ? '<i aria-label="έχει έξτρα"></i>' : ''}</button>`; }).join('');
  const nx = nextUp();
  const nextCard = nx ? `<button class="next" ${rowAttr(nx.d.id, nx.it)}><span class="next-l"><small>Επόμενο</small><b>${nx.it.t}</b></span><span class="next-r">${dname(nx.d.id)}<br>${nx.it.tm}</span></button>` : '';
  const sug = EXTRAS.filter(e => e.d === cur.id && !S.ex[e.id]);
  const heroImg = pic(SPOTS[cur.img] ? SPOTS[cur.img].img : cur.img);
  return `<div class="strip" role="group" aria-label="Μέρες">${strip}</div>
  ${nextCard}
  <section class="day" id="dayPane">
    <header class="day-h"><img src="${heroImg}" alt=""><div class="day-t"><span class="dnum" aria-hidden="true">${cur.num}</span><span><small>${cur.d}</small><h1>${cur.t}</h1></span></div></header>
    <ol class="tl">${dayItems(cur).map(it => `<li><button class="row ${it.ex ? 'is-ex' : ''}" ${rowAttr(cur.id, it)}><time>${it.tm}</time><span class="row-b"><b>${it.t}</b>${it.x ? `<small>${it.x}</small>` : ''}${it.ex ? `<em>Έξτρα${it.g == null ? ', ρωτήστε τιμή' : it.g ? `, ~${eur(it.g)} € το άτομο` : ', δωρεάν'}</em>` : ''}</span>${IC.chev}</button></li>`).join('')}</ol>
    ${sug.length ? `<div class="sug"><h3>Κάτι παραπάνω σήμερα;</h3><div class="pills">${sug.map(e => `<button class="pill" data-extra="${e.id}">${IC.plus}<span>${e.n}</span><small>${e.g == null ? '' : e.g ? '~' + eur(e.g) + ' €' : 'δωρεάν'}</small></button>`).join('')}</div></div>` : ''}
    <div class="pager">${idx > 0 ? `<button class="pg pg-l" data-day="${DAYS[idx - 1].id}">${IC.chev}<span>${dname(DAYS[idx - 1].id)}</span></button>` : '<span></span>'}${idx < DAYS.length - 1 ? `<button class="pg" data-day="${DAYS[idx + 1].id}"><span>${dname(DAYS[idx + 1].id)}</span>${IC.chev}</button>` : '<span></span>'}</div>
  </section>
  <p class="hint">Σύρε αριστερά ή δεξιά για την επόμενη μέρα. Πάτα σε κάθε γραμμή για λεπτομέρειες.</p>`;
}
const MAPCAT = { plan: ['Πρόγραμμα', '#0e2233'], extreme: ['Extreme', '#d8232a'], night: ['Βράδυ και πάρτι', '#6b3fd1'], chill: ['Χαλαρά και θέα', '#1f8a6b'], food: ['Φαγητό και ποτό', '#d98612'] };
const AREAS = { all: ['Όλα', [[41.55, 42.4], [42.56, 44.86]]], tbs: ['Τιφλίδα', [[41.684, 44.775], [41.775, 44.822]]], mts: ['Μτσχέτα–Ανανούρι', [[41.83, 44.69], [42.36, 44.75]]], gud: ['Γκουνταούρι', [[42.455, 44.445], [42.535, 44.51]]], dash: ['Dashbashi', [[41.56, 44.07], [41.6, 44.13]]] };
function spotCat(id) {
  if (DAYS.some(d => d.items.some(it => it.s === id))) return 'plan';
  const e = EXTRAS.find(x => x.s === id); return e ? e.cat : 'plan';
}
function viewMap() {
  if (!window.L) return viewMapSvg();
  return `<div class="mapwrap"><div id="lmap"></div>
  <div class="mapbar">${Object.entries(AREAS).map(([k, v]) => `<button class="mchip ${k === (S.area || 'all') ? 'on' : ''}" data-area="${k}">${v[0]}</button>`).join('')}</div></div>
  <div class="pad pad-t"><ul class="legend">${Object.values(MAPCAT).map(([n, c]) => `<li><i style="background:${c}"></i>${n}</li>`).join('')}</ul>
  <p class="sub">Πάτα μια κουκκίδα για φωτογραφίες, τιμή και πλοήγηση. Χωρίς internet ο χάρτης δείχνει απλή μορφή.</p>
  <div class="list">${Object.keys(REG).map(k => { const n = Object.values(SPOTS).filter(s => s.r === k).length; return `<button class="li" data-reg="${k}"><span class="li-ic">${IC.pin}</span><span><b>${REG[k].n}</b><small>${n} ${n === 1 ? 'σημείο' : 'σημεία'}</small></span>${IC.chev}</button>`; }).join('')}</div></div>`;
}
let lmap = null;
function initMap() {
  const el = $('#lmap'); if (!el || !window.L) return;
  if (lmap) { lmap.remove(); lmap = null; }
  lmap = L.map(el, { zoomControl: false, attributionControl: true });
  L.control.zoom({ position: 'bottomright' }).addTo(lmap);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', { maxZoom: 18, subdomains: 'abcd', attribution: '© OpenStreetMap, © CARTO' }).addTo(lmap);
  const route = [LL.kut, LL.bus]; L.polyline(route, { color: '#6f93ad', weight: 4, dashArray: '2 10' }).addTo(lmap);
  L.polyline([LL.bus, LL.chron, LL.jvari, LL.sveti, LL.ananuri, LL.pasanauri, LL.gud], { color: '#d8232a', weight: 4, opacity: .75 }).addTo(lmap);
  L.polyline([LL.gud, LL.ananuri, [41.84, 44.70], LL.bridgeD, [41.70, 44.5], LL.bus], { color: '#e39b1b', weight: 4, dashArray: '10 8', opacity: .85 }).addTo(lmap);
  Object.keys(SPOTS).forEach(id => {
    if (!LL[id]) return;
    const c = MAPCAT[spotCat(id)][1], on = EXTRAS.some(e => e.s === id && S.ex[e.id]);
    const icon = L.divIcon({ className: 'mk', html: `<span style="background:${c}" class="${on ? 'mk-on' : ''}"></span>`, iconSize: [22, 22], iconAnchor: [11, 11] });
    L.marker(LL[id], { icon, title: SPOTS[id].n }).addTo(lmap).on('click', () => {
      const e = EXTRAS.find(x => x.s === id); openSheet(e && !DAYS.some(d => d.items.some(it => it.s === id)) ? extraSheet(e.id) : spotSheet(id));
    }).bindTooltip(SPOTS[id].n, { direction: 'top', offset: [0, -10] });
  });
  lmap.fitBounds(AREAS[S.area || 'all'][1], { padding: [16, 16] });
}
function viewMapSvg() {
  const W = 860, H = 600, lon0 = 42.15, lon1 = 45.05, lat0 = 41.4, lat1 = 42.7;
  const P = k => [((REG[k].lon - lon0) / (lon1 - lon0)) * W, ((lat1 - REG[k].lat) / (lat1 - lat0)) * H];
  const LB = { KUT: [0, -34, 'middle'], TBS: [-30, 46, 'middle'], MTS: [-30, 8, 'end'], ANA: [-30, 8, 'end'], GUD: [-30, -10, 'end'], DASH: [0, 50, 'middle'] };
  const [kx, ky] = P('KUT'), [tx, ty] = P('TBS'), [mx, my] = P('MTS'), [ax, ay] = P('ANA'), [gx, gy] = P('GUD'), [dx, dy] = P('DASH');
  const pin = k => { const [x, y] = P(k), n = Object.values(SPOTS).filter(s => s.r === k).length, [ox, oy, an] = LB[k];
    return `<g class="pin ${k === 'GUD' ? 'hot' : ''}" data-reg="${k}" tabindex="0" role="button" aria-label="${REG[k].n}, ${n} σημεία"><circle cx="${x}" cy="${y}" r="36" class="halo"/><circle cx="${x}" cy="${y}" r="20" class="dot"/><text x="${x}" y="${y + 7}" text-anchor="middle" class="cnt">${n}</text><text x="${x + ox}" y="${y + oy}" text-anchor="${an}" class="lbl">${REG[k].n}</text></g>`; };
  return `<div class="pad"><h1 class="h">Χάρτης</h1><p class="sub">Πάτα μια περιοχή για να δεις τα σημεία της. Ο αριθμός λέει πόσα είναι.</p>
  <div class="mapbox"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Σχηματικός χάρτης της διαδρομής">
  <rect width="${W}" height="${H}" rx="22" class="m-bg"/>
  <path class="m-mt" d="M330 0 L400 70 L450 35 L530 120 L590 60 L660 140 L730 85 L860 190 V0Z"/>
  <path class="m-sn" d="M400 70 L420 50 L450 35 L470 60 L440 55Z M590 60 L615 45 L640 85 L610 75Z M730 85 L760 70 L790 110 L760 100Z"/>
  <path class="rt bus" d="M${kx} ${ky} Q${(kx + tx) / 2} ${ky + 160} ${tx} ${ty}"/>
  <path class="rt car" d="M${tx} ${ty} L${mx} ${my} L${ax} ${ay} L${gx} ${gy}"/>
  <path class="rt car2" d="M${gx} ${gy} Q${dx - 60} ${(gy + dy) / 2 - 40} ${dx} ${dy} Q${(tx + dx) / 2} ${dy + 70} ${tx} ${ty}"/>
  ${Object.keys(REG).map(pin).join('')}
  </svg></div>
  <ul class="legend"><li><i class="l-bus"></i>Λεωφορείο</li><li><i class="l-car"></i>Τρίτη, αυτοκίνητο</li><li><i class="l-car2"></i>Σάββατο, Diamond Bridge</li></ul>
  <div class="list">${Object.keys(REG).map(k => { const n = Object.values(SPOTS).filter(s => s.r === k).length; return `<button class="li" data-reg="${k}"><span class="li-ic">${IC.pin}</span><span><b>${REG[k].n}</b><small>${n} ${n === 1 ? 'σημείο' : 'σημεία'}</small></span>${IC.chev}</button>`; }).join('')}</div></div>`;
}
function viewExtras() {
  const on = exOn(), tot = on.reduce((a, e) => a + (e.g || 0), 0), cat = S.cat || 'all';
  const list = EXTRAS.filter(e => cat === 'all' || e.cat === cat);
  const chips = [['all', 'Όλα']].concat(Object.entries(CATS)).map(([k, n]) => `<button class="mchip ${k === cat ? 'on' : ''}" data-cat="${k}">${n} <small>${k === 'all' ? EXTRAS.length : EXTRAS.filter(e => e.cat === k).length}</small></button>`).join('');
  return `<div class="pad"><h1 class="h">Έξτρα ιδέες</h1><p class="sub">Το βασικό πλάνο είναι ελαφρύ. Εδώ είναι ό,τι μπορεί να γεμίσει τα απογεύματα και τα βράδια. Ό,τι ψηφίσει η παρέα το προσθέτετε και μπαίνει μόνο του στη σωστή μέρα και στο κόστος.</p>
  <div class="exsum"><span><b>${on.length}</b> στο πλάνο</span><span>${tot ? '+' + money(tot) + ' το άτομο' : 'Κανένα ακόμη'}</span></div>
  <div class="cats">${chips}</div>
  <div class="xgrid">${list.map(e => { const s = SPOTS[e.s], isOn = !!S.ex[e.id], k = (GAL[e.s] || [s.img])[0];
    return `<article class="xc ${isOn ? 'on' : ''}"><button class="xc-open" data-extra="${e.id}">${k ? `<img src="${pic(k)}" alt="" loading="lazy">` : `<span class="xc-ic">${IC[s.ic] || IC.pin}</span>`}<span class="xc-b"><small><i class="cdot" style="background:${MAPCAT[e.cat][1]}"></i>${dname(e.d)} ${e.tm === '23:59' ? 'μετά τα μεσάνυχτα' : e.tm}</small><b>${e.n}</b><span class="xc-p">${money(e.g, e.est)}</span></span></button><button class="xc-tog" data-ex="${e.id}" aria-pressed="${isOn}" aria-label="${isOn ? 'Αφαίρεση' : 'Προσθήκη'}: ${e.n}">${isOn ? IC.check : IC.plus}</button></article>`; }).join('')}</div>
  ${cat === 'all' || cat === 'night' ? `<section class="note-b"><h3>Bassiani και KHIDI, τα techno clubs της Τιφλίδας</h3><p>Από τα πιο γνωστά clubs της Ευρώπης, αλλά ανοίγουν μόνο Παρασκευή και Σάββατο από τις 23:00 ή τα μεσάνυχτα, ενώ το λεωφορείο σας φεύγει 23:00. Χωράνε μόνο αν αλλάξετε την επιστροφή, με ταξί ή ιδιωτικό transfer για το Κουταΐσι γύρω στις 02:30. Είσοδος περίπου 20–50 GEL με εισιτήριο online και αυστηρή πόρτα.</p></section>` : ''}
  <section class="note-b"><h3>Αν χαλάσει ο καιρός</h3><p>Με αέρα ή χιονοθύελλα κλείνουν τα πάνω λιφτ. Τότε: χιονοπέδιλα στην Khada, spa, khinkali με κρασί, ή κατεβείτε στο Ανανούρι και στη Μτσχέτα.</p></section>
  <section class="note-b"><h3>Το αφήσαμε έξω: Kazbegi</h3><p>Ο δρόμος Γκουνταούρι–Kobi κλείνει συχνά τον χειμώνα και θα έτρωγε μια μέρα από το board. Αν κλείσουν τα λιφτ και ο δρόμος είναι ανοιχτός, αξίζει.</p></section></div>`;
}
function viewCost() {
  const cheap = S.mode === 'cheap';
  const base = COSTS.map(c => ({ ...c, val: cheap ? c.c : c.v }));
  const exs = exOn().filter(e => e.g != null).map(e => ({ n: e.n, val: e.g, x: e.est ? 'Εκτίμηση' : '' }));
  const ask = exOn().filter(e => e.g == null);
  if (S.outfit) exs.push({ n: OUTFIT.n, val: OUTFIT.v });
  const bt = base.reduce((a, c) => a + c.val, 0), et = exs.reduce((a, c) => a + c.val, 0), t = bt + et;
  const row = c => `<li><span><b>${c.n}</b>${c.x ? `<small>${c.x}</small>` : ''}</span><span class="amt">${c.val} GEL<i>~${eur(c.val)} €</i></span></li>`;
  return `<div class="pad"><h1 class="h">Κόστος</h1><p class="sub">Ανά άτομο, χωρίς αεροπορικά, διαμονή και ασφάλεια. 1 € ≈ ${RATE} GEL.</p>
  <div class="total"><small>Σύνολο ανά άτομο</small><b>${t} GEL</b><span>~${eur(t)} €, η παρέα των 4 ~${eur(t * 4)} €</span></div>
  <div class="seg" role="radiogroup" aria-label="Προϋπολογισμός"><button role="radio" aria-checked="${!cheap}" class="${!cheap ? 'on' : ''}" data-mode="normal">Κανονικό</button><button role="radio" aria-checked="${cheap}" class="${cheap ? 'on' : ''}" data-mode="cheap">Οικονομικό</button></div>
  <h3 class="h3">Βασικά <span>${bt} GEL, ~${eur(bt)} €</span></h3><ul class="costs">${base.map(row).join('')}</ul>
  <label class="sw"><input type="checkbox" id="outfit" ${S.outfit ? 'checked' : ''}><span class="sw-t"><b>Νοικιάζω και ρούχα</b><small>${OUTFIT.n}, +${OUTFIT.v} GEL (~${eur(OUTFIT.v)} €)</small></span><span class="sw-k" aria-hidden="true"></span></label>
  <h3 class="h3">Έξτρα <span>${et} GEL, ~${eur(et)} €</span></h3>
  ${ask.length ? `<p class="fine">Χωρίς τιμή ακόμη: ${ask.map(e => e.n).join(', ')}.</p>` : ''}${exs.length ? `<ul class="costs">${exs.map(row).join('')}</ul>` : `<a class="empty" href="#/extras"><span>Δεν έχετε προσθέσει έξτρα. Δείτε τις ιδέες</span>${IC.chev}</a>`}
  <p class="fine">Αυτοκίνητο, βενζίνη και φαγητό είναι δικές μου εκτιμήσεις. Οι υπόλοιπες τιμές είναι από τους παρόχους (Δεκέμβριος 2026) και μπορεί να αλλάξουν.</p></div>`;
}
const fmtTel = p => p === '112' ? '112' : p.replace(/^\+995(\d{3})(\d{3})(\d+)$/, '+995 $1 $2 $3');
function viewGuide() {
  const ck = CHECK.map(([h, l], gi) => { const done = l.filter((_, i) => S.ck[gi + '-' + i]).length;
    return `<details class="acc"><summary><b>${h}</b><span class="cnt">${done}/${l.length}</span>${IC.chev}</summary><div class="acc-b">${l.map((t, i) => { const k = gi + '-' + i; return `<label class="ck"><input type="checkbox" data-ck="${k}" ${S.ck[k] ? 'checked' : ''}><span>${t}</span></label>`; }).join('')}</div></details>`; }).join('');
  return `<div class="pad"><h1 class="h">Οδηγός</h1>
  <section class="ok"><h3>Μπαίνετε με την ελληνική ταυτότητα</h3><p>Οι πολίτες της ΕΕ μπαίνουν στη Γεωργία και μόνο με ταυτότητα, χωρίς βίζα. Πρέπει όμως να είναι η <b>νέα ταυτότητα</b> (κάρτα με λατινικούς χαρακτήρες). Η παλιά μπλε ταυτότητα δεν ισχύει πια για ταξίδια στο εξωτερικό από τις 3/8/2026. Στο online check-in της Wizz Air επιλέξτε «ID card» και βάλτε τον αριθμό της ταυτότητας.</p></section>
  <section class="warn"><h3>Η ασφάλεια είναι υποχρεωτική</h3><p>Από 1/1/2026 κάθε τουρίστας χρειάζεται ασφάλεια υγείας και ατυχήματος για όλη τη διαμονή, με κάλυψη τουλάχιστον 30.000 GEL. Να γράφει ρητά <b>snowboard εκτός πίστας, paragliding και snowmobile</b>.</p></section>
  <h3 class="h3">Τηλέφωνα</h3>
  <div class="list">${PHONES.map(p => `<a class="li ${p[3] === 'sos' ? 'li-sos' : ''}" href="tel:${p[2]}"><span class="li-ic">${IC.call}</span><span><b>${p[0]}</b><small>${p[1]}</small></span><span class="num">${fmtTel(p[2])}</span></a>`).join('')}</div>
  <h3 class="h3">Checklist</h3>${ck}
  <h3 class="h3">Χρήσιμα</h3>
  <details class="acc"><summary><b>Στον δρόμο</b>${IC.chev}</summary><div class="acc-b"><ul class="ul"><li>Χειμερινά λάστιχα υποχρεωτικά στα ορεινά από 1/12 ως 1/3. Η αστυνομία μπορεί να ζητήσει και αλυσίδες.</li><li>Ζωντανή κατάσταση δρόμων: <a href="https://georoad.gov.ge" target="_blank" rel="noopener">georoad.gov.ge</a></li><li>Ο δρόμος προς το Γκουνταούρι κλείνει σπάνια. Αυτός μετά το Γκουνταούρι, προς Kobi, κλείνει συχνά.</li><li>Μηδέν αλκοόλ για όποιον οδηγεί.</li></ul></div></details>
  <details class="acc"><summary><b>Τι θα φάμε</b>${IC.chev}</summary><div class="acc-b"><div class="food"><img src="img/food.jpg" alt="Khinkali και κρασί"><img src="img/adjar.jpg" alt="Adjaruli khachapuri"></div><ul class="ul"><li><b>Khinkali:</b> πιάνεις από το κοτσάνι, δαγκώνεις, ρουφάς τον ζωμό.</li><li><b>Adjaruli khachapuri:</b> βάρκα με τυρί, αυγό και βούτυρο. Μία για δύο.</li><li><b>Mtsvadi, ojakhuri, lobio, kharcho</b> για μετά το χιόνι.</li><li><b>Κρασί από πιθάρι και chacha,</b> ποτέ πριν από board ή τιμόνι.</li><li>Στην Τιφλίδα: Zakhar Zakharich για khinkali, Shavi Lomi για κάτι πιο μοντέρνο.</li></ul></div></details>
  <details class="acc"><summary><b>Βάλτε το στο κινητό</b>${IC.chev}</summary><div class="acc-b"><ul class="ul"><li><b>Android:</b> Chrome, μενού ⋮, «Εγκατάσταση εφαρμογής».</li><li><b>iPhone:</b> Safari, κουμπί κοινοποίησης, «Προσθήκη στην οθόνη Αφετηρίας».</li><li>Ανοίξτε το μία φορά με internet. Η πλοήγηση στο Google Maps θέλει σήμα: κατεβάστε offline χάρτες.</li></ul><button class="tog" id="inst" hidden>${IC.plus}Εγκατάσταση τώρα</button></div></details>
  <details class="acc"><summary><b>Πηγές και φωτογραφίες</b>${IC.chev}</summary><div class="acc-b"><p class="fine">Φωτογραφίες Wikimedia Commons (CC0, CC BY, CC BY-SA), περικομμένες: Alexey Okhrimenko, Vyacheslav Argenberg, Dmitry A. Mottl, Peyman Zehtab Fard, Reda Kerbush, Marcin Konsek, Abramia Giorgi, Bernard Gagnon, Levan Gokadze, Андрей Бобровский, Skyatlantid, Rudolph A. Furtado, Daviti Zhorzholiani, Eugene Krasnaok. Οι περισσότερες είναι καλοκαιρινές.</p><p class="fine">Τιμές από georgianbus.com, smartcase.ge, geo-lander.com, sundanceski.ge, gudauri.com, skyatlantida.com, georgiaparagliding.com, bord.ge, mfa.gr. Έλεγχος 31/12/2026. Δεν είναι επιβεβαιωμένα: ωράριο λεωφορείων Φεβρουαρίου, τιμή Diamond Bridge, μέρες νυχτερινού σκι, τιμές αυτοκινήτου.</p></div></details></div>`;
}

/* ---------- ΔΡΟΜΟΛΟΓΗΣΗ ---------- */
const ROUTES = { days: viewDays, map: viewMap, extras: viewExtras, cost: viewCost, guide: viewGuide };
let route = 'days';
function render(keep = true) {
  const h = (location.hash || '#/days').slice(2);
  const prev = route; route = ROUTES[h] ? h : 'days';
  const y = window.scrollY;
  $('#view').innerHTML = ROUTES[route]();
  document.querySelectorAll('#nav a').forEach(a => { const on = a.dataset.r === route; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  const n = exOn().length, b = $('#exBadge'); b.hidden = !n; b.textContent = n;
  window.scrollTo(0, keep && prev === route ? y : 0);
  if (deferred && $('#inst')) $('#inst').hidden = false;
  if (route === 'map') setTimeout(initMap, 0);
  if (route === 'days') { const on = $('.dt.on'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' }); }
}
window.addEventListener('hashchange', () => { closeSheet(); render(false); });

function setDay(id, dir) {
  S.day = id; save(); render(false);
  const p = $('#dayPane'); if (p && !reduce && dir) p.classList.add(dir > 0 ? 'from-r' : 'from-l');
}
function toggleEx(id) {
  S.ex[id] = !S.ex[id]; save();
  const e = EXTRAS.find(x => x.id === id);
  toast(S.ex[id] ? `${IC.check}Μπήκε στο πλάνο: ${dname(e.d)} ${e.tm}` : 'Βγήκε από το πλάνο');
  render();
  if (!$('#sheet').hidden && $('#sheet-body .tog[data-ex]')) $('#sheet-body').innerHTML = extraSheet(id);
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-area],[data-cat],[data-close],[data-day],[data-item],[data-extra],[data-ex],[data-spot],[data-reg],[data-mode],#sosBtn,#sheetBack,#inst');
  if (!t) return;
  if (t.dataset.area) { S.area = t.dataset.area; save(); document.querySelectorAll('[data-area]').forEach(b => b.classList.toggle('on', b === t)); return lmap && lmap.flyToBounds(AREAS[S.area][1], { padding: [16, 16], duration: reduce ? 0 : .8 }); }
  if (t.dataset.cat) { S.cat = t.dataset.cat; save(); return render(); }
  if (t.matches('[data-close]')) return closeSheet();
  if (t.id === 'sheetBack') return back();
  if (t.id === 'sosBtn') return openSheet(sosSheet());
  if (t.id === 'inst') return deferred && deferred.prompt();
  if (t.dataset.day) { const a = DAYS.findIndex(d => d.id === currentDay()), b = DAYS.findIndex(d => d.id === t.dataset.day); return setDay(t.dataset.day, b - a); }
  if (t.dataset.item) { const [d, i] = t.dataset.item.split(':'); return openSheet(itemSheet(d, +i)); }
  if (t.dataset.extra) return openSheet(extraSheet(t.dataset.extra));
  if (t.dataset.ex) return toggleEx(t.dataset.ex);
  if (t.dataset.spot) return openSheet(spotSheet(t.dataset.spot), true);
  if (t.dataset.reg) return openSheet(regionSheet(t.dataset.reg));
  if (t.dataset.mode) { S.mode = t.dataset.mode; save(); return render(); }
});
document.addEventListener('change', e => {
  if (e.target.id === 'outfit') { S.outfit = e.target.checked; save(); render(); }
  if (e.target.dataset.ck) { S.ck[e.target.dataset.ck] = e.target.checked; save(); const det = e.target.closest('details'), all = det.querySelectorAll('input'); det.querySelector('summary .cnt').textContent = [...all].filter(i => i.checked).length + '/' + all.length; }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSheet();
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('g.pin')) { e.preventDefault(); openSheet(regionSheet(e.target.dataset.reg)); }
});

/* γκαλερί: τελείες */
document.addEventListener('scroll', e => { const sl = e.target; if (!sl.classList || !sl.classList.contains('slides')) return; const i = Math.round(sl.scrollLeft / sl.clientWidth); sl.parentNode.querySelectorAll('.dots i').forEach((d, j) => d.classList.toggle('on', i === j)); }, true);

/* σύρσιμο: αλλαγή μέρας και κλείσιμο φύλλου */
let sx = 0, sy = 0, st = 0;
$('#view').addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now(); }, { passive: true });
$('#view').addEventListener('touchend', e => {
  if (route !== 'days' || e.target.closest('.strip,.pills,.slides')) return;
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6 && Date.now() - st < 600) {
    const i = DAYS.findIndex(d => d.id === currentDay()), j = i + (dx < 0 ? 1 : -1);
    if (DAYS[j]) setDay(DAYS[j].id, dx < 0 ? 1 : -1);
  }
}, { passive: true });
const card = $('.sheet-card'); let gy0 = null;
card.addEventListener('touchstart', e => { gy0 = card.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
card.addEventListener('touchmove', e => { if (gy0 == null) return; const d = e.touches[0].clientY - gy0; if (d > 0) card.style.transform = `translateY(${d}px)`; }, { passive: true });
card.addEventListener('touchend', e => { if (gy0 == null) return; const d = e.changedTouches[0].clientY - gy0; gy0 = null; if (d > 110) closeSheet(); else card.style.transform = ''; });

/* αντίστροφη μέτρηση */
function tick() {
  const ms = new Date('2027-02-01T21:45:00+02:00') - Date.now(), el = $('#count');
  if (ms <= 0) { el.textContent = Date.now() < new Date('2027-02-07T12:00:00+02:00').getTime() ? 'Είμαστε εκεί' : 'Καλή επιστροφή'; return; }
  const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5);
  el.textContent = d ? `σε ${d} μέρες` : `σε ${h} ώρες`;
}
tick(); setInterval(tick, 60000);

/* PWA */
let deferred = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; if ($('#inst')) $('#inst').hidden = false; });
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

if (!location.hash) history.replaceState(null, '', '#/days');
render(false);
