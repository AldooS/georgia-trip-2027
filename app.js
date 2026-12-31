'use strict';
/* ====== ΡΥΘΜΙΣΕΙΣ ====== */
const RATE = 2.8; // GEL ανά €
const $ = (s, r = document) => r.querySelector(s);
const enc = encodeURIComponent;
const eur = g => Math.round(g / RATE);
const money = g => g === 0 ? 'Δωρεάν' : `${Math.round(g)} GEL · ~${eur(g)} €`;
const mapOpen = q => `https://www.google.com/maps/search/?api=1&query=${enc(q)}`;
const mapDir = q => `https://www.google.com/maps/dir/?api=1&destination=${enc(q)}&travelmode=driving`;

/* ====== ΜΕΡΗ ====== */
const SPOTS = {
  kut: { n: 'Αεροδρόμιο Κουταΐσι (KUT)', r: 'KUT', q: 'Kutaisi International Airport', ph: '✈️',
    t: 'Προσγείωση Τρίτη 02:20 (ώρα Γεωργίας, +2 ώρες από Ελλάδα). Επιστροφή: πτήση Κυριακή 06:55, φτάστε 03:30.' },
  bus: { n: 'Στάση λεωφορείου Τιφλίδας (Station Square)', r: 'TBS', q: 'Station Square Tbilisi', ph: '🚌',
    t: 'Georgian Bus: 30 GEL, περίπου 4 ώρες. Στο δρομολόγιο Δεκεμβρίου η επιστροφή ήταν 23:00 από την πλευρά Tsotne Dadiani. Ελέγξτε τον Φεβρουάριο.',
    phone: '+995322806060', site: 'https://georgianbus.com/en/schedule', g: 30 },
  locker: { n: 'Locker Smartcase, Liberty Square 4', r: 'TBS', q: 'Smartcase luggage storage Liberty Square Tbilisi', ph: '🧳',
    t: '20 GEL για 8 ώρες, ανοιχτό 24/7. Θήκη 49 × 28 × 70 cm: μετρήστε τις βαλίτσες των 20 κιλών πριν φύγετε.',
    phone: '+995599473232', site: 'https://smartcase.ge/', g: 20 },
  old: { n: 'Παλιά Τιφλίδα', r: 'TBS', q: 'Old Tbilisi Abanotubani', img: 'cliff',
    t: 'Σπίτια με ξύλινα μπαλκόνια πάνω στον βράχο, στενά σοκάκια, πρωινό φως. Ιδανικό για φωτογραφίες.' },
  peace: { n: 'Γέφυρα της Ειρήνης', r: 'TBS', q: 'Bridge of Peace Tbilisi', img: 'bridge',
    t: 'Γυάλινη πεζογέφυρα πάνω από τον Κούρα. Φωτογραφία με την Παλιά Πόλη πίσω, και το βράδυ με φώτα.' },
  car: { n: 'Παραλαβή αυτοκινήτου 4x4 (Geolander)', r: 'TBS', q: 'Geolander car rental Tbilisi', ph: '🚙',
    t: 'Από 20–29 € τη μέρα, με χειμερινά λάστιχα. Ζητήστε γραπτά: χώρο για 4 βαλίτσες, αλυσίδες, άδεια για Γκουνταούρι και Τσάλκα, παράδοση Σάββατο βράδυ.',
    site: 'https://geo-lander.com/' },
  sameba: { n: 'Καθεδρικός Αγίας Τριάδας (Sameba)', r: 'TBS', q: 'Holy Trinity Cathedral of Tbilisi Sameba', img: 'sameba',
    t: 'Ο μεγαλύτερος ναός της Γεωργίας, σε λόφο πάνω από την πόλη. Μακρύ παντελόνι και κάλυμμα κεφαλής για τις κυρίες.' },
  chron: { n: 'Chronicle of Georgia', r: 'TBS', q: 'Chronicle of Georgia monument Tbilisi', img: 'chron',
    t: 'Τεράστιοι πύργοι με ανάγλυφα της γεωργιανής ιστορίας, με θέα στη λίμνη. Χρειάζεται αυτοκίνητο.' },
  sulfur: { n: 'Θειούχα λουτρά (Chreli Abano)', r: 'TBS', q: 'Chreli Abano Tbilisi', img: 'bath',
    t: 'Ιδιωτικό δωμάτιο 130–200 GEL την ώρα, χωράει όλη την παρέα. Καλό πριν από το λεωφορείο της επιστροφής.',
    phone: '+995322930093' },
  jvari: { n: 'Μονή Τζβάρι', r: 'MTS', q: 'Jvari Monastery Mtskheta', img: 'jvari',
    t: 'Εκκλησία του 6ου αιώνα πάνω σε λόφο, με θέα στη συμβολή δύο ποταμών. Μισή ώρα αρκεί.' },
  sveti: { n: 'Καθεδρικός Svetitskhoveli', r: 'MTS', q: 'Svetitskhoveli Cathedral Mtskheta', img: 'sveti',
    t: 'Μνημείο UNESCO στη Μτσχέτα, σε περπατήσιμη απόσταση από δρόμους με καφέ και φαγητό.' },
  ananuri: { n: 'Φρούριο Ανανούρι', r: 'ANA', q: 'Ananuri Fortress', img: 'ananuri',
    t: 'Φρούριο δίπλα στη λίμνη, στον δρόμο προς το βουνό. Δωρεάν στάση 20–30 λεπτών.' },
  gud: { n: 'Χιονοδρομικό Γκουνταούρι', r: 'GUD', q: 'Gudauri Ski Resort', img: 'gud_pano',
    t: 'Κάρτα ημέρας 120 GEL, τριήμερη 305 GEL (τιμές 2026/27). Ρωτήστε στο ταμείο για ώρες λιφτ.',
    phone: '', site: 'https://gudauri.com/', g: 305, gNote: 'τριήμερη' },
  rent: { n: 'Ενοικίαση εξοπλισμού Sundance', r: 'GUD', q: 'Sundance Ski Rental Gudauri', img: 'piste', imgNote: 'Ενδεικτική φωτογραφία πίστας',
    t: 'Snowboard και μπότες 70 GEL τη μέρα. Κράνος, μάσκα, μπουφάν, παντελόνι, γάντια 10 GEL το καθένα. Εσείς έχετε δικό σας κράνος και γάντια.',
    phone: '+995599364647', site: 'https://sundanceski.ge/' },
  spa: { n: 'GoodAura Spa (ιδιωτικό)', r: 'GUD', q: 'GoodAura Spa Gudauri', img: 'peaks', imgNote: 'Ενδεικτική φωτογραφία βουνού',
    t: 'Ιδιωτικός χώρος με jacuzzi και σάουνα, 400 GEL την ώρα για 4–7 άτομα.' },
  para: { n: 'Paragliding πάνω από το Γκουνταούρι', r: 'GUD', q: 'Gudauri paragliding', img: 'para2',
    t: 'Tandem πτήση από 349 GEL, συν 40 GEL για το λιφτ. Εξαρτάται από τον άνεμο: κλείστε με περιθώριο δύο ημερών.',
    phone: '+995597699922', site: 'https://georgiaparagliding.com/paragliding-gudauri/' },
  snow: { n: 'Snowmobile', r: 'GUD', q: 'Gudauri snowmobile', img: 'lift', imgNote: 'Ενδεικτική φωτογραφία λιφτ',
    t: 'Τιμή ανά μηχάνημα, ο δεύτερος επιβάτης δωρεάν (έως 130 κιλά). Σύντομο 149 GEL, διαδρομή 6 km 299 GEL.',
    phone: '+995597699922', site: 'https://skyatlantida.com/snowmobiling-in-gudauri/' },
  free: { n: 'Freeride με οδηγό', r: 'GUD', q: 'Gudauri freeride guide', img: 'para1', imgNote: 'Ενδεικτική φωτογραφία',
    t: 'Από 220 GEL. Kobi Valley (bord.ge) ή ολόκληρη μέρα με Vagabond. Ρωτήστε τιμή για παρέα 4.',
    site: 'https://bord.ge/en/activity/freeride-kobi-valley.html' },
  bridgeD: { n: 'Diamond Bridge, Dashbashi', r: 'DASH', q: 'Diamond Bridge Dashbashi Tsalka', img: 'skybike', imgNote: 'Sky bike με τη γέφυρα πίσω',
    t: 'Γυάλινη γέφυρα 240 m πάνω από το φαράγγι. Είσοδος 59–79 GEL (οι πηγές διαφωνούν). Ανοίγει 10:00. Κλείνει με χιόνι, δυνατή βροχή ή ομίχλη.', g: 79 },
  stg: { n: 'Άγιος Γεώργιος, Dashbashi', r: 'DASH', q: 'Dashbashi Tsalka St George church', ph: '⛪',
    t: 'Εκκλησία με θέα στο φαράγγι, περίπου 1 km με τα πόδια από την πύλη.' },
  fall: { n: 'Καταρράκτης Dashbashi και Bestasheni', r: 'DASH', q: 'Bestasheni waterfall Tsalka', img: 'fall', imgNote: 'Ενδεικτική φωτογραφία καταρράκτη',
    t: 'Τον χειμώνα παγώνει. Ο δρόμος μπορεί να είναι κλειστός με χιόνι: ρωτήστε στην είσοδο της γέφυρας.' }
};
const REG = {
  KUT: { n: 'Κουταΐσι', lat: 42.18, lon: 42.48 },
  TBS: { n: 'Τιφλίδα', lat: 41.715, lon: 44.83 },
  MTS: { n: 'Μτσχέτα', lat: 41.84, lon: 44.73 },
  ANA: { n: 'Ανανούρι', lat: 42.16, lon: 44.70 },
  GUD: { n: 'Γκουνταούρι', lat: 42.48, lon: 44.49 },
  DASH: { n: 'Dashbashi / Τσάλκα', lat: 41.59, lon: 44.09 }
};

