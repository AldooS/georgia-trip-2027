'use strict';
/* ============ ΒΟΗΘΗΤΙΚΑ ============ */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const enc = encodeURIComponent, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const eur = g => Math.round(g / RATE);
const money = (g, est) => g == null ? 'Ρωτήστε τιμή' : g ? `${est ? '~' : ''}${Math.round(g)} GEL <i>~${eur(g)} €</i>` : 'Δωρεάν';
const eurTag = e => e.g == null ? 'Ρωτήστε τιμή' : e.g ? `~${eur(e.g)} €` : 'Δωρεάν';
const mapOpen = q => `https://www.google.com/maps/search/?api=1&query=${enc(q)}`;
const mapDir = q => `https://www.google.com/maps/dir/?api=1&destination=${enc(q)}&travelmode=driving`;
const big = k => `img/${k}.webp`, small = k => `t/${k}.webp`;
const pi = (k, f) => `src="${f(k)}" data-p="${k}"`;
const dname = id => DAYOF[id].d.split(' ')[0];
const tmLabel = t => t === '23:59' ? 'μετά τα μεσάνυχτα' : t;
const buzz = n => { try { navigator.vibrate && navigator.vibrate(n || 8); } catch (e) {} };
const CATC = { extreme: '#d8232a', night: '#6a45c9', chill: '#1f7a63', food: '#b96a00' };
const CATI = { extreme: 'flame', night: 'moon', chill: 'sun', food: 'food' };
const exPic = e => XPIC[e.id] || (GAL[e.s] || ['wUns'])[0];
const isNight = e => ['oldmonkey', 'snowtime', 'blackdog', 'canudos'].includes(e.id);
const spotIcon = id => SPOTS[id].ic || (EXTRAS.find(e => e.s === id) ? CATI[EXTRAS.find(e => e.s === id).cat] : 'pin');

/* ============ ΚΑΤΑΣΤΑΣΗ ============ */
let S = { ex: {}, mode: 'normal', outfit: false, ck: {}, day: null, mapset: 'all', seen: {} };
try { Object.assign(S, JSON.parse(localStorage.getItem('g27') || '{}')); } catch (e) {}
if (!MAPSETS[S.mapset]) S.mapset = 'all';
const save = () => { try { localStorage.setItem('g27', JSON.stringify(S)); } catch (e) {} };
const exOn = () => EXTRAS.filter(e => S.ex[e.id]);
const atOf = (d, it) => new Date(`${d.date}T${it.tm}:00${it.gr ? '+02:00' : d.tz}`).getTime();
function dayItems(d) {
  const ex = exOn().filter(e => e.d === d.id).map(e => ({ k: 'ex', tm: e.tm, t: e.n, x: e.x, s: e.s, ex: e.id, g: e.g, cat: e.cat }));
  return d.items.map((it, i) => ({ ...it, i })).concat(ex).sort((a, b) => atOf(d, a) - atOf(d, b));
}
const START = new Date('2027-02-01T19:00:00+02:00').getTime(), END = new Date('2027-02-07T07:45:00+02:00').getTime();
const during = () => Date.now() >= START && Date.now() < END;
function nowNext() {
  const all = DAYS.flatMap(d => dayItems(d).map(it => ({ d, it, at: atOf(d, it) }))).sort((a, b) => a.at - b.at), n = Date.now();
  return { now: all.filter(a => a.at <= n).pop(), next: all.find(a => a.at > n) };
}
function curDay() {
  if (S.day && DAYOF[S.day]) return S.day;
  if (during()) { const { now } = nowNext(); if (now) return now.d.id; }
  return 'mon';
}
function total() {
  const ck = S.mode === 'cheap' ? 'c' : 'v';
  const base = COSTS.reduce((a, c) => a + c[ck], 0), ex = exOn().reduce((a, e) => a + (e.g || 0), 0) + (S.outfit ? OUTFIT.v : 0);
  return { base, ex, all: base + ex };
}
const ckAll = CHECK.flatMap(([, l], g) => l.map((_, i) => g + '-' + i)), ckDone = () => ckAll.filter(k => S.ck[k]).length;

/* ============ ΥΨΟΜΕΤΡΙΚΗ ΓΡΑΜΜΗ ============ */
const PH = 150, yOf = m => PH - 12 - m / 3280 * (PH - 34);
const LINE = 'M' + ELEV.map(([x, m]) => `${x} ${yOf(m).toFixed(1)}`).join('L');
const AREA = LINE + `L700 ${PH + 2}L0 ${PH + 2}Z`;
function yAt(x) { for (let i = 1; i < ELEV.length; i++) if (x <= ELEV[i][0]) { const [a, m] = ELEV[i - 1], [b, n] = ELEV[i]; return yOf(m + (n - m) * (b === a ? 0 : (x - a) / (b - a))); } return yOf(10); }
const dayX = id => DAYS.findIndex(d => d.id === id) * 100 + 50;
let riderX = null;
function profile(sel, kind) {
  return `<div class="prof prof-${kind}"><div class="prof-g"><svg viewBox="0 0 700 ${PH}" preserveAspectRatio="none" aria-hidden="true">
    <path class="p-area" d="${AREA}"/><path class="p-fly" d="M20 ${yOf(10)}Q62 20 104 ${yOf(50)}M655 ${yOf(50)}Q676 20 696 ${yOf(10)}"/>
    <path class="p-line" d="${LINE}" pathLength="1"/></svg>
    <i class="rider" data-x="${dayX(sel)}"><u></u></i>
    ${kind === 'hero' ? '<span class="p-lbl" style="left:18.5%;top:58%">Τιφλίδα<b>450 μ.</b></span><span class="p-lbl" style="left:50%;top:-10%">Γκουνταούρι<b>3.280 μ.</b></span><span class="p-lbl" style="left:80%;top:30%">Dashbashi<b>1.500 μ.</b></span>' : ''}</div>
    <div class="prof-d" role="group" aria-label="Διάλεξε μέρα">${DAYS.map(d => `<button class="${d.id === sel ? 'on' : ''}" data-day="${d.id}" aria-pressed="${d.id === sel}" aria-label="${d.d}"><small>${d.s}</small><b>${d.num}</b>${exOn().some(e => e.d === d.id) ? '<i></i>' : ''}</button>`).join('')}</div></div>`;
}
function placeRider(x) { $$('.rider').forEach(r => { r.style.left = x / 7 + '%'; r.style.top = yAt(x) / PH * 100 + '%'; }); riderX = x; }
let riderRaf = 0;
function moveRider(to, from = riderX) {
  cancelAnimationFrame(riderRaf);
  if (from == null || reduce || from === to) return placeRider(to);
  const t0 = performance.now(), D = clamp(Math.abs(to - from) * 2.2, 380, 900);
  const f = t => { const k = clamp((t - t0) / D, 0, 1), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; placeRider(from + (to - from) * e); if (k < 1) riderRaf = requestAnimationFrame(f); };
  riderRaf = requestAnimationFrame(f);
}

