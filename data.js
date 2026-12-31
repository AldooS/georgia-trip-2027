'use strict';
/* Φωτογραφίες: τοπικές (img/) και από το Wikimedia Commons με ελεύθερη άδεια */
const WM = (p, n) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${p}/${n}/960px-${n}`;
const PHOTOS = {
  wFriend: { src: WM('b/b7', 'Monument_at_Devil%27s_valley%2C_Georgia_IMG_0733.jpg'), by: 'Peter from Bern, CC BY-SA 2.0' },
  wCable: { src: WM('0/09', 'Tbilisi_Cable_Car_01.jpg'), by: 'Bernard Gagnon, CC BY 4.0' },
  wMtats: { src: WM('5/53', '2023-10-23_Twilight_over_Tbilisi_from_Mtatsminda_1.jpg'), by: 'Alexey Komarov, CC BY-SA 4.0' },
  wFab: { src: WM('6/6f', 'Courtyard_view_of_Fabrika_Tbilisi.jpg'), by: 'Tabeabenlakehal, CC BY-SA 4.0' },
  wKhin: { src: WM('c/c3', 'Kazbegi%2C_Khinkali%2C_Georgia.jpg'), by: 'Vyacheslav Argenberg, CC BY 4.0' },
  wKartlis: { src: WM('a/aa', 'Kartlis_Deda_statue%2C_Tbilisi.jpg'), by: 'Kober, public domain' },
  wNight: { src: WM('c/c5', 'Tbilisi_at_night%2C_Old_town%2C_Georgia.jpg'), by: 'Vyacheslav Argenberg, CC BY 4.0' },
  wPas: { src: WM('7/78', 'Winter_in_Pasanauri.jpg'), by: 'Mariam Japaridze, CC BY-SA 3.0' },
  wGud10: { src: WM('5/5b', 'Gudauri_%2810%29.jpg'), by: 'rugbyxm, CC BY 2.0' },
  wGud13: { src: WM('5/5c', 'Gudauri_%2813%29.jpg'), by: 'rugbyxm, CC BY 2.0' },
  wGud25: { src: WM('e/e9', 'Gudauri_%2825%29.jpg'), by: 'rugbyxm, CC BY 2.0' },
  wUns: { src: WM('b/b5', 'Snow_on_a_mountain_in_Gudauri_%28Unsplash%29.jpg'), by: 'Alexander Savonin, CC0' },
  wWine: { src: WM('0/05', 'Glass_quevri_rkatsiteli.JPG'), by: 'Wikimedia Commons, CC BY-SA 4.0' },
  wPath: { src: WM('0/0b', 'Snowy_path_in_the_lesser_Caucasus.jpg'), by: 'Olag, CC BY-SA 4.0' }
};
const pic = k => PHOTOS[k] ? PHOTOS[k].src : `img/${k}.jpg`;

/* Συντεταγμένες για τον χάρτη (* = κατά προσέγγιση) */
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
/* Γκαλερί ανά σημείο */
const GAL = {
  gud: ['gud_pano', 'wGud10', 'wGud13', 'wUns'], old: ['cliff', 'wNight', 'wCable'], peace: ['bridge', 'wNight'],
  rent: ['piste', 'wGud25'], snow: ['lift', 'wGud25'], free: ['para1', 'wUns', 'peaks'], para: ['para2', 'para1'],
  spa: ['peaks', 'wGud10'], sveti: ['sveti', 'wKhin'], bridgeD: ['skybike', 'fall'], sulfur: ['bath', 'wNight'],
  narikala: ['wCable', 'wKartlis', 'cliff'], mtats: ['wMtats'], fabrika: ['wFab'], winebar: ['wWine', 'wNight'],
  pasanauri: ['wPas', 'wKhin'], friendship: ['wFriend'], apres: ['wGud13', 'wGud25'], blackdog: ['wGud10'],
  snowtime: ['wGud10'], canudos: ['wGud10'], oldmonkey: ['wGud10'], snowshoe: ['wPath', 'wUns'], tubing: ['wGud25'],
  kobicab: ['wGud13', 'peaks'], skating: ['wGud10'], heli: ['wUns', 'peaks']
};
/* Instagram hashtag ανά σημείο */
const TAGS = {
  gud: 'gudauri', rent: 'gudauri', spa: 'gudauri', para: 'gudauriparagliding', snow: 'gudauri', free: 'gudaurifreeride',
  heli: 'heliskigeorgia', old: 'oldtbilisi', peace: 'bridgeofpeace', sameba: 'sameba', chron: 'chronicleofgeorgia',
  sulfur: 'abanotubani', jvari: 'jvari', sveti: 'svetitskhoveli', ananuri: 'ananuri', pasanauri: 'pasanauri',
  bridgeD: 'diamondbridge', stg: 'dashbashi', fall: 'dashbashi', narikala: 'narikala', fabrika: 'fabrikatbilisi',
  mtats: 'mtatsminda', winebar: 'tbilisiwine', friendship: 'friendshipmonument', apres: 'gudauri', blackdog: 'gudauri',
  snowtime: 'gudauri', canudos: 'gudauri', oldmonkey: 'gudauri', tubing: 'gudauri', snowshoe: 'gudauri', kobicab: 'gudauri',
  skating: 'gudauri', kut: 'kutaisiairport', bus: 'tbilisi', locker: 'tbilisi', car: 'georgiaroadtrip'
};

/* Νέα σημεία: ιδέες για βράδυ, πάρτι και μικρές δραστηριότητες */
const NEW_SPOTS = {
  pasanauri: { n: 'Pasanauri, χωριό του khinkali', r: 'ANA', q: 'Pasanauri', img: 'wPas',
    t: 'Χωριό πάνω στον δρόμο για το Γκουνταούρι, φημισμένο για τα khinkali του.',
    tips: ['Ιδανικό για μεσημεριανό αντί για τη Μτσχέτα, αν έχετε καθυστερήσει.', 'Παραγγείλετε khinkali με το κομμάτι: 2–3 GEL το ένα.'] },
  narikala: { n: 'Τελεφερίκ Ναρικάλα και Μητέρα Γεωργία', r: 'TBS', q: 'Rike Park cable car Tbilisi', img: 'wCable', g: 5,
    t: 'Από το πάρκο Rike, δίπλα στη Γέφυρα της Ειρήνης, ανεβαίνετε σε 2,5 λεπτά πάνω από τα λουτρά. Πάνω είναι το άγαλμα «Μητέρα Γεωργία» και θέα σε όλη την πόλη.',
    tips: ['2,50 GEL κάθε διαδρομή, με κάρτα Metromoney ή ανέπαφη κάρτα τράπεζας.', 'Το ίδιο το φρούριο είναι κλειστό για αναστήλωση, ο λόφος και η θέα όχι.', 'Κατεβείτε με τα πόδια μέσα από την Παλιά Πόλη.'] },
  fabrika: { n: 'Fabrika', r: 'TBS', q: 'Fabrika Tbilisi', img: 'wFab',
    t: 'Παλιό σοβιετικό εργοστάσιο ραπτικής που έγινε αυλή με μπαρ, street food και κόσμο. Το πιο εύκολο «βγαίνουμε χωρίς σχέδιο» της Τιφλίδας.',
    tips: ['Είναι στη γειτονιά Chugureti, κοντά στη στάση του λεωφορείου: ταιριάζει πριν το 23:00.', 'Από τα πιο φθηνά σημεία για ποτό στο κέντρο.', 'Αφήστε τις βαλίτσες στο locker πριν έρθετε.'] },
  winebar: { n: 'Wine bar με γεωργιανό κρασί', r: 'TBS', q: 'natural wine bar Tbilisi old town', img: 'wWine',
    t: 'Κρασί από πιθάρι (qvevri) σε μπαράκι της Παλιάς Πόλης, 8–15 GEL το ποτήρι.',
    tips: ['Ζητήστε «amber» ή «qvevri» κρασί: η γεωργιανή σπεσιαλιτέ.', 'Το Σαββατοκύριακο κάποια έχουν ζωντανή παραδοσιακή μουσική.'] },
  mtats: { n: 'Mtatsminda: η πόλη από ψηλά το βράδυ', r: 'TBS', q: 'Mtatsminda Park', img: 'wMtats', g: 26,
    t: 'Το λούνα παρκ πάνω από την πόλη, με τη ρόδα στην άκρη του γκρεμού και την καλύτερη νυχτερινή θέα της Τιφλίδας.',
    tips: ['Funicular ή τελεφερίκ 12 GEL κάθε διαδρομή, συν 2 GEL κάρτα του πάρκου (όχι Metromoney).', 'Ανοιχτό ως τα μεσάνυχτα.'] },
  friendship: { n: 'Μνημείο Φιλίας, θέα στο Devil’s Valley', r: 'GUD', q: 'Russia–Georgia Friendship Monument Gudauri', img: 'wFriend',
    t: 'Πολύχρωμο σοβιετικό μωσαϊκό σε μισό κύκλο, κρεμασμένο πάνω από ένα βαθύ φαράγγι, λίγα λεπτά με το αυτοκίνητο μετά το Γκουνταούρι.',
    tips: ['Πάτε στο ηλιοβασίλεμα για τις καλύτερες φωτογραφίες.', 'Είναι στον δρόμο προς Kobi, που κλείνει συχνά τον χειμώνα: δείτε το georoad.gov.ge.', 'Φυσάει πολύ: σκουφί και γάντια.'] },
  kobicab: { n: 'Τελεφερίκ Kobi–Γκουνταούρι', r: 'GUD', q: 'Kobi Gudauri cable car', img: 'wGud13', imgNote: 'Ενδεικτική φωτογραφία',
    t: 'Από τα μεγαλύτερα τελεφερίκ της περιοχής: περνάει πάνω από το πέρασμα Jvari, πάνω από άδεια χιονισμένα χωράφια.',
    tips: ['Ρωτήστε στο ταμείο αν καλύπτεται από την κάρτα λιφτ.', 'Μόνο με καλό καιρό: με αέρα σταματάει.'] },
  tubing: { n: 'Tubing και έλκηθρο', r: 'GUD', q: 'New Gudauri snow tubing', img: 'wGud25', imgNote: 'Ενδεικτική φωτογραφία',
    t: 'Φουσκωτά και έλκηθρα νοικιάζονται σε New και Old Gudauri. Γέλιο εγγυημένο για το τέλος της μέρας.',
    tips: ['Τα μαγαζιά εξοπλισμού νοικιάζουν και έλκηθρα.', 'Ρωτήστε τιμή επιτόπου.'] },
  skating: { n: 'Παγοδρόμιο στο New Gudauri', r: 'GUD', q: 'New Gudauri ice rink', img: 'wGud10', imgNote: 'Ενδεικτική φωτογραφία',
    t: 'Μικρό παγοδρόμιο στο New Gudauri, για μισή ώρα χαβαλέ μετά το δείπνο.', tips: ['Ρωτήστε τιμή και ώρες επιτόπου.'] },
  snowshoe: { n: 'Πεζοπορία με χιονοπέδιλα, κοιλάδα Khada', r: 'GUD', q: 'Khada valley Gudauri', img: 'wPath', imgNote: 'Ενδεικτική φωτογραφία',
    t: 'Κοιλάδα κάτω από το Γκουνταούρι με πέτρινους πύργους, χωριά και παγωμένους καταρράκτες. Καλή ιδέα αν κλείσουν τα λιφτ από αέρα.',
    tips: ['Με χιονοπέδιλα και τοπικό οδηγό.', 'Ρωτήστε στα γραφεία δραστηριοτήτων του New Gudauri.'] },
  heli: { n: 'Heli-ski', r: 'GUD', q: 'Gudauri heliski', img: 'wUns',
    t: 'Το Γκουνταούρι έχει από τα πιο προσιτά heli-ski στον κόσμο: παρθένο χιόνι με κατεβάσματα πάνω από 2.500 μέτρα.',
    tips: ['Μόνο για καλούς riders με εμπειρία στο φρέσκο χιόνι.', 'Ρωτήστε τιμή και αν υπάρχει θέση στο ελικόπτερο.', 'Η ασφάλεια πρέπει να το καλύπτει ρητά.'] },
  apres: { n: 'Après-ski στην πίστα', r: 'GUD', q: 'Escape Bar Gudauri', img: 'wGud13', imgNote: 'Ενδεικτική φωτογραφία',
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
};

/* Όλα τα έξτρα, με κατηγορία. g: τιμή ανά άτομο σε GEL (null = ρωτήστε), est: εκτίμηση */
const CATS = { extreme: 'Extreme', night: 'Βράδυ και πάρτι', chill: 'Χαλαρά και θέα', food: 'Φαγητό και ποτό' };
const EXTRAS_V3 = [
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