/* ====== ΒΑΣΙΚΟ ΠΛΑΝΟ ====== */
const DAYS = [
  { id: 'mon', d: 'Δευτέρα 1/2', t: 'Πτήση το βράδυ', img: 'gud_pano', items: [
    { tm: '19:00', t: 'Αεροδρόμιο Θεσσαλονίκης', x: 'Wizz Air. Μία βαλίτσα 20 κιλών και ένα backpack ο καθένας. Κράνος και γάντια στο backpack.' },
    { tm: '21:45', t: 'Απογείωση SKG → KUT', x: 'Άφιξη 02:20 ώρα Γεωργίας (+2 ώρες).' }
  ]},
  { id: 'tue', d: 'Τρίτη 2/2', t: 'Τιφλίδα με φωτογραφίες', img: 'old', items: [
    { tm: '02:20', t: 'Προσγείωση στο Κουταΐσι', s: 'kut', x: 'Βγαίνετε για το λεωφορείο προς Τιφλίδα.' },
    { tm: '~03:00', t: 'Λεωφορείο προς Τιφλίδα', s: 'bus', x: '30 GEL το άτομο, περίπου 4 ώρες. Κοιμηθείτε στο λεωφορείο.' },
    { tm: '~07:00', t: 'Άφιξη και locker', s: 'locker', x: 'Αφήνετε τις βαλίτσες για λίγες ώρες και περπατάτε ελεύθεροι.' },
    { tm: '08:00', t: 'Βόλτα και φωτογραφίες', s: 'old', x: 'Παλιά Τιφλίδα, πρωινό καφέ.' },
    { tm: '09:30', t: 'Γέφυρα της Ειρήνης', s: 'peace', x: 'Φωτογραφίες με το πρωινό φως.' },
    { tm: '10:30', t: 'Παραλαβή βαλίτσων και αυτοκινήτου', s: 'car', x: 'Από εδώ και πέρα με αμάξι, μέσα και έξω από την πόλη.' },
    { tm: '11:15', t: 'Sameba', s: 'sameba', x: 'Θέα στην πόλη και μεγάλος ναός.' },
    { tm: '12:15', t: 'Chronicle of Georgia', s: 'chron', x: 'Στάση για φωτογραφίες και ανάγλυφα.' },
    { tm: '13:30', t: 'Μονή Τζβάρι', s: 'jvari', x: 'Στη Μτσχέτα. Φαγητό μετά τον δεύτερο ναό.' },
    { tm: '14:15', t: 'Svetitskhoveli και μεσημεριανό', s: 'sveti', x: 'Khinkali και khachapuri στα μαγαζιά δίπλα.' },
    { tm: '15:30', t: 'Ανάβαση προς Γκουνταούρι', s: 'gud', x: 'Περίπου 2 ώρες. Πρέπει να οδηγεί ο πιο ξεκούραστος: οι υπόλοιποι κοιμούνται στο αυτοκίνητο.' },
    { tm: '17:45', t: 'Check-in και εξοπλισμός', s: 'rent', x: 'Περάστε το ίδιο βράδυ από το Sundance να δοκιμάσετε και να πάρετε τα boards, ώστε το πρωί να φύγετε κατευθείαν.' }
  ]},
  { id: 'wed', d: 'Τετάρτη 3/2', t: 'Snowboard, μέρα 1', img: 'piste', items: [
    { tm: '09:30', t: 'Πρωινό και κάρτα λιφτ', s: 'gud', x: 'Τριήμερη κάρτα 305 GEL, φθηνότερη από 3 ημερήσιες (360).' },
    { tm: '10:00', t: 'Snowboard όλη μέρα', x: 'Ζέσταμα σε εύκολες πίστες, μετά ό,τι θέλει η παρέα. Φαγητό στην πίστα.' },
    { tm: '17:00', t: 'Πίσω στο κατάλυμα', x: 'Ξεκούραση και δείπνο.' }
  ]},
  { id: 'thu', d: 'Πέμπτη 4/2', t: 'Snowboard, μέρα 2', img: 'peaks', items: [
    { tm: '10:00', t: 'Snowboard όλη μέρα', x: 'Η μέρα με τα περισσότερα περιθώρια για έξτρα, αν τα ψηφίσετε.' },
    { tm: '17:00', t: 'Πίσω στο κατάλυμα', x: 'Δείπνο και ξεκούραση.' }
  ]},
  { id: 'fri', d: 'Παρασκευή 5/2', t: 'Snowboard, μέρα 3', img: 'lift', items: [
    { tm: '10:00', t: 'Snowboard όλη μέρα', x: 'Τελευταία μέρα στη βάση: δοκιμάστε ό,τι άφησε περιθώριο η Τετάρτη και η Πέμπτη.' },
    { tm: '17:00', t: 'Επιστροφή εξοπλισμού', s: 'rent', x: 'Παραδώστε τα boards. Φτιάξτε τις βαλίτσες και φορτώστε το αυτοκίνητο από το βράδυ.' }
  ]},
  { id: 'sat', d: 'Σάββατο 6/2', t: 'Diamond Bridge και επιστροφή', img: 'skybike', items: [
    { tm: '06:00', t: 'Αναχώρηση από Γκουνταούρι', x: 'Πρώτα ελέγξτε τον δρόμο (georoad.gov.ge). Παγωμένοι δρόμοι νωρίς το πρωί: αργά και με αλυσίδες αν χρειάζεται. Περίπου 4–4,5 ώρες.' },
    { tm: '10:30', t: 'Diamond Bridge', s: 'bridgeD', x: 'Ανοίγει 10:00. Είσοδος 59–79 GEL.' },
    { tm: '12:00', t: 'Άγιος Γεώργιος και καταρράκτης', s: 'stg', x: 'Μισή ώρα με τα πόδια ως τον ναό. Μετά ο καταρράκτης Bestasheni αν ο δρόμος είναι καθαρός.' },
    { tm: '15:30', t: 'Πορεία προς Τιφλίδα', x: 'Περίπου 1:40–2 ώρες.' },
    { tm: '18:30', t: 'Παράδοση αυτοκινήτου', s: 'car', x: 'Βαλίτσες ξανά στο locker για μερικές ώρες, ή αφήστε την παράδοση όσο πιο αργά γίνεται.' },
    { tm: '19:30', t: 'Τελευταίο δείπνο', s: 'peace', x: 'Γέφυρα της Ειρήνης με φώτα και τραπέζι.' },
    { tm: '22:15', t: 'Στάση λεωφορείου', s: 'bus', x: '20 λεπτά νωρίτερα.' },
    { tm: '23:00', t: 'Λεωφορείο προς αεροδρόμιο', s: 'kut', x: 'Άφιξη περίπου 03:00. Πτήση 06:55.' }
  ]},
  { id: 'sun', d: 'Κυριακή 7/2', t: 'Επιστροφή στην Ελλάδα', img: 'adjar', items: [
    { tm: '06:55', t: 'Απογείωση KUT → SKG', s: 'kut', x: 'Wizz Air.' },
    { tm: '07:45', t: 'Προσγείωση στη Θεσσαλονίκη', x: 'Ώρα Ελλάδας.' }
  ]}
];