/* ============ ΑΡΧΙΚΗ ============ */
function countdown() {
  const ms = START - Date.now();
  if (ms > 0) { const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4); return d ? `<b>${d}</b> ${d === 1 ? 'μέρα' : 'μέρες'} <b>${h}</b> ${h === 1 ? 'ώρα' : 'ώρες'}` : `<b>${h}</b> ${h === 1 ? 'ώρα' : 'ώρες'} <b>${m}</b> λεπτά`; }
  return Date.now() < END ? 'Είμαστε εκεί' : 'Τι ταξίδι ήταν αυτό';
}
const dayPeek = id => { const d = DAYOF[id]; return `<button class="peek" data-goday="${id}"><img ${pi(d.img, small)} alt=""><span><small>${d.d}</small><b>${d.t}</b><em>${d.sum}</em></span><u>Άνοιξε τη μέρα ${IC.chev}</u></button>`; };
function viewHome() {
  const sel = curDay(), t = total(), dn = ckDone(), pct = dn / ckAll.length, { now, next } = nowNext();
  const live = during() && next ? `<section class="live"><small>Τώρα: ${now ? now.it.t : ''}</small><button data-goday="${next.d.id}"><span><em>Μετά, στις ${tmLabel(next.it.tm)}</em><b>${next.it.t}</b></span>${IC.chev}</button></section>` : '';
  const top = ['para', 'blackdog', 'friendship', 'snowS', 'skybike', 'spa', 'fabrika', 'free'].map(i => EXTRAS.find(e => e.id === i));
  return `<section class="hh"><img class="hh-img" ${pi('wUns', big)} alt="Χιονισμένες κορυφές στο Γκουνταούρι"><canvas id="snow" aria-hidden="true"></canvas>
    <div class="hh-in"><p class="hh-date">1–7 Φεβρουαρίου 2027</p><h1>Γεωργία</h1><p class="hh-count" id="count">${countdown()}</p>
    <button class="btn-story" data-story>${IC.play}<span>Δες το ταξίδι σε 1 λεπτό</span></button></div>
    ${profile(sel, 'hero')}</section>
  <div class="pad">${live}<div id="peek">${dayPeek(sel)}</div>
  <section class="sec"><h2>Τι ψήνεσαι να κάνεις;</h2><p>Τα βασικά είναι έτοιμα. Τα απογεύματα και τα βράδια τα γεμίζουμε εμείς.</p></section></div>
  <div class="rail">${top.map(xcard).join('')}</div>
  <div class="pad"><div class="two"><button class="btn btn-ink" data-deck>${IC.star}Διάλεξε με swipe</button><a class="btn" href="#/extras">Όλες οι ιδέες</a></div>
  <div id="wx"></div>
  <section class="sec"><h2>Πριν φύγουμε</h2></section>
  <div class="dash"><a class="d-ck" href="#/check"><svg viewBox="0 0 64 64" class="ring"><circle cx="32" cy="32" r="27"/><circle cx="32" cy="32" r="27" class="ring-v" pathLength="1" style="stroke-dashoffset:${1 - pct}"/></svg><span><b>${dn} από ${ckAll.length}</b><small>έτοιμα στη λίστα</small></span></a>
  <a class="d-cost" href="#/cost"><b>~${eur(t.all)} €</b><small>το άτομο, χωρίς αεροπορικά και διαμονή</small></a>
  <a class="d-id" href="#/docs">${IC.id}<span><b>Ταυτότητα και ασφάλεια</b><small>Τι χρειάζεσαι για να μπεις</small></span>${IC.chev}</a>
  <a class="d-id" href="#/install">${IC.phone}<span><b>Βάλ' το στο κινητό σου</b><small>Ανοίγει και χωρίς σήμα</small></span>${IC.chev}</a></div></div>`;
}
function xcard(e) {
  const on = !!S.ex[e.id];
  return `<article class="xc ${on ? 'on' : ''}"><button class="xc-o" data-extra="${e.id}"><span class="xc-i ${isNight(e) ? 'nite' : ''}"><img ${pi(exPic(e), small)} alt="" loading="lazy">${isNight(e) ? IC.music : ''}</span><span class="xc-t"><b>${e.n}</b><small>${eurTag(e)}</small></span></button><button class="xc-a" data-ex="${e.id}" aria-pressed="${on}" aria-label="${on ? 'Βγάλε από το πλάνο' : 'Βάλε στο πλάνο'}: ${e.n}">${on ? IC.check : IC.plus}</button></article>`;
}

/* ============ ΜΕΡΕΣ ============ */
const PARTS = [[0, 'Νύχτα', 'moon'], [6, 'Πρωί', 'rise'], [12, 'Μεσημέρι', 'sun'], [16, 'Απόγευμα', 'rise'], [20, 'Βράδυ', 'moon']];
const partOf = it => { const h = +it.tm.slice(0, 2); return PARTS.filter(p => p[0] <= h).pop(); };
function row(d, it, st) {
  const attr = it.ex ? `data-extra="${it.ex}"` : `data-item="${d.id}:${it.i}"`;
  const ic = IC[it.ic] || (it.ex ? IC[CATI[it.cat]] : IC[(it.s && SPOTS[it.s].ic) || 'pin']);
  const ex = it.ex && EXTRAS.find(e => e.id === it.ex);
  const thumb = ex ? exPic(ex) : it.k !== 'move' && it.s && !['locker', 'car', 'rent', 'bus'].includes(it.s) ? (GAL[it.s] || [])[0] : '';
  const th2 = it.k === 'board' ? { wed: 'piste', thu: 'wUns', fri: 'gud_pano' }[d.id] : thumb;
  return `<li class="st st-${it.k} ${st}" ${it.ex ? `style="--c:${CATC[it.cat]}"` : ''}><button ${attr}><time>${tmLabel(it.tm) === it.tm ? it.tm : '00:00'}</time><span class="nd">${ic}</span><span class="st-b"><b>${it.t}</b>${it.dur ? `<em>${it.dur}</em>` : ''}${it.ex ? `<em class="ex">Έξτρα, ${eurTag(ex)}</em>` : ''}${it.x ? `<small>${it.x}</small>` : ''}${st === 'now' ? '<strong>Τώρα</strong>' : ''}</span>${th2 ? `<img ${pi(th2, small)} alt="" loading="lazy">` : `<span class="go">${IC.chev}</span>`}</button></li>`;
}
function dayPane(id) {
  const d = DAYOF[id], i = DAYS.indexOf(d), its = dayItems(d), n = Date.now(), cur = during() ? nowNext().now : null;
  let last = '', html = '';
  its.forEach(it => {
    const p = partOf(it); if (p[1] !== last) { html += `${last ? '</ol>' : ''}<h3 class="part">${IC[p[2]]}${p[1]}</h3><ol class="tl">`; last = p[1]; }
    const isNow = cur && cur.d.id === id && cur.it.t === it.t && cur.it.tm === it.tm;
    html += row(d, it, isNow ? 'now' : n > START && atOf(d, it) < n ? 'past' : '');
  });
  const sug = EXTRAS.filter(e => e.d === id && !S.ex[e.id]), pv = DAYS[i - 1], nx = DAYS[i + 1];
  return `<header class="dh"><img ${pi(d.img, big)} alt=""><div><small>${d.d}</small><h1>${d.t}</h1></div></header>
  <div class="dsum"><p>${d.sum}</p><ul>${d.facts.map(f => `<li>${IC[f[0]]}${f[1]}</li>`).join('')}</ul></div>
  <div class="tlw">${html}</ol></div>
  ${sug.length ? `<section class="sug"><h3>Χωράνε και αυτά ${{ mon: 'τη Δευτέρα', tue: 'την Τρίτη', wed: 'την Τετάρτη', thu: 'την Πέμπτη', fri: 'την Παρασκευή', sat: 'το Σάββατο', sun: 'την Κυριακή' }[id]}</h3></section><div class="rail">${sug.map(xcard).join('')}</div>` : ''}
  <nav class="pager" aria-label="Άλλη μέρα">${pv ? `<button data-day="${pv.id}" class="pv">${IC.back}<span><small>Πριν</small><b>${dname(pv.id)}</b></span></button>` : ''}${nx ? `<button data-day="${nx.id}" class="nx"><span><small>${nx.d.split(' ')[0]}</small><b>${nx.t}</b></span>${IC.chev}</button>` : `<button data-story class="nx"><span><small>Τέλος</small><b>Ξαναδές το ταξίδι</b></span>${IC.play}</button>`}</nav>`;
}
function viewDays() { const id = curDay(); return `<div class="dstrip">${profile(id, 'bar')}</div><div id="pane" class="pane">${dayPane(id)}</div>`; }

