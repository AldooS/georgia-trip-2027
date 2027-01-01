'use strict';
/* Το Σάββατο έχει δύο εκδοχές. S.sat: 'city' (κανονικό) ή 'bridge' (αν το λέει ο καιρός). */
const SAT = {
  city: {
    t: 'Κατεβαίνουμε με την ησυχία μας', img: 'ananuri',
    sum: 'Ξυπνάμε κανονικά, σταματάμε σε κάστρα και μοναστήρια στον δρόμο και έχουμε το απόγευμα στην Τιφλίδα, ξεκούραστοι. Το βράδυ λεωφορείο για το αεροδρόμιο.',
    facts: [['car', '~2,5 ώρες οδήγηση'], ['sun', 'Απόγευμα ελεύθερο'], ['bus', 'Λεωφορείο 23:00']],
    items: [
      { k: 'move', tm: '09:30', t: 'Δρόμος για Τιφλίδα', ic: 'car', dur: '~2,5 ώρες με στάσεις', x: 'Αφού φύγει ο πάγος της νύχτας.', tips: ['Ελέγξτε τον δρόμο στο georoad.gov.ge.', 'Μηδέν αλκοόλ για όποιον οδηγεί.'] },
      { k: 'stop', tm: '10:45', t: 'Φρούριο Ανανούρι', s: 'ananuri', x: 'Κάστρο πάνω στη λίμνη, 20–30 λεπτά.' },
      { k: 'stop', tm: '12:15', t: 'Μονή Τζβάρι', s: 'jvari', x: 'Θέα εκεί που σμίγουν δύο ποτάμια.' },
      { k: 'stop', tm: '13:00', t: 'Svetitskhoveli και φαγητό', s: 'sveti', x: 'Khinkali και khachapuri στη Μτσχέτα.' },
      { k: 'stop', tm: '14:45', t: 'Chronicle of Georgia', s: 'chron', x: 'Τεράστιοι πύργοι με ανάγλυφα και θέα.' },
      { k: 'stop', tm: '15:45', t: 'Sameba', s: 'sameba', x: 'Ο μεγαλύτερος ναός της χώρας.' },
      { k: 'stop', tm: '16:30', t: 'Βαλίτσες κοντά στη στάση', s: 'locker', x: 'Πρώτα οι βαλίτσες, μετά το αμάξι.' },
      { k: 'stop', tm: '17:00', t: 'Παράδοση αυτοκινήτου', s: 'car', x: 'Από εδώ με μετρό ή ταξί.' },
      { k: 'stop', tm: '18:00', t: 'Ελεύθερο απόγευμα', s: 'old', x: 'Λουτρά, κρασί ή απλά βόλτα στην Παλιά Πόλη.' },
      { k: 'stop', tm: '20:00', t: 'Τελευταίο δείπνο', s: 'peace', x: 'Η γέφυρα με τα φώτα και τραπέζι.' },
      { k: 'stop', tm: '22:15', t: 'Βαλίτσες και στάση λεωφορείου', s: 'bus', x: '45 λεπτά νωρίτερα.' },
      { k: 'move', tm: '23:00', t: 'Λεωφορείο για αεροδρόμιο', s: 'kut', ic: 'bus', dur: '~4 ώρες', x: 'Άφιξη περίπου 03:00.' }
    ],
    legs: [
      { r: 'tg', d: 'sat', i: 0, at: .7, ic: 'car', w: 'Σάββατο 09:30', n: 'Γκουνταούρι → Τιφλίδα', s: '~2,5 ώρες, με στάσεις στον δρόμο' },
      { r: 'kt', d: 'sat', i: 11, at: .6, ic: 'bus', w: 'Σάββατο 23:00', n: 'Τιφλίδα → Αεροδρόμιο', s: '~4 ώρες με λεωφορείο, πτήση 06:55' }
    ],
    set: ['ananuri', 'jvari', 'sveti', 'chron', 'sameba', 'old', 'peace', 'bus'], gas: 30, km: 350
  },
  bridge: {
    t: 'Diamond Bridge και αντίο', img: 'skybike',
    sum: 'Φεύγουμε νωρίς για τη γυάλινη γέφυρα στο Dashbashi και κατά τις 16:00 είμαστε Τιφλίδα για το τελευταίο βράδυ.',
    facts: [['car', '~6–6,5 ώρες οδήγηση'], ['warn', 'Κλείνει με χιόνι ή ομίχλη'], ['bus', 'Λεωφορείο 23:00']],
    items: [
      { k: 'move', tm: '07:00', t: 'Δρόμος για Dashbashi', ic: 'car', dur: '4–4,5 ώρες', x: 'Ξημερώνει στον δρόμο. Αργά, έχει πάγο.', tips: ['Ελέγξτε τον δρόμο στο georoad.gov.ge.', 'Αλλάξτε οδηγό στα μισά.', 'Αν ο καιρός χαλάσει ως τη Μτσχέτα, συνεχίστε για Τιφλίδα: η στροφή για Τσάλκα είναι μετά.'] },
      { k: 'stop', tm: '11:15', t: 'Diamond Bridge', s: 'bridgeD', x: 'Γυάλινη γέφυρα πάνω από το φαράγγι.' },
      { k: 'stop', tm: '12:45', t: 'Άγιος Γεώργιος και φαγητό', s: 'stg', x: 'Λίγο περπάτημα, η καλύτερη θέα.' },
      { k: 'move', tm: '14:00', t: 'Δρόμος για Τιφλίδα', ic: 'car', dur: '~2 ώρες' },
      { k: 'stop', tm: '16:15', t: 'Βαλίτσες κοντά στη στάση', s: 'locker', x: 'Πρώτα οι βαλίτσες, μετά το αμάξι.' },
      { k: 'stop', tm: '17:00', t: 'Παράδοση αυτοκινήτου', s: 'car', x: 'Από εδώ με μετρό ή ταξί.' },
      { k: 'stop', tm: '18:00', t: 'Ελεύθερο απόγευμα', s: 'old', x: 'Λουτρά, κρασί ή απλά βόλτα στην Παλιά Πόλη.' },
      { k: 'stop', tm: '20:00', t: 'Τελευταίο δείπνο', s: 'peace', x: 'Η γέφυρα με τα φώτα και τραπέζι.' },
      { k: 'stop', tm: '22:15', t: 'Βαλίτσες και στάση λεωφορείου', s: 'bus', x: '45 λεπτά νωρίτερα.' },
      { k: 'move', tm: '23:00', t: 'Λεωφορείο για αεροδρόμιο', s: 'kut', ic: 'bus', dur: '~4 ώρες', x: 'Άφιξη περίπου 03:00.' }
    ],
    legs: [
      { r: 'gd', d: 'sat', i: 0, at: .16, ic: 'car', w: 'Σάββατο 07:00', n: 'Γκουνταούρι → Diamond Bridge', s: '4–4,5 ώρες, 189 km' },
      { r: 'dt', d: 'sat', i: 3, at: .36, ic: 'car', w: 'Σάββατο 14:00', n: 'Diamond Bridge → Τιφλίδα', s: '~2 ώρες, 90 km' },
      { r: 'kt', d: 'sat', i: 9, at: .6, ic: 'bus', w: 'Σάββατο 23:00', n: 'Τιφλίδα → Αεροδρόμιο', s: '~4 ώρες με λεωφορείο, πτήση 06:55' }
    ],
    set: ['bridgeD', 'stg'], gas: 42, km: 500
  }
};
const BRIDGE_ONLY = ['skybike', 'swing'], satOk = id => S.sat === 'bridge' ? id !== 'raft' : !BRIDGE_ONLY.includes(id), BCOST = { n: 'Diamond Bridge', v: 79, c: 59, x: 'Οι πηγές λένε 49 ως 79' };
function applyPlan() {
  const p = S.sat !== 'bridge' && S.ex.raft ? raftSat(SAT.city) : SAT[S.sat] || SAT.city, d = DAYOF.sat;
  Object.assign(d, { t: p.t, img: p.img, sum: p.sum, facts: p.facts, items: p.items });
  LEGS.splice(2, LEGS.length, ...p.legs); MAPSETS.sat[1] = p.set;
  const g = COSTS.find(c => c.n === 'Βενζίνη'); g.v = g.c = p.gas; g.x = `Μερίδιο, εκτίμηση για ~${p.km} km`;
  const i = COSTS.indexOf(BCOST); if (S.sat === 'bridge' && i < 0) COSTS.push(BCOST); if (S.sat !== 'bridge' && i >= 0) COSTS.splice(i, 1);
  EXTRAS.forEach(e => { if (e.s === 'para') e.d = S.pd || 'thu'; });
}
/* Με rafting το Σάββατο φεύγουμε πιο αργά και αφήνουμε δύο μνημεία */
function raftSat(p) {
  const it = p.items.filter(x => !['jvari', 'chron'].includes(x.s)).map(x => ({ ...x })), T = { ananuri: '13:45', sveti: '14:45' };
  it[0].tm = '10:45'; it[0].x = 'Στις 12:00 μας περιμένει η βάρκα.'; it[0].dur = '~2,5 ώρες, με στάσεις';
  it.forEach(x => { if (T[x.s]) x.tm = T[x.s]; if (x.s === 'sameba') x.tm = '16:00'; if (x.s === 'locker') x.tm = '16:45'; if (x.s === 'car') x.tm = '17:15'; });
  return { ...p, items: it, sum: 'Ξυπνάμε κανονικά, κάνουμε rafting στον δρόμο της επιστροφής και έχουμε το απόγευμα στην Τιφλίδα. Το βράδυ λεωφορείο για το αεροδρόμιο.', legs: p.legs.map((l, i) => i ? { ...l, i: it.length - 1 } : { ...l, w: 'Σάββατο 10:45', s: '~2,5 ώρες, με στάση για rafting' }), set: p.set.filter(x => !['jvari', 'chron'].includes(x)) };
}
/* Καιρός στο Dashbashi το Σάββατο 10–15, μόλις υπάρξει πρόγνωση */
function bridgeWx() {
  const o = typeof wx !== 'undefined' && wx && wx.dash; if (!o) return null; const i = o.time.indexOf('2027-02-06T10:00'); if (i < 0 || o.temperature_2m[i] == null) return null;
  const c = k => o[k].slice(i, i + 6), sn = sum(o.snowfall.slice(Math.max(0, i - 12), i + 6)), v = med(c('visibility')), g = Math.max(...c('wind_gusts_10m')), t = Math.max(...c('temperature_2m'));
  const no = sn >= 1 || (v != null && v < 2000) || g >= 50;
  return { no, t, why: sn >= 1 ? `χιόνι ~${Math.round(sn)} cm` : v != null && v < 2000 ? 'ομίχλη' : g >= 50 ? `αέρας ως ${Math.round(g)} km/h` : 'χωρίς χιόνι και ομίχλη' };
}
const RULES = ['Η πρόγνωση για το Dashbashi δεν έχει χιόνι ή ομίχλη.', 'Ο δρόμος για Τσάλκα είναι ανοιχτός στο georoad.gov.ge.', 'Μας επιβεβαίωσαν ότι η γέφυρα θα είναι ανοιχτή.', 'Δύο οδηγοί έχουν κοιμηθεί καλά.'];
function satCard() {
  const b = S.sat === 'bridge', w = bridgeWx();
  return `<section class="satc"><h2>Πώς κατεβαίνουμε;</h2><div class="seg" role="group" aria-label="Πλάνο Σαββάτου"><i style="transform:translateX(${b ? 100 : 0}%)"></i><button data-sat="city" aria-pressed="${!b}">Χαλαρά</button><button data-sat="bridge" aria-pressed="${b}">Diamond Bridge</button></div>
  <dl class="satd"><div class="${b ? '' : 'on'}"><dt>Χαλαρά</dt><dd>Φεύγουμε ${S.ex.raft ? '10:45' : '09:30'}</dd><dd>~2,5 ώρες οδήγηση</dd></div><div class="${b ? 'on' : ''}"><dt>Diamond Bridge</dt><dd>Φεύγουμε 07:00</dd><dd>~6–6,5 ώρες οδήγηση</dd></div></dl>
  <p class="satw ${w ? w.no ? 'no' : 'ok' : ''}">${w ? `<b>${w.no ? 'Καιρός: καλύτερα όχι' : 'Καιρός: δείχνει καλός'}</b> Dashbashi ${deg(w.t)}, ${w.why}.` : '<b>Αποφασίζουμε Παρασκευή βράδυ.</b> Εδώ θα βγει και ο καιρός στο Dashbashi, περίπου από 22 Ιανουαρίου.'}</p>
  <details class="acc"><summary>${IC.check}<b>Πάμε στη γέφυρα μόνο αν ισχύουν και τα τέσσερα</b>${IC.chev}</summary><div><ul class="tips">${RULES.map(r => `<li>${r}</li>`).join('')}</ul></div></details></section>`;
}
const PDAYS = { wed: '2027-02-03', thu: '2027-02-04', fri: '2027-02-05' };
function paraPick(id) {
  const l = Object.keys(PDAYS).map(k => [k, wDay(PDAYS[k])]), ok = l.filter(x => x[1]), best = ok.length === 3 ? [...ok].sort((a, b) => a[1].gust - b[1].gust)[0] : null;
  return `<h3>Ποια μέρα;</h3><div class="pdays">${l.map(([k, d]) => `<button data-pd="${k}" data-pid="${id}" aria-pressed="${(S.pd || 'thu') === k}"><b>${dname(k)}</b><small>${d ? `ριπές ${Math.round(d.gust)} km/h` : 'χωρίς πρόγνωση ακόμα'}</small></button>`).join('')}</div><p class="fine">${best ? `Λιγότερος αέρας: <b>${dname(best[0])}</b>. ` : ''}Διαλέγουμε μέρα με λίγο αέρα που νιώθουμε και ξεκούραστοι. Πες στον πιλότο από πριν ότι μπορείτε και τις τρεις.</p>`;
}