/* ====== ΕΞΤΡΑ (αν ψηθούμε) ====== */
const EXTRAS = [
  { id: 'nightski', d: 'fri', tm: '20:00', e: '🌙', n: 'Νυχτερινό σκι/snowboard', g: 80, s: 'gud', x: 'Παρασκευή και Σάββατο 20:00–22:00 τις προηγούμενες σεζόν. Η φετινή τιμή 80 GEL· ρωτήστε αν ισχύει και ποια πίστα.' },
  { id: 'spa', d: 'thu', tm: '18:00', e: '♨️', n: 'Jacuzzi και σάουνα (ιδιωτικό)', g: 100, s: 'spa', x: '400 GEL την ώρα για όλη την παρέα, δηλαδή 100 GEL ο καθένας.' },
  { id: 'para', d: 'thu', tm: '12:00', e: '🪂', n: 'Paragliding', g: 389, s: 'para', x: '349 GEL πτήση και 40 GEL λιφτ. Αν ο άνεμος δεν κάνει την Πέμπτη, δοκιμάστε Τετάρτη ή Παρασκευή.' },
  { id: 'snowS', d: 'wed', tm: '17:00', e: '🛷', n: 'Snowmobile, σύντομο', g: 75, s: 'snow', x: '149 GEL ανά μηχάνημα, 2 άτομα ανά μηχάνημα: 75 GEL ο καθένας.' },
  { id: 'snowL', d: 'fri', tm: '17:00', e: '🏔', n: 'Snowmobile, διαδρομή 6 km', g: 150, s: 'snow', x: '299 GEL ανά μηχάνημα, 2 άτομα: 150 GEL ο καθένας.' },
  { id: 'free', d: 'thu', tm: '10:00', e: '🎿', n: 'Freeride με οδηγό', g: 220, s: 'free', x: 'Από 220 GEL το άτομο. Ρωτήστε τιμή για παρέα 4.' },
  { id: 'skybike', d: 'sat', tm: '11:00', e: '🚴', n: 'Sky bike πάνω από το φαράγγι', g: 120, s: 'bridgeD', x: '120–125 GEL. Ρωτήστε αν λειτουργεί εκείνη τη μέρα.' },
  { id: 'swing', d: 'sat', tm: '11:30', e: '🎢', n: 'Giant Swing', g: 35, s: 'bridgeD', x: '35 GEL, δίπλα στη γέφυρα.' },
  { id: 'sulfur', d: 'sat', tm: '18:45', e: '🧖', n: 'Θειούχα λουτρά στην Τιφλίδα', g: 45, s: 'sulfur', x: 'Ιδιωτικό δωμάτιο 130–200 GEL την ώρα, δηλαδή ~45 GEL ο καθένας. Για ζέσταμα πριν το λεωφορείο.' },
  { id: 'ananuri', d: 'tue', tm: '16:30', e: '🏰', n: 'Στάση στο Ανανούρι', g: 0, s: 'ananuri', x: 'Μόνο αν φύγετε από Μτσχέτα πριν τις 15:30. Αλλιώς προλαβαίνετε μόνο φως ως το Γκουνταούρι.' }
];
const DAYNAMES = Object.fromEntries(DAYS.map(d => [d.id, d.d]));