/* ============ ΧΑΡΤΗΣ ============ */
function viewMap() {
  return `<div class="mapv"><div id="lmap"></div><div class="mchips" role="group" aria-label="Τι δείχνει ο χάρτης">${Object.entries(MAPSETS).map(([k, v]) => `<button data-set="${k}" class="${k === S.mapset ? 'on' : ''}" aria-pressed="${k === S.mapset}">${v[0]}</button>`).join('')}</div><div class="mcards" id="mcards"></div></div>`;
}
let lmap, marks = [], mline, mtile, mSel = 0, mIgnore = 0;
const mcard = (id, i) => `<button class="mc" data-i="${i}" data-spot="${id}"><img ${pi((GAL[id] || ['wUns'])[0], small)} alt="" loading="lazy"><span><small>${i + 1}. ${REG[SPOTS[id].r].n}${APPROX.has(id) ? ', θέση περίπου' : ''}</small><b>${SPOTS[id].n}</b><em>${SPOTS[id].g != null ? money(SPOTS[id].g) : 'Λεπτομέρειες'}</em></span></button>`;
function initMap() {
  const el = $('#lmap'); if (!el) return;
  if (lmap) { lmap.remove(); lmap = null; }
  lmap = L.map(el, { zoomControl: false, zoomSnap: .25, attributionControl: false });
  L.control.attribution({ position: 'topright', prefix: false }).addTo(lmap);
  mtile = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 17, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(lmap);
  let warned = false; mtile.on('tileerror', () => { if (!warned && !navigator.onLine) { warned = true; toast('Χωρίς σήμα: βλέπεις σημεία και διαδρομή, χωρίς δρόμους'); } });
  setMap(S.mapset, true);
  const cards = $('#mcards'); let t;
  cards.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { if (Date.now() < mIgnore) return; const w = $('.mc', cards).offsetWidth + 10, i = clamp(Math.round(cards.scrollLeft / w), 0, marks.length - 1); if (i !== mSel) selMark(i, false); }, 90); }, { passive: true });
}
const padOpt = () => ({ paddingTopLeft: [40, 84], paddingBottomRight: [40, 170] });
function setMap(k, first) {
  S.mapset = k; save(); const ids = MAPSETS[k][1];
  marks.forEach(m => m.remove()); if (mline) mline.remove();
  const route = ['all', 'tue', 'sat'].includes(k);
  if (route) mline = L.polyline(ids.map(i => LL[i]), { color: '#d8232a', weight: 4, opacity: .8, lineJoin: 'round', dashArray: '1 9', lineCap: 'round' }).addTo(lmap); else mline = null;
  marks = ids.map((id, i) => L.marker(LL[id], { icon: pinIcon(id, i, false), title: SPOTS[id].n, alt: SPOTS[id].n, riseOnHover: true }).addTo(lmap).on('click', () => selMark(i, true)));
  const c = $('#mcards'); mIgnore = Date.now() + 500; c.innerHTML = ids.map(mcard).join(''); c.scrollLeft = 0;
  $$('[data-set]').forEach(b => { const on = b.dataset.set === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); if (on) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: first || reduce ? 'auto' : 'smooth' }); });
  const b = L.latLngBounds((k === 'mount' ? ['rent', 'gud', 'para', 'friendship'] : k === 'tue' ? ids.slice(1, 6) : ids).map(i => LL[i]));
  first || reduce ? lmap.fitBounds(b, padOpt()) : lmap.flyToBounds(b, { ...padOpt(), duration: .9 });
  mSel = -1; selMark(0, false, true);
}
const pinIcon = (id, i, on) => L.divIcon({ className: 'pin' + (on ? ' on' : '') + (APPROX.has(id) ? ' apx' : ''), html: on ? `<span><img ${pi((GAL[id] || ['wUns'])[0], small)} alt=""></span><b>${i + 1}</b>` : `<span>${i + 1}</span>`, iconSize: on ? [62, 62] : [32, 32], iconAnchor: on ? [31, 70] : [16, 16] });
function selMark(i, scroll, still) {
  const ids = MAPSETS[S.mapset][1];
  if (mSel >= 0 && marks[mSel]) { marks[mSel].setIcon(pinIcon(ids[mSel], mSel, false)); marks[mSel].setZIndexOffset(0); }
  mSel = i; marks[i].setIcon(pinIcon(ids[i], i, true)); marks[i].setZIndexOffset(1000);
  $$('.mc').forEach((c, j) => c.classList.toggle('on', j === i));
  if (scroll) { const c = $('#mcards'), m = $$('.mc')[i]; mIgnore = Date.now() + 700; c.scrollTo({ left: m.offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' }); }
  if (!still) { const z = S.mapset === 'all' ? Math.max(lmap.getZoom(), 9) : Math.max(lmap.getZoom(), 12.5), p = lmap.project(LL[ids[i]], z).add([0, 50]); reduce ? lmap.setView(lmap.unproject(p, z), z) : lmap.flyTo(lmap.unproject(p, z), z, { duration: .7 }); }
}

/* ============ ΙΔΕΕΣ ============ */
function pickBar() {
  const on = exOn(), g = on.reduce((a, e) => a + (e.g || 0), 0);
  return on.length ? `<div class="pbar"><span><b>${on.length} ${on.length === 1 ? 'επιλογή' : 'επιλογές'}</b><small>${g ? `+${g} GEL, ~${eur(g)} € το άτομο` : 'χωρίς επιπλέον κόστος'}</small></span><button data-share>${IC.share}Στείλ' το στην παρέα</button></div>` : '';
}
function viewExtras() {
  return `<div class="pad"><h1 class="h1">Ιδέες για έξτρα</h1><p class="lead">Πάτα το + σε ό,τι ψήνεσαι. Μπαίνει μόνο του στη σωστή μέρα και στο κόστος.</p>
  <button class="deckcta" data-deck><span class="fan"><img ${pi('para1', small)} alt=""><img ${pi('wFab', small)} alt=""><img ${pi('wPowder', small)} alt=""></span><span><b>Διάλεξε με swipe</b><small>${EXTRAS.length} ιδέες, δύο λεπτά. Δεξιά αν ψήνεσαι.</small></span>${IC.chev}</button></div>
  <div id="pbar" class="pbar-w">${pickBar()}</div>
  ${Object.entries(CATS).map(([k, n]) => { const l = EXTRAS.filter(e => e.cat === k); return `<section class="cat" style="--c:${CATC[k]}"><h2>${IC[CATI[k]]}${n}<small>${l.length}</small></h2><div class="rail">${l.map(xcard).join('')}</div></section>`; }).join('')}
  <div class="pad"><details class="acc"><summary>${IC.warn}<b>Αν κλείσουν τα λιφτ από αέρα</b>${IC.chev}</summary><div><p>Χιονοπέδιλα στην κοιλάδα Khada, spa, khinkali με κρασί, ή κατεβαίνετε στο Ανανούρι και στη Μτσχέτα.</p></div></details>
  <details class="acc"><summary>${IC.music}<b>Γιατί δεν έχει Bassiani και KHIDI</b>${IC.chev}</summary><div><p>Τα δύο μεγάλα techno clubs της Τιφλίδας ανοίγουν μόνο Παρασκευή και Σάββατο, από τις 23:00 ή τα μεσάνυχτα. Το λεωφορείο σας φεύγει Σάββατο 23:00. Χωράνε μόνο αν πάτε στο Κουταΐσι με ταξί ή transfer γύρω στις 00:30, για να είστε στο αεροδρόμιο κατά τις 04:30. Είσοδος περίπου 20–50 GEL με εισιτήριο online.</p></div></details>
  <details class="acc"><summary>${IC.home}<b>Γιατί δεν πάμε Kazbegi</b>${IC.chev}</summary><div><p>Ο δρόμος Γκουνταούρι–Kobi κλείνει συχνά τον χειμώνα και θα έτρωγε μια μέρα από το board. Αν κλείσουν τα λιφτ και ο δρόμος είναι ανοιχτός, αξίζει.</p></div></details></div>`;
}

/* ============ ΧΡΗΣΙΜΑ ============ */
const USE = [['cost', 'euro', 'Κόστος', () => `~${eur(total().all)} € το άτομο`], ['check', 'check', 'Τι να πάρω', () => `${ckDone()} από ${ckAll.length} έτοιμα`], ['docs', 'id', 'Ταυτότητα, ασφάλεια', () => 'Διάβασέ το πρώτο'], ['phones', 'call', 'Τηλέφωνα', () => 'Κλήση με ένα πάτημα'], ['road', 'car', 'Στον δρόμο', () => 'Χιόνι, λάστιχα, αλυσίδες'], ['food', 'food', 'Τι θα φάμε', () => 'Khinkali και παρέα'], ['install', 'phone', 'Στο κινητό σου', () => 'Ανοίγει και χωρίς σήμα'], ['about', 'cam', 'Πηγές, φωτογραφίες', () => 'Τι δεν είναι σίγουρο']];
const viewMore = () => `<div class="pad"><h1 class="h1">Χρήσιμα</h1><div class="use">${USE.map(u => `<a href="#/${u[0]}">${IC[u[1]]}<b>${u[2]}</b><small>${u[3]()}</small></a>`).join('')}</div></div>`;
function viewCost() {
  const ck = S.mode === 'cheap' ? 'c' : 'v', t = total(), mx = Math.max(...COSTS.map(c => c.v));
  const bar = (n, x, g, c) => `<li><div><b>${n}</b><span>${g} GEL <i>~${eur(g)} €</i></span></div><u style="--w:${Math.min(1, g / mx)};${c ? `--c:${c}` : ''}"></u><small>${x || ''}</small></li>`;
  const exs = exOn(), priced = exs.filter(e => e.g), ask = exs.filter(e => e.g == null);
  return `<div class="pad"><section class="tot"><small>Ανά άτομο</small><b><span id="totE">${eur(t.all)}</span> €</b><p>${t.all} GEL. Και οι τέσσερις μαζί ~${eur(t.all * 4)} €.</p></section>
  <div class="seg" role="group" aria-label="Προϋπολογισμός"><i style="transform:translateX(${ck === 'c' ? 100 : 0}%)"></i><button data-mode="normal" aria-pressed="${ck === 'v'}">Κανονικό</button><button data-mode="cheap" aria-pressed="${ck === 'c'}">Οικονομικό</button></div>
  <h2 class="h2">Βασικά <span>~${eur(t.base)} €</span></h2><ul class="bars">${COSTS.map(c => bar(c.n, c.x, c[ck])).join('')}</ul>
  <label class="sw"><input type="checkbox" id="outfit" ${S.outfit ? 'checked' : ''}><span><b>Νοικιάζω και ρούχα</b><small>${OUTFIT.n}, +${OUTFIT.v} GEL (~${eur(OUTFIT.v)} €)</small></span><i></i></label>
  <h2 class="h2">Έξτρα <span>~${eur(t.ex)} €</span></h2>${priced.length ? `<ul class="bars">${priced.map(e => bar(e.n, `${dname(e.d)}${e.est ? ', εκτίμηση' : ''}`, e.g, CATC[e.cat])).join('')}</ul>` : `<a class="empty" href="#/extras"><span>Δεν έχεις διαλέξει κάτι με κόστος. Δες τις ιδέες.</span>${IC.chev}</a>`}${ask.length ? `<p class="fine">Χωρίς τιμή ακόμη: ${ask.map(e => e.n).join(', ')}.</p>` : ''}
  <p class="fine">Δεν περιλαμβάνει αεροπορικά, διαμονή και ασφάλεια. 1 € ≈ ${RATE} GEL. Αυτοκίνητο, βενζίνη, φαγητό και ποτά είναι εκτιμήσεις. Οι άλλες τιμές είναι από τους παρόχους, Δεκέμβριος 2026.</p></div>`;
}
const viewCheck = () => `<div class="pad"><section class="ckh"><svg viewBox="0 0 64 64" class="ring"><circle cx="32" cy="32" r="27"/><circle cx="32" cy="32" r="27" class="ring-v" pathLength="1" style="stroke-dashoffset:${1 - ckDone() / ckAll.length}"/></svg><p><b id="ckn">${ckDone()} από ${ckAll.length}</b>Τα τσεκ μένουν μόνο στο δικό σου κινητό.</p></section>
  ${CHECK.map(([h, l], g) => `<h2 class="h2">${h}</h2><div class="cks">${l.map((t, i) => `<label><input type="checkbox" data-ck="${g}-${i}" ${S.ck[g + '-' + i] ? 'checked' : ''}><i>${IC.check}</i><span>${t}</span></label>`).join('')}</div>`).join('')}</div>`;
const viewDocs = () => `<div class="pad prose"><section class="ok"><h2>${IC.id}Η ελληνική ταυτότητα αρκεί</h2><p>Μπαίνεις στη Γεωργία χωρίς διαβατήριο και χωρίς βίζα, αλλά μόνο με τη <b>νέα ταυτότητα</b>, την κάρτα με λατινικούς χαρακτήρες. Η παλιά μπλε δεν ισχύει για ταξίδια από τις 3 Αυγούστου 2026.</p></section>
  <section class="bad"><h2>${IC.warn}Η ασφάλεια είναι υποχρεωτική</h2><p>Κάθε τουρίστας χρειάζεται ασφάλεια υγείας και ατυχήματος για όλες τις μέρες, με κάλυψη τουλάχιστον 30.000 GEL. Να γράφει ρητά <b>snowboard εκτός πίστας, paragliding και snowmobile</b>, γιατί οι απλές συνήθως τα εξαιρούν.</p></section>
  <h2 class="h2">Τι κάνεις εσύ</h2><ol class="steps"><li><b>Κοίτα την ταυτότητά σου.</b> Αν είναι η παλιά, κλείσε τώρα ραντεβού για νέα.</li><li><b>Κάνε online check-in</b> στη Wizz Air με «ID card» και τον αριθμό της ταυτότητας. Ρωτήστε τη Wizz ότι δέχεται ταυτότητα και σε αυτή την πτήση: στη σελίδα της δεν το βρήκα γραμμένο για τη Γεωργία.</li><li><b>Κράτα την ασφάλεια στο κινητό,</b> στα αγγλικά, σε PDF.</li><li><b>Στην επιστροφή</b> πέρνα από το γκισέ στο Κουταΐσι για χάρτινη κάρτα επιβίβασης, ακόμα κι αν έκανες online check-in.</li></ol></div>`;
const fmtTel = p => p.replace(/^\+995(\d{3})(\d{3})(\d+)$/, '+995 $1 $2 $3');
const telList = l => `<div class="tels">${l.map(p => `<a href="tel:${p[2]}" class="${p[3]}"><span><b>${p[0]}</b><small>${p[1]}</small><em>${fmtTel(p[2])}</em></span><i>${IC.call}</i></a>`).join('')}</div>`;
const viewPhones = () => `<div class="pad"><p class="lead">Πάτα για κλήση. Το 112 είναι για όλα: ασθενοφόρο, αστυνομία, πυροσβεστική.</p>${telList(PHONES)}</div>`;
const viewRoad = () => `<div class="pad prose"><a class="btn btn-ink wide" target="_blank" rel="noopener" href="https://georoad.gov.ge">${IC.web}Δες αν οι δρόμοι είναι ανοιχτοί</a><ol class="steps"><li><b>Λάστιχα.</b> Χειμερινά υποχρεωτικά στα ορεινά από 1 Δεκεμβρίου ως 1 Μαρτίου. Η αστυνομία μπορεί να ζητήσει και αλυσίδες.</li><li><b>Ως το Γκουνταούρι</b> ο δρόμος κλείνει σπάνια. Μετά το Γκουνταούρι, προς Kobi, κλείνει συχνά.</li><li><b>Τρίτη και Σάββατο</b> οδηγεί όποιος έχει κοιμηθεί περισσότερο. Συμφωνήστε το από το προηγούμενο βράδυ.</li><li><b>Μηδέν αλκοόλ</b> για όποιον οδηγεί.</li><li><b>Κατεβάστε offline χάρτες</b> στο Google Maps για Τιφλίδα, Γκουνταούρι και Τσάλκα.</li></ol></div>`;
const FOOD = [['wKhin', 'Khinkali', 'Πιάνεις από το κοτσάνι, δαγκώνεις λίγο, ρουφάς τον ζωμό και μετά τρως. Το κοτσάνι μένει στο πιάτο.'], ['adjar', 'Adjaruli khachapuri', 'Βάρκα με τυρί, αυγό και βούτυρο. Μία φτάνει για δύο.'], ['food', 'Στρογγυλό khachapuri', 'Η κλασική τυρόπιτα, θα τη βρείτε παντού.'], ['wWine', 'Κρασί από πιθάρι', 'Ζητήστε «amber». Και chacha, ποτέ πριν από board ή τιμόνι.']];
const viewFood = () => `<div class="foods">${FOOD.map(f => `<figure><img ${pi(f[0], big)} alt="" loading="lazy"><figcaption><b>${f[1]}</b><span>${f[2]}</span></figcaption></figure>`).join('')}</div><div class="pad"><p class="lead">Μετά το χιόνι: mtsvadi (σουβλάκι), ojakhuri, lobio, σούπα kharcho. Στην Τιφλίδα δοκιμάστε Zakhar Zakharich για khinkali και Shavi Lomi για κάτι πιο μοντέρνο.</p></div>`;
const viewInstall = () => `<div class="pad prose"><p class="lead">Μπαίνει στην αρχική οθόνη σαν εφαρμογή και ανοίγει χωρίς σήμα, ακόμα και στο λιφτ.</p><button class="btn btn-ink wide" id="inst" ${deferred ? '' : 'hidden'}>${IC.plus}Εγκατάσταση τώρα</button>
  <h2 class="h2">iPhone</h2><ol class="steps"><li>Άνοιξε το link στο <b>Safari</b>.</li><li>Πάτα το κουμπί <b>κοινοποίησης</b> ${IC.share}</li><li>Διάλεξε <b>«Προσθήκη στην οθόνη Αφετηρίας»</b>.</li></ol><h2 class="h2">Android</h2><ol class="steps"><li>Άνοιξε το link στο <b>Chrome</b>.</li><li>Πάτα το μενού <b>⋮</b> πάνω δεξιά.</li><li>Διάλεξε <b>«Εγκατάσταση εφαρμογής»</b>.</li></ol><p class="fine" id="offst"></p><p class="fine">Χωρίς σήμα δεν δουλεύουν η πλοήγηση στο Google Maps, ο καιρός και οι δρόμοι στον χάρτη.</p></div>`;
const viewAbout = () => `<div class="pad prose"><h2 class="h2">Τι πρέπει να επιβεβαιώσουμε</h2><ol class="steps"><li><b>Λεωφορεία Φεβρουαρίου.</b> Το 23:00 υπήρχε στο πρόγραμμα του Δεκεμβρίου.</li><li><b>Diamond Bridge.</b> Οι πηγές γράφουν είσοδο 59 ή 79 GEL.</li><li><b>Νυχτερινό σκι.</b> Τις προηγούμενες χρονιές ήταν Παρασκευή και Σάββατο.</li><li><b>Αυτοκίνητο.</b> Η τιμή για τις δικές μας μέρες.</li></ol><p class="fine">Τιμές και ώρες από georgianbus.com, smartcase.ge, geo-lander.com, sundanceski.ge, gudauri.com, skyatlantida.com, georgiaparagliding.com, bord.ge, mfa.gr, astynomia.gr. Τελευταίος έλεγχος 31/12/2026. Καιρός από το <a href="https://open-meteo.com" target="_blank" rel="noopener">Open-Meteo</a>, χάρτης από το <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>.</p>
  <h2 class="h2">Φωτογραφίες</h2><p class="fine">Όλες από το Wikimedia Commons, περικομμένες. ${[...new Set(Object.values(CREDITS))].join(' · ')}. Επίσης: Alexey Okhrimenko, Dmitry A. Mottl, Reda Kerbush, Marcin Konsek, Abramia Giorgi, Peyman Zehtab Fard, Levan Gokadze, Андрей Бобровский, Skyatlantid, Rudolph A. Furtado, Daviti Zhorzholiani, Eugene Krasnaok (CC0, CC BY, CC BY-SA). Πολλές είναι καλοκαιρινές: τον Φεβρουάριο περίμενε χιόνι.</p></div>`;

/* ============ ΦΥΛΛΟ ΛΕΠΤΟΜΕΡΕΙΩΝ ============ */
function gallery(keys, note) {
  return `<figure class="gal"><div class="gal-s">${keys.map(k => `<img ${pi(k, big)} alt="">`).join('')}</div>${keys.length > 1 ? `<div class="dots">${keys.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}${note ? `<figcaption>${note}</figcaption>` : ''}</figure>`;
}
function spotHtml(id, o = {}) {
  const s = SPOTS[id], e = o.extra, price = e ? e.g : s.g, tips = [...(o.tips || []), ...(s.tips || [])];
  const keys = e && XPIC[e.id] ? [...new Set([XPIC[e.id], ...(GAL[id] || [])])] : GAL[id] || ['wUns'];
  const on = e && S.ex[e.id];
  return `${gallery(keys, GENERIC[id])}<div class="sb"><h2>${o.title || s.n}</h2>${o.when ? `<p class="when">${o.when}</p>` : ''}${o.x ? `<p class="sb-x">${o.x}</p>` : ''}<p>${s.t}</p>
  ${price !== undefined ? `<p class="price">${money(price, e && e.est)}${e && e.g ? '<small>το άτομο</small>' : ''}</p>` : ''}
  ${e ? `<button class="tog ${on ? 'on' : ''}" data-ex="${e.id}">${on ? IC.check + '<span>Είναι στο πλάνο. Βγάλ’ το</span>' : IC.plus + '<span>Βάλ’ το στο πλάνο</span>'}</button>` : ''}
  ${tips.length ? `<h3>Καλό να ξέρεις</h3><ul class="tips">${tips.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
  <h3>Κι άλλες φωτογραφίες</h3><p class="plinks"><a target="_blank" rel="noopener" href="https://www.instagram.com/explore/tags/${TAGS[id] || 'gudauri'}/">Instagram</a><a target="_blank" rel="noopener" href="https://www.pinterest.com/search/pins/?q=${enc(s.q)}">Pinterest</a><a target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q=${enc(s.q)}">Google</a></p></div>
  <div class="acts"><a class="go" target="_blank" rel="noopener" href="${mapDir(s.q)}">${IC.nav}Πλοήγηση</a>${s.phone ? `<a class="tel" href="tel:${s.phone}">${IC.call}Κλήση</a>` : ''}${s.site ? `<a target="_blank" rel="noopener" href="${s.site}" aria-label="Ιστοσελίδα">${IC.web}${s.phone ? '' : 'Σελίδα'}</a>` : ''}<a target="_blank" rel="noopener" href="${mapOpen(s.q)}" aria-label="Άνοιγμα στο Google Maps">${IC.pin}${s.phone || s.site ? '' : 'Google Maps'}</a></div>`;
}
function itemHtml(day, i) {
  const d = DAYOF[day], it = d.items[i], all = dayItems(d).filter(x => !x.ex), j = all.findIndex(x => x.i === i), nx = all[j + 1];
  const when = `${dname(day)}, ${it.tm}${it.dur ? `, ${it.dur}` : ''}`;
  const foot = nx ? `<button class="nextst" data-item="${day}:${nx.i}"><small>Μετά, στις ${nx.tm}</small><b>${nx.t}</b>${IC.chev}</button>` : '';
  if (it.s) return spotHtml(it.s, { title: it.t, x: it.x, tips: it.tips, when }).replace('<h3>Κι άλλες', foot + '<h3>Κι άλλες');
  return `<figure class="gal gal-i">${IC[it.ic] || IC.pin}</figure><div class="sb"><h2>${it.t}</h2><p class="when">${when}</p>${it.x ? `<p class="sb-x">${it.x}</p>` : ''}${it.tips ? `<h3>Καλό να ξέρεις</h3><ul class="tips">${it.tips.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}${foot}</div>`;
}
const extraHtml = id => { const e = EXTRAS.find(x => x.id === id); return spotHtml(e.s, { extra: e, title: e.n, x: e.x, when: `${dname(e.d)}, ${tmLabel(e.tm)}` }); };
const sosHtml = () => `<div class="sb sb-sos"><h2>Έκτακτη ανάγκη</h2><a class="c112" href="tel:112">${IC.call}<span><b>Κάλεσε 112</b><small>Ασθενοφόρο, αστυνομία, πυροσβεστική</small></span></a><h3>Τι λες</h3><ul class="tips"><li>Πού είσαι: «Gudauri, ski resort» ή τη διεύθυνση του καταλύματος.</li><li>Στην πίστα, ειδοποίησε πρώτα τον υπάλληλο στο πιο κοντινό λιφτ. Η ομάδα διάσωσης φτάνει πιο γρήγορα.</li><li>Μετά πάρε την ασφαλιστική σου. Το τηλέφωνο είναι στο συμβόλαιο.</li></ul><h3>Ελληνικές αρχές</h3>${telList(PHONES.slice(1, 3))}</div>`;

/* ============ ΑΝΟΙΓΜΑ / ΚΛΕΙΣΙΜΟ, με το «πίσω» του κινητού ============ */
let over = null, lastFocus = null;
const inert = v => ['#view', '#nav', '#top'].forEach(s => { $(s).inert = v; });
function pushOver(kind) { $('#toast').classList.remove('show'); if (!over) { lastFocus = document.activeElement; history.pushState({ over: 1 }, ''); } over = kind; document.body.classList.add('lock'); inert(true); }
function openSheet(html) {
  const sh = $('#sheet'), card = $('.sheet-card'), swap = over === 'sheet';
  if (over === 'full') hideFull();
  const put = () => { $('#sheet-body').innerHTML = html; card.scrollTop = 0; };
  if (swap && !reduce) { card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap'); }
  put(); pushOver('sheet'); card.style.transform = '';
  if (sh.hidden) { sh.hidden = false; void sh.offsetWidth; sh.classList.add('open'); }
  card.focus({ preventScroll: true });
}
function hideSheet() { const sh = $('#sheet'); sh.classList.remove('open'); $('.sheet-card').style.transform = ''; setTimeout(() => { if (!sh.classList.contains('open')) sh.hidden = true; }, reduce ? 0 : 320); }
function hideFull() { const f = $('#full'); stopStory(); f.classList.remove('open'); setTimeout(() => { if (!f.classList.contains('open')) { f.hidden = true; f.innerHTML = ''; } }, reduce ? 0 : 280); }
function dismiss() { if (!over) return; over === 'sheet' ? hideSheet() : hideFull(); over = null; document.body.classList.remove('lock'); inert(false); if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true }); render(true); }
const close = () => { if (over) history.back(); };
function openFull(html, cls) { const f = $('#full'); if (over === 'sheet') hideSheet(); f.className = 'full ' + cls; f.innerHTML = html; f.hidden = false; void f.offsetWidth; f.classList.add('open'); pushOver('full'); f.focus({ preventScroll: true }); }

let toastT; function toast(m, act) { const t = $('#toast'); t.innerHTML = `<span>${m}</span>${act || ''}`; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3200); }

/* ============ ΙΣΤΟΡΙΑ ============ */
let st = null;
function stopStory() { if (st) { cancelAnimationFrame(st.raf); st = null; } }
function openStory() {
  openFull(`<div class="sy-bars">${STORY.map(() => '<i><u></u></i>').join('')}</div><button class="ic sy-x" data-close aria-label="Κλείσιμο">${IC.x}</button>
  ${STORY.map((s, i) => `<section class="sy" data-sy="${i}"><img ${i < 2 ? 'src' : 'data-src'}="${big(s.img)}" style="object-position:${s.pos}" alt=""><div><h2>${s.h}</h2><p>${s.p}</p>${s.end ? `<button class="btn btn-w" data-deck>${IC.star}Διάλεξε ιδέες</button><button class="btn btn-g" data-goday="mon">Δες τις μέρες</button>` : ''}</div></section>`).join('')}
  <button class="sy-t sy-p" data-syp aria-label="Προηγούμενο"></button><button class="sy-t sy-n" data-syn aria-label="Επόμενο"></button>`, 'story');
  st = { i: -1, t: 0, hold: false, last: performance.now() }; storyGo(0);
  const tick = n => { if (!st) return; const dt = Math.min(60, n - st.last); st.last = n; if (!st.hold && !reduce && !document.hidden) st.t += dt; const k = clamp(st.t / 6500, 0, 1), u = $$('.sy-bars u')[st.i]; if (u) u.style.transform = `scaleX(${reduce ? 1 : k})`; if (k >= 1 && st.i < STORY.length - 1) storyGo(st.i + 1); if (st) st.raf = requestAnimationFrame(tick); };
  st.raf = requestAnimationFrame(tick);
}
function storyGo(i) {
  if (!st || i < 0) return; if (i >= STORY.length) return; st.i = i; st.t = 0;
  $$('.sy').forEach((s, j) => { s.classList.toggle('on', j === i); s.inert = j !== i; if (Math.abs(j - i) <= 1) { const im = $('img', s); if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } } });
  $$('.sy-bars u').forEach((u, j) => { u.style.transform = `scaleX(${j < i ? 1 : 0})`; });
}

/* ============ SWIPE ============ */
let dk = null;
function openDeck() {
  dk = { l: EXTRAS.filter(e => !S.ex[e.id]), i: 0, yes: [], hist: [] };
  if (!dk.l.length) dk.l = EXTRAS.slice();
  openFull(`<div class="dk-h"><span id="dkN"></span><button class="ic" data-close aria-label="Κλείσιμο">${IC.x}</button></div><div class="dk-s" id="dkS"></div><div class="dk-b"><button class="dk-no" data-dk="0" aria-label="Άσε">${IC.x}<small>Άσε</small></button><button class="dk-un" data-dkun aria-label="Αναίρεση">${IC.back}</button><button class="dk-yes" data-dk="1" aria-label="Ψήνομαι">${IC.check}<small>Ψήνομαι</small></button></div>`, 'deck');
  drawDeck();
}
const dkCard = (e, n) => `<article class="dc" style="--n:${n};--c:${CATC[e.cat]}"><span class="dc-i ${isNight(e) ? 'nite' : ''}"><img ${pi(exPic(e), big)} alt="" draggable="false">${isNight(e) ? IC.music : ''}</span><div><small>${IC[CATI[e.cat]]}${CATS[e.cat]}</small><h2>${e.n}</h2><p>${e.x}</p><p class="dc-m"><b>${eurTag(e)}</b><span>${dname(e.d)}, ${tmLabel(e.tm)}</span></p></div><em class="y">Ψήνομαι</em><em class="n">Άσε</em></article>`;
function drawDeck() {
  const s = $('#dkS'); if (!s) return; const l = dk.l.slice(dk.i, dk.i + 3);
  $('#dkN').textContent = dk.i < dk.l.length ? `${dk.i + 1} από ${dk.l.length}` : 'Έτοιμο';
  $('.dk-un').disabled = !dk.hist.length;
  if (!l.length) {
    const on = exOn(), g = on.reduce((a, e) => a + (e.g || 0), 0); $('.dk-b').hidden = true;
    s.innerHTML = `<div class="dk-end"><h2>${on.length ? `Ψήνεσαι για ${on.length}` : 'Δεν διάλεξες κάτι'}</h2>${on.length ? `<ul>${on.map(e => `<li><img ${pi(exPic(e), small)} alt=""><span><b>${e.n}</b><small>${dname(e.d)}, ${eurTag(e)}</small></span></li>`).join('')}</ul><p>${g ? `Μαζί ~${eur(g)} € το άτομο.` : ''}</p><button class="btn btn-w" data-share>${IC.share}Στείλ' το στην παρέα</button>` : '<p>Μπορείς να ξαναπεράσεις τις ιδέες όποτε θες.</p>'}<button class="btn btn-g" data-close>Κλείσιμο</button></div>`; return;
  }
  s.innerHTML = l.map(dkCard).reverse().join(''); drag(s.lastElementChild);
}
function dkGo(yes, el = $('#dkS .dc:last-child'), vx = 0) {
  const e = dk && dk.l[dk.i]; if (!e || !el || dk.busy) return; dk.busy = true; buzz(yes ? 14 : 6);
  dk.hist.push([e.id, !!S.ex[e.id]]); if (yes) S.ex[e.id] = true; save();
  el.style.transition = reduce ? 'none' : 'transform .32s cubic-bezier(.4,0,.8,.6),opacity .32s'; el.style.transform = `translate(${yes ? 130 : -130}%,${-20 + vx}px) rotate(${yes ? 18 : -18}deg)`; el.style.opacity = 0; el.style.setProperty(yes ? '--y' : '--no', 1);
  $$('#dkS .dc').slice(0, -1).forEach(c => c.style.setProperty('--n', c.style.getPropertyValue('--n') - 1));
  setTimeout(() => { if (!dk) return; dk.i++; dk.busy = false; drawDeck(); }, reduce ? 0 : 270);
}
function drag(c) {
  if (!c) return; let x0, y0, dx = 0, id = null;
  c.addEventListener('pointerdown', e => { if (dk.busy) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; dx = 0; c.setPointerCapture(id); c.style.transition = 'none'; });
  c.addEventListener('pointermove', e => { if (e.pointerId !== id) return; dx = e.clientX - x0; const dy = (e.clientY - y0) * .35; c.style.transform = `translate(${dx}px,${dy}px) rotate(${dx / 18}deg)`; c.style.setProperty('--y', clamp(dx / 90, 0, 1)); c.style.setProperty('--no', clamp(-dx / 90, 0, 1)); });
  const up = e => { if (e.pointerId !== id) return; id = null; if (Math.abs(dx) > 90 && e.type === 'pointerup') return dkGo(dx > 0, c); c.style.transition = 'transform .35s cubic-bezier(.2,1.4,.4,1)'; c.style.transform = ''; c.style.setProperty('--y', 0); c.style.setProperty('--no', 0); };
  c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
}

/* ============ ΚΟΙΝΟΠΟΙΗΣΗ ============ */
const pickUrl = () => `${SITE}#/pick/${exOn().map(e => e.id).join('.')}`;
function share() {
  const on = exOn(); if (!on.length) return toast('Διάλεξε πρώτα κάτι από τις ιδέες');
  const text = `Για Γεωργία ψήνομαι για: ${on.map(e => e.n).join(', ')}. Εσύ;`, url = pickUrl();
  if (navigator.share) return navigator.share({ title: 'Γεωργία 2027', text, url }).catch(() => {});
  const full = enc(text + ' ' + url);
  openSheet(`<div class="sb sb-sos"><h2>Στείλ' το στην παρέα</h2><p>${text}</p><div class="shs"><a class="btn wide" target="_blank" rel="noopener" href="https://wa.me/?text=${full}">WhatsApp</a><a class="btn wide" href="viber://forward?text=${full}">Viber</a><button class="btn btn-ink wide" data-copy="${url}">Αντιγραφή link</button></div></div>`);
}
function picked(ids) {
  const l = ids.split('.').map(i => EXTRAS.find(e => e.id === i)).filter(Boolean); history.replaceState(null, '', '#/extras'); render();
  if (!l.length) return;
  openSheet(`<div class="sb sb-sos"><h2>Ένας φίλος ψήνεται για ${l.length === 1 ? 'αυτό' : `αυτά τα ${l.length}`}</h2><ul class="plist">${l.map(e => `<li><img ${pi(exPic(e), small)} alt=""><span><b>${e.n}</b><small>${dname(e.d)}, ${eurTag(e)}</small></span>${S.ex[e.id] ? `<i>${IC.check}κι εσύ</i>` : ''}</li>`).join('')}</ul><button class="tog" data-addall="${l.map(e => e.id).join('.')}">${IC.plus}<span>Ψήνομαι κι εγώ, βάλ' τα όλα</span></button><button class="btn wide" data-deck>Θέλω να διαλέξω μόνος μου</button></div>`);
}

/* ============ ΚΑΙΡΟΣ ============ */
const WX = c => c < 2 ? 'Καθαρός' : c < 4 ? 'Συννεφιά' : c < 50 ? 'Ομίχλη' : c < 70 ? (c > 65 ? 'Παγωμένη βροχή' : 'Βροχή') : c < 80 ? 'Χιόνι' : c < 83 ? 'Μπόρες' : c < 90 ? 'Χιόνι' : 'Καταιγίδα';
function drawWx(w) {
  const el = $('#wx'); if (!el || !w) return;
  const f = (d, n, sn) => `<div><small>${n}</small><b>${Math.round(d.current.temperature_2m)}°</b><span>${WX(d.current.weather_code)}${sn ? `, αέρας ${Math.round(d.current.wind_speed_10m)} km/h` : ''}</span>${sn ? `<em>${d.daily.snowfall_sum.reduce((a, b) => a + (b || 0), 0) >= 1 ? `${Math.round(d.daily.snowfall_sum.reduce((a, b) => a + (b || 0), 0))} cm φρέσκο σε 3 μέρες` : 'Χωρίς νέο χιόνι σε 3 μέρες'}</em>` : ''}</div>`;
  el.innerHTML = `<section class="sec"><h2>Ο καιρός εκεί</h2></section><div class="wx">${f(w[0], 'Γκουνταούρι, 2.200 μ.', 1)}${f(w[1], 'Τιφλίδα')}</div><p class="fine">${Date.now() - w.at < 36e5 ? 'Τώρα' : 'Τελευταία ενημέρωση ' + new Date(w.at).toLocaleString('el', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })}, από το Open-Meteo.</p>`;
}
let wx = null; try { wx = JSON.parse(localStorage.getItem('g27wx')); } catch (e) {}
async function loadWx() {
  drawWx(wx); if (wx && Date.now() - wx.at < 30 * 6e4) return;
  try { const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=42.4775,41.6929&longitude=44.479,44.8082&elevation=2200,450&current=temperature_2m,weather_code,wind_speed_10m&daily=snowfall_sum&forecast_days=3&timezone=Asia%2FTbilisi'); const j = await r.json(); if (!Array.isArray(j)) return; wx = { 0: j[0], 1: j[1], at: Date.now() }; try { localStorage.setItem('g27wx', JSON.stringify(wx)); } catch (e) {} drawWx(wx); } catch (e) {}
}

/* ============ ΧΙΟΝΙ ============ */
let snowRaf = 0;
function snow() {
  cancelAnimationFrame(snowRaf); const c = $('#snow'); if (!c || reduce) return;
  const g = c.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1), W = c.width = c.offsetWidth * dpr, H = c.height = c.offsetHeight * dpr;
  const fl = Array.from({ length: 46 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: (.7 + Math.random() * 2) * dpr, v: (.25 + Math.random() * .7) * dpr, p: Math.random() * 6 }));
  const f = t => { if (!c.isConnected) return; snowRaf = requestAnimationFrame(f); if (over || scrollY > innerHeight) return; g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); fl.forEach(s => { s.y += s.v; s.x += Math.sin(t / 1400 + s.p) * .3 * dpr; if (s.y > H) { s.y = -5; s.x = Math.random() * W; } g.moveTo(s.x + s.r, s.y); g.arc(s.x, s.y, s.r, 0, 7); }); g.fill(); };
  snowRaf = requestAnimationFrame(f);
}

/* ============ ΔΡΟΜΟΛΟΓΗΣΗ ============ */
const TABS = [['home', 'home', 'Αρχική'], ['days', 'days', 'Μέρες'], ['map', 'map', 'Χάρτης'], ['extras', 'star', 'Ιδέες'], ['more', 'more', 'Χρήσιμα']];
const R = { home: [viewHome, 'Γεωργία 2027'], days: [viewDays, 'Μέρες'], map: [viewMap, 'Χάρτης'], extras: [viewExtras, 'Ιδέες'], more: [viewMore, 'Χρήσιμα'], cost: [viewCost, 'Κόστος', 'more'], check: [viewCheck, 'Τι να πάρω', 'more'], docs: [viewDocs, 'Ταυτότητα και ασφάλεια', 'more'], phones: [viewPhones, 'Τηλέφωνα', 'more'], road: [viewRoad, 'Στον δρόμο', 'more'], food: [viewFood, 'Τι θα φάμε', 'more'], install: [viewInstall, 'Στο κινητό σου', 'more'], about: [viewAbout, 'Πηγές και φωτογραφίες', 'more'] };
const OLD = { guide: 'more', '': 'home' };
let route = null, deferred = null;
const hashRoute = () => { const h = location.hash.replace(/^#\/?/, ''); return R[h] ? h : OLD[h] || 'home'; };
$('#nav').insertAdjacentHTML('beforeend', TABS.map(t => `<a href="#/${t[0]}" data-tab="${t[0]}">${IC[t[1]]}<span>${t[2]}</span>${t[0] === 'extras' ? '<em id="badge" hidden></em>' : ''}</a>`).join(''));
$('#topBack').innerHTML = IC.back; $('.sheet-top .ic').innerHTML = IC.x;
function chrome() {
  const tab = R[route][2] || route, i = TABS.findIndex(t => t[0] === tab);
  $('#nav').style.setProperty('--i', i); $$('#nav a').forEach(a => { const on = a.dataset.tab === tab; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  $('#topTitle').textContent = R[route][1]; $('#topBack').hidden = !R[route][2]; document.body.dataset.route = route;
  const n = exOn().length; $('#badge').hidden = !n; $('#badge').textContent = n; onScroll();
}
function render(keep) {
  const same = keep && route === hashRoute(), y = scrollY, rs = same ? $$('.rail').map(r => r.scrollLeft) : [];
  route = hashRoute();
  if (same && route === 'map') return chrome();
  $('#view').innerHTML = R[route][0](); chrome();
  if (!same) scrollTo(0, 0); else { scrollTo(0, y); $$('.rail').forEach((r, i) => { r.scrollLeft = rs[i] || 0; }); }
  const sel = dayX(curDay()); if (route === 'home' || route === 'days') riderX == null ? placeRider(sel) : (placeRider(riderX), moveRider(sel));
  if (route === 'home') { if (same) $('.hh').classList.add('still'); snow(); loadWx(); }
  if (route === 'map') initMap();
  if (route === 'days' && !same && during()) { const n = $('.st.now'); if (n) setTimeout(() => n.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }), 400); }
  if (route === 'install') offState();
}
const depth = r => R[r] && R[r][2] ? 10 : TABS.findIndex(t => t[0] === r);
function trans(fn, to) {
  if (!document.startViewTransition || reduce || document.hidden) return fn();
  document.documentElement.dataset.dir = depth(to) >= depth(route) ? 'f' : 'b';
  try { document.startViewTransition(fn); } catch (e) { fn(); }
}
function go(r) {
  if (over) { over === 'sheet' ? hideSheet() : hideFull(); over = null; document.body.classList.remove('lock'); inert(false); history.replaceState(null, '', '#/' + r); return trans(() => render(), r); }
  if (r === route) return scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  history.pushState(null, '', '#/' + r); trans(() => render(), r);
}
addEventListener('popstate', () => {
  if (over) return dismiss();
  const p = location.hash.match(/^#\/pick\/([\w.]+)/); if (p) return picked(p[1]);
  const to = hashRoute(); if (to !== route) trans(() => render(), to);
});

/* ============ ΜΕΡΑ: αλλαγή ============ */
function setDay(id, viaDrag) {
  const a = DAYS.findIndex(d => d.id === curDay()), b = DAYS.findIndex(d => d.id === id); if (a === b && !viaDrag) return;
  S.day = id; save(); buzz();
  $$('.prof-d button').forEach(x => { const on = x.dataset.day === id; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
  moveRider(dayX(id));
  if (route === 'home') { const p = $('#peek'); p.innerHTML = dayPeek(id); if (!reduce) p.firstElementChild.animate([{ opacity: 0, transform: `translateX(${b > a ? 26 : -26}px)` }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' }); return; }
  const p = $('#pane'); p.innerHTML = dayPane(id); p.style.transform = ''; scrollTo(0, 0);
  if (!reduce) p.animate([{ opacity: .2, transform: `translateX(${b > a ? 60 : -60}px)` }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' });
  onScroll();
}
/* σύρσιμο ανάμεσα στις μέρες: ακολουθεί το δάχτυλο */
let sw = null;
$('#view').addEventListener('touchstart', e => { sw = route === 'days' && e.touches.length === 1 && !e.target.closest('.rail,.dstrip') ? { x: e.touches[0].clientX, y: e.touches[0].clientY, d: 0, lock: null } : null; }, { passive: true });
$('#view').addEventListener('touchmove', e => {
  if (!sw) return; const dx = e.touches[0].clientX - sw.x, dy = e.touches[0].clientY - sw.y;
  if (sw.lock === null && Math.hypot(dx, dy) > 10) sw.lock = Math.abs(dx) > Math.abs(dy) * 1.4; if (!sw.lock) return;
  if (e.cancelable) e.preventDefault(); const i = DAYS.findIndex(d => d.id === curDay()), edge = (dx > 0 && !i) || (dx < 0 && i === 6); sw.d = dx * (edge ? .25 : .85); sw.edge = edge; $('#pane').style.transform = `translateX(${sw.d}px)`;
}, { passive: false });
const swEnd = () => { if (!sw) return; const s = sw; sw = null; if (!s.lock) return; const p = $('#pane'), i = DAYS.findIndex(d => d.id === curDay()); if (!s.edge && Math.abs(s.d) > 64) return setDay(DAYS[i + (s.d < 0 ? 1 : -1)].id, true); p.animate([{ transform: p.style.transform }, { transform: 'none' }], { duration: 220, easing: 'ease-out' }); p.style.transform = ''; };
$('#view').addEventListener('touchend', swEnd); $('#view').addEventListener('touchcancel', swEnd);

/* ============ ΚΥΛΙΣΗ: γραμμή προόδου μέρας, μπάρα πάνω ============ */
let tick = false;
function onScroll() {
  tick = false; document.body.classList.toggle('scrolled', scrollY > 40);
  if (route === 'home') { const im = $('.hh-img'); if (im && !reduce && scrollY < innerHeight) im.style.translate = `0 ${scrollY * .28}px`; }
  if (route === 'days') { const w = $('.tlw'); if (w) { const r = w.getBoundingClientRect(), mid = innerHeight * .55; w.style.setProperty('--p', clamp(mid - r.top, 0, r.height) + 'px'); $$('.st', w).forEach(s => s.classList.toggle('hit', s.getBoundingClientRect().top + 30 < mid)); } }
}
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
document.addEventListener('scroll', e => { const s = e.target; if (!s.classList || !s.classList.contains('gal-s')) return; const i = Math.round(s.scrollLeft / s.clientWidth); $$('.dots i', s.parentNode).forEach((d, j) => d.classList.toggle('on', i === j)); }, true);

/* ============ ΠΛΑΝΟ ============ */
function clash(e) { const m = t => +t.slice(0, 2) * 60 + +t.slice(3); return exOn().find(o => o.id !== e.id && o.d === e.d && Math.abs(m(o.tm) - m(e.tm)) < 75); }
function toggleEx(id) {
  const e = EXTRAS.find(x => x.id === id); S.ex[id] = !S.ex[id]; save(); buzz(S.ex[id] ? 14 : 6);
  const c = S.ex[id] && clash(e);
  toast(S.ex[id] ? (c ? `Μπήκε ${dname(e.d)} ${tmLabel(e.tm)}. Πέφτει κοντά με «${c.n}»` : `Μπήκε στο πλάνο: ${dname(e.d)} ${tmLabel(e.tm)}`) : 'Βγήκε από το πλάνο', S.ex[id] && !over ? `<button data-goday="${e.d}">Δες το</button>` : '');
  if (over === 'sheet') { const b = $('.tog[data-ex]'); if (b) { const t = document.createElement('div'); t.innerHTML = extraHtml(id); b.replaceWith($('.tog', t)); } }
  $$(`.xc-a[data-ex="${id}"]`).forEach(b => { b.innerHTML = S.ex[id] ? IC.check : IC.plus; b.setAttribute('aria-pressed', !!S.ex[id]); b.closest('.xc').classList.toggle('on', !!S.ex[id]); if (!reduce) b.animate([{ transform: 'scale(.6)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 300 }); });
  const pb = $('#pbar'); if (pb) pb.innerHTML = pickBar();
  if (route === 'days' && !over) { const y = scrollY; $('#pane').innerHTML = dayPane(curDay()); scrollTo(0, y); }
  chrome();
}
function countTo(el, to) { const a = +el.textContent, t0 = performance.now(); if (reduce || a === to) return void (el.textContent = to); const f = t => { const k = clamp((t - t0) / 500, 0, 1); el.textContent = Math.round(a + (to - a) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
function costChange(fn) { const a = $('#totE').textContent; fn(); save(); render(true); const el = $('#totE'), to = eur(total().all); el.textContent = a; countTo(el, to); }

/* ============ ΠΑΤΗΜΑΤΑ ============ */
document.addEventListener('click', e => {
  const t = e.target.closest('a[href^="#/"],[data-close],[data-day],[data-goday],[data-item],[data-extra],[data-ex],[data-spot],[data-set],[data-mode],[data-story],[data-deck],[data-dk],[data-dkun],[data-share],[data-copy],[data-addall],[data-syp],[data-syn],#sosBtn,#topBack,#inst');
  if (!t) return; const d = t.dataset;
  if (t.matches('a[href^="#/"]')) { e.preventDefault(); return go(t.getAttribute('href').slice(2)); }
  if ('close' in d) return close();
  if (d.goday) { S.day = d.goday; save(); return route === 'days' && !over ? setDay(d.goday) : go('days'); }
  if (d.day) return setDay(d.day);
  if (d.item) { const [a, i] = d.item.split(':'); return openSheet(itemHtml(a, +i)); }
  if (d.extra) return openSheet(extraHtml(d.extra));
  if (d.ex) return toggleEx(d.ex);
  if (d.spot) { if (d.i != null && +d.i !== mSel) return selMark(+d.i, true); const x = EXTRAS.find(z => z.s === d.spot); return openSheet(x && S.mapset !== 'tue' && S.mapset !== 'sat' && d.spot !== 'gud' && d.spot !== 'bridgeD' ? extraHtml(x.id) : spotHtml(d.spot)); }
  if (d.set) return setMap(d.set);
  if (d.mode) return costChange(() => { S.mode = d.mode; });
  if ('story' in d) return openStory();
  if ('deck' in d) return openDeck();
  if (d.dk) return dkGo(d.dk === '1');
  if ('dkun' in d) { const h = dk.hist.pop(); if (h && !dk.busy) { S.ex[h[0]] = h[1]; save(); dk.i--; drawDeck(); } return; }
  if ('share' in d) return share();
  if (d.copy) return navigator.clipboard.writeText(d.copy).then(() => toast('Το link αντιγράφηκε'), () => toast('Δεν έγινε αντιγραφή. Κράτα πατημένο το link στη μπάρα.'));
  if (d.addall) { d.addall.split('.').forEach(i => { S.ex[i] = true; }); save(); toast('Μπήκαν όλα στο πλάνο'); return close(); }
  if ('syp' in d) return storyGo(st.i - 1);
  if ('syn' in d) return st.i < STORY.length - 1 ? storyGo(st.i + 1) : close();
  if (t.id === 'sosBtn') return openSheet(sosHtml());
  if (t.id === 'topBack') return history.length > 1 && history.state !== undefined && route && R[route][2] ? go(R[route][2]) : go('home');
  if (t.id === 'inst' && deferred) { deferred.prompt(); deferred = null; t.hidden = true; }
});
document.addEventListener('change', e => {
  if (e.target.id === 'outfit') costChange(() => { S.outfit = e.target.checked; });
  const k = e.target.dataset.ck; if (k) { S.ck[k] = e.target.checked; save(); buzz(); $('.ring-v').style.strokeDashoffset = 1 - ckDone() / ckAll.length; $('#ckn').textContent = `${ckDone()} από ${ckAll.length}`; }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') return close();
  if (over === 'full' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { const r = e.key === 'ArrowRight'; st ? storyGo(st.i + (r ? 1 : -1)) : dk && dkGo(r); }
});
['pointerdown', 'pointerup', 'pointercancel'].forEach(n => $('#full').addEventListener(n, () => { if (st) st.hold = n === 'pointerdown'; }));
/* κλείσιμο φύλλου με σύρσιμο κάτω */
{ const c = $('.sheet-card'); let y0 = null, d = 0;
  c.addEventListener('touchstart', e => { y0 = c.scrollTop <= 0 && !e.target.closest('.gal-s') || e.target.closest('.sheet-top') ? e.touches[0].clientY : c.scrollTop <= 0 ? e.touches[0].clientY : null; d = 0; }, { passive: true });
  c.addEventListener('touchmove', e => { if (y0 == null) return; d = e.touches[0].clientY - y0; if (d > 6 && c.scrollTop <= 0) { if (e.cancelable) e.preventDefault(); c.style.transition = 'none'; c.style.transform = `translateY(${d}px)`; } else if (d < 0) y0 = null; }, { passive: false });
  const end = () => { c.style.transition = ''; if (y0 != null && d > 110) close(); else c.style.transform = ''; y0 = null; };
  c.addEventListener('touchend', end); c.addEventListener('touchcancel', end); }

/* ============ PWA ============ */
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; const b = $('#inst'); if (b) b.hidden = false; });
async function offState() { const p = $('#offst'); if (!p) return; let ok = false; try { ok = 'serviceWorker' in navigator && !!(await navigator.serviceWorker.getRegistration())?.active; } catch (e) {} if (p.isConnected) p.textContent = ok ? 'Έχει αποθηκευτεί σε αυτό το κινητό. Ανοίγει και χωρίς σήμα.' : 'Δεν έχει αποθηκευτεί ακόμη για χρήση χωρίς σήμα. Άφησέ το ανοιχτό λίγα δευτερόλεπτα με internet.'; }
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(offState).catch(() => {}));
setInterval(() => { const c = $('#count'); if (c) c.innerHTML = countdown(); }, 30000);
history.scrollRestoration = 'manual';
{ const p = location.hash.match(/^#\/pick\/([\w.]+)/); p ? picked(p[1]) : render(); }