/* ====== ΚΟΣΤΟΣ ====== */
const COSTS = [
  { id: 'bus', n: 'Λεωφορεία (πηγαινέλα)', v: 60, c: 60, x: '30 GEL × 2' },
  { id: 'lock', n: 'Locker Τρίτη και Σάββατο', v: 40, c: 20, x: 'Οικονομικό: μόνο Τρίτη' },
  { id: 'car', n: 'Αυτοκίνητο 4x4, 5 μέρες (μερίδιο)', v: 140, c: 88, x: 'Εκτίμηση: 40 € ή 25 € τη μέρα, μοιρασμένο σε 4' },
  { id: 'fuel', n: 'Βενζίνη (μερίδιο)', v: 58, c: 58, x: 'Εκτίμηση για ~700 km' },
  { id: 'pass', n: 'Κάρτα λιφτ, 3 μέρες', v: 305, c: 305, x: 'Τιμή 2026/27' },
  { id: 'gear', n: 'Ενοικίαση board και μπότες, 3 μέρες', v: 210, c: 195, x: 'Sundance 70/μέρα ή Gudauri School 65' },
  { id: 'food', n: 'Φαγητό και καφέδες', v: 350, c: 250, x: 'Εκτίμηση: 70 ή 50 GEL τη μέρα' },
  { id: 'dia', n: 'Είσοδος Diamond Bridge', v: 79, c: 59, x: 'Οι πηγές λένε 59–79' }
];
const GEAR_EXTRA = { id: 'outfit', n: 'Ενοικίαση και μπουφάν, παντελόνι, μάσκα', v: 90, x: '30 GEL τη μέρα, αν δεν έχετε δικά σας' };

/* ====== ΚΡΑΤΗΣΕΙΣ / ΤΗΛΕΦΩΝΑ ====== */
const BOOK = [
  ['Οδική κατάσταση', 'Ζωντανή κατάσταση δρόμων', '+995322313076', 'https://georoad.gov.ge'],
  ['Georgian Bus', 'Αεροδρόμιο ↔ Τιφλίδα, 30 GEL', '+995322806060', 'https://georgianbus.com/en/schedule'],
  ['Smartcase', 'Locker, 20 GEL / 8 ώρες', '+995599473232', 'https://smartcase.ge/'],
  ['Geolander', 'Ενοικίαση 4x4 από 20–29 €', '', 'https://geo-lander.com/'],
  ['Sundance', 'Εξοπλισμός snowboard (WhatsApp)', '+995599364647', 'https://sundanceski.ge/'],
  ['SkyAtlantida', 'Paragliding και snowmobile', '+995597699922', 'https://skyatlantida.com/snowmobiling-in-gudauri/'],
  ['Chreli Abano', 'Θειούχα λουτρά, Τιφλίδα', '+995322930093', ''],
  ['Gudauri', 'Επίσημο χιονοδρομικό', '', 'https://gudauri.com/']
];
const CHECK = [
  ['Έγγραφα', ['Διαβατήριο σε ισχύ', 'Ασφάλεια υγείας και ατυχήματος στα αγγλικά, στο κινητό', 'Δίπλωμα οδήγησης (ιδανικά και διεθνές)', 'Κάρτα για πληρωμές και 150–200 GEL μετρητά']],
  ['Βαλίτσα', ['Κράνος και γάντια (δικά σας)', 'Ισοθερμικά, fleece, κάλτσες', 'Γυαλιά ηλίου και αντηλιακό', 'Μαγιό και πετσέτα (spa)', 'Μακρύ παντελόνι για τις εκκλησίες', 'Powerbank και καλώδιο αυτοκινήτου']],
  ['Πριν φύγουμε', ['Κλείσιμο ασφάλειας (να γράφει snowboard εκτός πίστας)', 'Αυτοκίνητο 4x4 κλεισμένο', 'Εισιτήρια λεωφορείου, και για τις δύο διαδρομές', 'Αρχική ανοιχτή φορά της εφαρμογής, για offline', 'Χάρτες Google offline για Τιφλίδα και Γκουνταούρι', 'eSIM ή roaming']]
];

/* ====== ΚΑΤΑΣΤΑΣΗ ====== */
let S = { ex: {}, mode: 'normal', outfit: false, ck: {} };
try { Object.assign(S, JSON.parse(localStorage.getItem('g27') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('g27', JSON.stringify(S)); } catch (e) {} };

/* ====== ΒΟΗΘΗΤΙΚΑ ====== */
const imgTag = (k, alt = '') => `<img loading="lazy" src="img/${k}.jpg" alt="${alt}">`;
const photo = s => s.img ? `<div class="ph">${imgTag(s.img, s.n)}${s.imgNote ? `<small>${s.imgNote}</small>` : ''}</div>` : `<div class="ph ph-i"><span>${s.ph || '📍'}</span></div>`;
function btns(s) {
  let h = `<a class="b b-main" target="_blank" rel="noopener" href="${mapDir(s.q)}">🧭 Πλοήγηση</a><a class="b" target="_blank" rel="noopener" href="${mapOpen(s.q)}">📍 Maps</a>`;
  if (s.phone) h += `<a class="b b-call" href="tel:${s.phone}">📞 Κλήση</a>`;
  if (s.site) h += `<a class="b" target="_blank" rel="noopener" href="${s.site}">🌐 Site</a>`;
  return h;
}
function spotCard(id) {
  const s = SPOTS[id];
  return `<article class="spot">${photo(s)}<div class="sp-b"><h3>${s.n}</h3><p>${s.t}</p>${s.g != null ? `<p class="pr">${money(s.g)}${s.gNote ? ' (' + s.gNote + ')' : ''}</p>` : ''}<div class="btns">${btns(s)}</div></div></article>`;
}

/* ====== ΟΘΟΝΕΣ ====== */
function viewDays() {
  const sel = DAYS.map(d => `<a class="chip" href="#day-${d.id}">${d.d.split(' ')[0]}</a>`).join('');
  const dayHtml = DAYS.map(d => {
    const chosen = EXTRAS.filter(e => e.d === d.id && S.ex[e.id]);
    const items = d.items.map(i => ({ ...i, ex: false })).concat(chosen.map(e => ({ tm: e.tm, t: e.e + ' ' + e.n, s: e.s, x: e.x, g: e.g, ex: true, id: e.id })));
    items.sort((a, b) => a.tm.replace('~', '').localeCompare(b.tm.replace('~', '')));
    const sug = EXTRAS.filter(e => e.d === d.id && !S.ex[e.id]);
    return `<section class="day" id="day-${d.id}"><div class="day-h" style="background-image:linear-gradient(180deg,rgba(18,38,63,.05),rgba(18,38,63,.85)),url(img/${(SPOTS[d.img] && SPOTS[d.img].img) || d.img}.jpg)"><small>${d.d}</small><h2>${d.t}</h2></div>
    <ol class="tl">${items.map(i => `<li class="${i.ex ? 'ex' : ''}"><div class="tm">${i.tm}</div><div class="tb"><b>${i.t}</b>${i.ex ? '<span class="tag">έξτρα</span>' : ''}<p>${i.x || ''}</p>${i.g != null && i.g > 0 ? `<span class="price">${money(i.g)} ανά άτομο</span>` : ''}${i.s ? `<div class="btns"><button class="b" data-spot="${i.s}">ℹ️ Λεπτομέρειες</button><a class="b b-main" target="_blank" rel="noopener" href="${mapDir(SPOTS[i.s].q)}">🧭 Πλοήγηση</a>${SPOTS[i.s].phone ? `<a class="b b-call" href="tel:${SPOTS[i.s].phone}">📞</a>` : ''}</div>` : ''}${i.ex ? `<button class="lnk" data-ex="${i.id}">Αφαίρεση από το πλάνο</button>` : ''}</div></li>`).join('')}</ol>
    ${sug.length ? `<div class="sug"><b>Έξτρα ιδέες για σήμερα</b>${sug.map(e => `<button class="chip2" data-ex="${e.id}">+ ${e.e} ${e.n} <small>${e.g ? money(e.g) : 'δωρεάν'}</small></button>`).join('')}</div>` : ''}</section>`;
  }).join('');
  return `<div class="chips">${sel}</div>${dayHtml}<p class="note">Οι ώρες είναι ενδεικτικές. Τα έξτρα που διαλέξετε μπαίνουν μόνα τους στην κατάλληλη μέρα και στο κόστος.</p>`;
}

function viewMap() {
  const W = 860, H = 600, lon0 = 42.15, lon1 = 45.05, lat0 = 41.4, lat1 = 42.7;
  const LB = { KUT: [0, -26, 'middle'], TBS: [-24, 34, 'end'], MTS: [-24, 8, 'end'], ANA: [-24, 8, 'end'], GUD: [0, -26, 'middle'], DASH: [0, 44, 'middle'] };
  const P = k => [((REG[k].lon - lon0) / (lon1 - lon0)) * W, ((lat1 - REG[k].lat) / (lat1 - lat0)) * H];
  const [kx, ky] = P('KUT'), [tx, ty] = P('TBS'), [mx, my] = P('MTS'), [ax, ay] = P('ANA'), [gx, gy] = P('GUD'), [dx, dy] = P('DASH');
  const pin = (k, cls = '') => { const [x, y] = P(k); const n = Object.values(SPOTS).filter(s => s.r === k).length; const [ox, oy, an] = LB[k]; return `<g class="pin ${cls}" data-reg="${k}" tabindex="0" role="button" aria-label="${REG[k].n}"><circle cx="${x}" cy="${y}" r="30" class="halo"/><circle cx="${x}" cy="${y}" r="16"/><text x="${x + ox}" y="${y + oy}" text-anchor="${an}">${REG[k].n}</text><text x="${x}" y="${y + 6}" text-anchor="middle" class="cnt">${n}</text></g>`; };
  return `<h2 class="h">Χάρτης</h2><p class="sub">Πάτα πάνω σε μια πόλη για φωτογραφίες, τιμές, πλοήγηση και κλήσεις. Ο χάρτης είναι σχηματικός και δουλεύει offline.</p>
  <div class="mapbox"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Χάρτης διαδρομής">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f1f8"/><stop offset="1" stop-color="#dfe9d9"/></linearGradient></defs>
  <rect width="${W}" height="${H}" rx="18" fill="url(#bg)"/>
  <path d="M0 ${H * .88} Q${W * .3} ${H * .7} ${W * .55} ${H * .78} T${W} ${H * .62} V${H} H0Z" fill="#cfdcc8" opacity=".6"/>
  <path d="M${W * .45} 0 Q${W * .55} ${H * .22} ${W * .7} ${H * .15} T${W} ${H * .3} V0Z" fill="#fff" opacity=".7"/>
  <path class="rt bus" d="M${kx} ${ky} Q${(kx + tx) / 2} ${ky + 120} ${tx} ${ty}"/>
  <path class="rt car" d="M${tx} ${ty} L${mx} ${my} L${ax} ${ay} L${gx} ${gy}"/>
  <path class="rt car2" d="M${tx} ${ty} Q${(tx + dx) / 2} ${ty + 60} ${dx} ${dy}"/>
  ${['KUT', 'TBS', 'MTS', 'ANA', 'GUD', 'DASH'].map(k => pin(k, k === 'GUD' ? 'hot' : '')).join('')}
  </svg></div>
  <div class="legend"><span><i class="l-bus"></i>Λεωφορείο</span><span><i class="l-car"></i>Αυτοκίνητο Τρίτη</span><span><i class="l-car2"></i>Σάββατο (Diamond Bridge)</span></div>
  <div class="regs">${Object.keys(REG).map(k => `<button class="chip2" data-reg="${k}">${REG[k].n}</button>`).join('')}</div>`;
}

function viewExtras() {
  const n = EXTRAS.filter(e => S.ex[e.id]).length;
  const tot = EXTRAS.filter(e => S.ex[e.id]).reduce((a, e) => a + e.g, 0);
  return `<h2 class="h">Έξτρα ιδέες</h2><p class="sub">Το βασικό πλάνο είναι ελαφρύ. Εδώ διαλέγετε ό,τι ψηθεί η παρέα: πατάτε και μπαίνει στη σωστή μέρα και στο κόστος. Τιμές ανά άτομο.</p>
  <div class="sumbar"><b>${n}</b> έξτρα επιλεγμένα · <b>${money(tot)}</b> ανά άτομο</div>
  ${EXTRAS.map(e => {
    const s = SPOTS[e.s], on = !!S.ex[e.id];
    return `<article class="xcard ${on ? 'on' : ''}">${photo(s)}<div class="sp-b"><div class="xh"><h3>${e.e} ${e.n}</h3><span class="when">${DAYNAMES[e.d].split(' ')[0]} · ${e.tm}</span></div><p>${e.x}</p><p class="pr">${e.g ? money(e.g) + ' ανά άτομο' : 'Δωρεάν'}</p>
    <div class="btns"><button class="b ${on ? 'b-on' : 'b-main'}" data-ex="${e.id}">${on ? '✓ Στο πλάνο (πάτα για αφαίρεση)' : '+ Θέλω να το κάνουμε'}</button><a class="b" target="_blank" rel="noopener" href="${mapDir(s.q)}">🧭</a>${s.phone ? `<a class="b b-call" href="tel:${s.phone}">📞</a>` : ''}${s.site ? `<a class="b" target="_blank" rel="noopener" href="${s.site}">🌐</a>` : ''}</div></div></article>`;
  }).join('')}
  <div class="box"><h3>Αν χαλάσει ο καιρός</h3><p>Αν κλείσουν τα λιφτ από αέρα ή χιονοθύελλα: ξεκούραση και spa, φαγητό με κρασί, ή κατεβείτε σε Ανανούρι και Μτσχέτα, και στην Τιφλίδα τελεφερίκ στη Ναρικάλα και funicular στο Mtatsminda.</p></div>
  <div class="box"><h3>Το αφήσαμε έξω</h3><p><b>Kazbegi με 4x4.</b> Ο δρόμος Γκουνταούρι–Kobi κλείνει συχνά τον χειμώνα και θα έτρωγε μέρα από το board. Αν μια μέρα κλείσουν τα λιφτ και ο δρόμος είναι ανοιχτός, αξίζει.</p></div>`;
}

function viewCost() {
  const cheap = S.mode === 'cheap';
  const base = COSTS.map(c => ({ ...c, val: cheap && c.c != null ? c.c : c.v }));
  const exs = EXTRAS.filter(e => S.ex[e.id]).map(e => ({ n: e.e + ' ' + e.n, val: e.g }));
  if (S.outfit) exs.push({ n: GEAR_EXTRA.n, val: GEAR_EXTRA.v });
  const bt = base.reduce((a, c) => a + c.val, 0), et = exs.reduce((a, c) => a + c.val, 0), t = bt + et;
  return `<h2 class="h">Κόστος ανά άτομο</h2><p class="sub">Χωρίς αεροπορικά, διαμονή και ασφάλεια. Τιμές σε GEL με το ποσό σε ευρώ δίπλα (1 € ≈ ${RATE} GEL).</p>
  <div class="seg"><button class="${!cheap ? 'on' : ''}" data-mode="normal">Κανονικό</button><button class="${cheap ? 'on' : ''}" data-mode="cheap">Οικονομικό</button></div>
  <table class="tbl"><tr><th>Βασικά</th><th class="n">GEL</th><th class="n">€</th></tr>
  ${base.map(c => `<tr><td>${c.n}<small>${c.x}</small></td><td class="n">${c.val}</td><td class="n">${eur(c.val)}</td></tr>`).join('')}
  <tr class="sum"><td>Σύνολο βασικών</td><td class="n">${bt}</td><td class="n">${eur(bt)}</td></tr></table>
  <label class="chk"><input type="checkbox" id="outfit" ${S.outfit ? 'checked' : ''}> ${GEAR_EXTRA.n} (+${GEAR_EXTRA.v} GEL)<small>${GEAR_EXTRA.x}</small></label>
  <table class="tbl"><tr><th>Έξτρα που διαλέξατε</th><th class="n">GEL</th><th class="n">€</th></tr>
  ${exs.length ? exs.map(c => `<tr><td>${c.n}</td><td class="n">${c.val}</td><td class="n">${eur(c.val)}</td></tr>`).join('') : '<tr><td colspan="3" class="mut">Κανένα ακόμη. Δείτε το μενού Έξτρα.</td></tr>'}
  <tr class="sum"><td>Σύνολο έξτρα</td><td class="n">${et}</td><td class="n">${eur(et)}</td></tr></table>
  <div class="total"><div><small>Σύνολο ανά άτομο</small><b>${t} GEL</b><span>~${eur(t)} €</span></div><div><small>Όλη η παρέα (4)</small><b>${t * 4} GEL</b><span>~${eur(t * 4)} €</span></div></div>
  <p class="note">Αυτοκίνητο, βενζίνη και φαγητό είναι δικές μου εκτιμήσεις. Οι υπόλοιπες τιμές είναι από τους παρόχους (Δεκέμβριος 2026) και μπορεί να αλλάξουν. Η είσοδος του Diamond Bridge έχει διαφορετικές τιμές ανά πηγή: 59–79 GEL.</p>`;
}

function viewGuide() {
  const ck = CHECK.map(([h, l], gi) => `<div class="box"><h3>${h}</h3>${l.map((t, i) => { const k = gi + '-' + i; return `<label class="chk"><input type="checkbox" data-ck="${k}" ${S.ck[k] ? 'checked' : ''}> ${t}</label>`; }).join('')}</div>`).join('');
  return `<h2 class="h">Οδηγός</h2>
  <div class="box warn"><h3>Η ασφάλεια είναι υποχρεωτική</h3><p>Από 1/1/2026 κάθε τουρίστας χρειάζεται ασφάλεια υγείας και ατυχήματος για όλη τη διαμονή (κάλυψη τουλάχιστον 30.000 GEL). Ζητήστε να καλύπτει ρητά <b>snowboard, εκτός πίστας, paragliding και snowmobile</b>, γιατί οι απλές ταξιδιωτικές συνήθως τα εξαιρούν.</p></div>
  <h3 class="h3">Κρατήσεις και τηλέφωνα</h3>
  ${BOOK.map(b => `<div class="row"><div><b>${b[0]}</b><small>${b[1]}</small></div><div class="btns">${b[2] ? `<a class="b b-call" href="tel:${b[2]}">📞 ${b[2].replace('+995', '+995 ')}</a>` : ''}${b[3] ? `<a class="b" target="_blank" rel="noopener" href="${b[3]}">🌐</a>` : ''}</div></div>`).join('')}
  <a class="b b-sos big" href="tel:112">🆘 Κλήση έκτακτης ανάγκης 112</a>
  <h3 class="h3">Στον δρόμο</h3>
  <div class="box"><ul><li>Χειμερινά λάστιχα υποχρεωτικά στα ορεινά από 1/12 ως 1/3. Η αστυνομία μπορεί να ζητήσει και αλυσίδες.</li><li>Ο δρόμος Γκουνταούρι–Kobi κλείνει συχνά, ο δρόμος προς το Γκουνταούρι συνήθως όχι.</li><li>Μηδέν αλκοόλ για όποιον οδηγεί.</li><li>Στην Τιφλίδα το Bolt είναι φθηνότερο από το πάρκινγκ, όταν δεν έχετε το αμάξι.</li></ul></div>
  <h3 class="h3">Τι θα φάμε</h3>
  <div class="two">${spotCardFood('food', 'Khinkali και κρασί', 'Khinkali με το χέρι: δαγκώνεις, ρουφάς τον ζωμό, αφήνεις το κοτσάνι. Κρασί από πιθάρι και chacha, ποτέ πριν από board ή τιμόνι.')}${spotCardFood('adjar', 'Adjaruli khachapuri', 'Βάρκα με τυρί, αυγό και βούτυρο. Μία στα δύο. Lobio, kharcho και mtsvadi για μετά το χιόνι.')}</div>
  <h3 class="h3">Checklist</h3>${ck}
  <h3 class="h3">Εγκατάσταση και offline</h3>
  <div class="box"><p><b>Android (Chrome):</b> μενού ⋮ → «Εγκατάσταση εφαρμογής».<br><b>iPhone (Safari):</b> κουμπί κοινοποίησης → «Προσθήκη στην οθόνη Αφετηρίας».<br>Ανοίξτε την εφαρμογή μία φορά με internet. Μετά δουλεύει και χωρίς σήμα. Οι πλοηγήσεις στο Google Maps χρειάζονται δίκτυο: κατεβάστε offline χάρτες Τιφλίδας και Γκουνταούρι.</p><button class="b" id="inst" hidden>⬇️ Εγκατάσταση τώρα</button></div>
  <h3 class="h3">Φωτογραφίες και πηγές</h3>
  <p class="src">Φωτογραφίες από το Wikimedia Commons (CC0, CC BY, CC BY-SA), περικομμένες· οι περισσότερες είναι καλοκαιρινές, τον Φεβρουάριο περιμένετε χιόνι. Alexey Okhrimenko · Vyacheslav Argenberg (Jvari, Sameba, φαγητό) · Dmitry A. Mottl (Svetitskhoveli) · Peyman Zehtab Fard (Bridge of Peace) · Reda Kerbush, Marcin Konsek (Abanotubani) · Abramia Giorgi (Chronicle) · Bernard Gagnon (Ανανούρι) · Levan Gokadze (πίστες, κορυφές, λιφτ) · Андрей Бобровский, Skyatlantid (paragliding) · Rudolph A. Furtado (sky bike) · Daviti Zhorzholiani (καταρράκτης) · Eugene Krasnaok (khachapuri).<br>Τιμές από georgianbus.com, smartcase.ge, geo-lander.com, sundanceski.ge, gudauri.com, skyatlantida.com, georgiaparagliding.com, bord.ge κ.ά. Έλεγχος 31/12/2026. Δεν είναι ακόμη επιβεβαιωμένα: το ωράριο λεωφορείων Φεβρουαρίου, η τιμή του Diamond Bridge, οι μέρες νυχτερινού σκι και οι τιμές αυτοκινήτου για τις ημερομηνίες σας.</p>`;
}
const spotCardFood = (img, t, x) => `<article class="spot"><div class="ph">${imgTag(img, t)}</div><div class="sp-b"><h3>${t}</h3><p>${x}</p></div></article>`;

/* ====== ΦΥΛΛΟ ΛΕΠΤΟΜΕΡΕΙΩΝ ====== */
function openSheet(html) { $('#sheet-body').innerHTML = html; $('#sheet').hidden = false; document.body.classList.add('lock'); }
function closeSheet() { $('#sheet').hidden = true; document.body.classList.remove('lock'); }

/* ====== ΔΡΟΜΟΛΟΓΗΣΗ ====== */
const ROUTES = { days: viewDays, map: viewMap, extras: viewExtras, cost: viewCost, guide: viewGuide };
let cur = 'days';
function render() {
  const h = (location.hash || '#/days').replace('#/', '');
  cur = ROUTES[h] ? h : (h.startsWith('day-') ? 'days' : 'days');
  const keep = window.scrollY;
  $('#view').innerHTML = ROUTES[cur]();
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === cur));
  window.scrollTo(0, keep);
  if (deferred && $('#inst')) $('#inst').hidden = false;
}
function go(r) { if (location.hash === '#/' + r) render(); else location.hash = '#/' + r; window.scrollTo(0, 0); }
window.addEventListener('hashchange', () => { render(); });

document.addEventListener('click', e => {
  const t = e.target.closest('[data-spot],[data-ex],[data-reg],[data-close],[data-mode],#inst,.chip');
  if (!t) return;
  if (t.dataset.close !== undefined) return closeSheet();
  if (t.dataset.spot) return openSheet(spotCard(t.dataset.spot));
  if (t.dataset.reg) { const k = t.dataset.reg; return openSheet(`<h2 class="h">${REG[k].n}</h2>${Object.keys(SPOTS).filter(i => SPOTS[i].r === k).map(spotCard).join('')}`); }
  if (t.dataset.ex) { S.ex[t.dataset.ex] = !S.ex[t.dataset.ex]; save(); return render(); }
  if (t.dataset.mode) { S.mode = t.dataset.mode; save(); return render(); }
  if (t.id === 'inst' && deferred) { deferred.prompt(); return; }
  if (t.classList.contains('chip')) { e.preventDefault(); const el = document.getElementById(t.getAttribute('href').slice(1)); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
});
document.addEventListener('change', e => {
  if (e.target.id === 'outfit') { S.outfit = e.target.checked; save(); render(); }
  if (e.target.dataset && e.target.dataset.ck) { S.ck[e.target.dataset.ck] = e.target.checked; save(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSheet();
  if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset && e.target.dataset.reg) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
});

/* ====== ΑΝΤΙΣΤΡΟΦΗ ΜΕΤΡΗΣΗ ====== */
function tick() {
  const ms = new Date('2027-02-01T21:45:00+02:00') - Date.now();
  const el = $('#count');
  if (ms <= 0) { el.innerHTML = '<b>Καλό ταξίδι!</b>'; return; }
  const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5);
  el.innerHTML = `<b>${d}</b> μέρες <b>${h}</b> ώρες`;
}
tick(); setInterval(tick, 60000);

/* ====== PWA ====== */
let deferred = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; if ($('#inst')) $('#inst').hidden = false; });
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

if (!location.hash) location.hash = '#/days'; else render();
render();
