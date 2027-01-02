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
let S = { ex: {}, mode: 'normal', outfit: false, ck: {}, day: null, mapset: 'all', bk: {}, mm: 'gud', gs: 'ski' };
try { Object.assign(S, JSON.parse(localStorage.getItem('g27') || '{}')); } catch (e) {}
if (!MAPSETS[S.mapset]) S.mapset = 'all';
S.mm = 'gud'; if (!SAT[S.sat]) S.sat = 'city'; if (!S.v || S.v < 12) S.bk.locker = undefined; if (S.v !== 13) { S.ck = Object.fromEntries(Object.entries(S.ck || {}).filter(x => x[0][0] === '1')); S.v = 13; }
applyPlan();
const save = () => { applyPlan(); try { localStorage.setItem('g27', JSON.stringify(S)); } catch (e) {} };
const exOn = () => EXTRAS.filter(e => S.ex[e.id]);
const atOf = (d, it) => new Date(`${d.date}T${it.tm}:00${it.gr ? '+02:00' : d.tz}`).getTime();
function dayItems(d) {
  const ex = exOn().filter(e => e.d === d.id && satOk(e.id)).map(e => ({ k: 'ex', tm: e.tm, t: e.n, x: e.x, s: e.s, ex: e.id, g: e.g, cat: e.cat }));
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
const PH = 150, yOf = m => PH - 12 - m / 2993 * (PH - 34);
const LINE = 'M' + ELEV.map(([x, m]) => `${x} ${yOf(m).toFixed(1)}`).join('L');
const AREA = LINE + `L700 ${PH + 2}L0 ${PH + 2}Z`;
function yAt(x) { for (let i = 1; i < ELEV.length; i++) if (x <= ELEV[i][0]) { const [a, m] = ELEV[i - 1], [b, n] = ELEV[i]; return yOf(m + (n - m) * (b === a ? 0 : (x - a) / (b - a))); } return yOf(10); }
const dayX = id => DAYS.findIndex(d => d.id === id) * 100 + 50;
let riderX = null;
function profile(sel, kind) {
  return `<div class="prof prof-${kind}"><div class="prof-g"><svg viewBox="0 0 700 ${PH}" preserveAspectRatio="none" aria-hidden="true">
    <path class="p-area" d="${AREA}"/><path class="p-fly" d="M20 ${yOf(10)}Q62 20 104 ${yOf(50)}M655 ${yOf(50)}Q676 20 696 ${yOf(10)}"/>
    <path class="p-line" d="${LINE}" pathLength="1"/></svg>
    <i class="rider" data-x="${dayX(sel)}"><u></u></i></div>
    <div class="prof-d" role="group" aria-label="Διάλεξε μέρα">${DAYS.map(d => `<button class="${d.id === sel ? 'on' : ''}" data-day="${d.id}" aria-pressed="${d.id === sel}" aria-label="${d.d}, ${d.t}"><small>${d.s}</small><b>${d.num}</b>${exOn().some(e => e.d === d.id) ? '<i></i>' : ''}</button>`).join('')}</div></div>`;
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
  if (ms <= 0) return `<p>${Date.now() < END ? 'Είμαστε εκεί' : 'Τι ταξίδι ήταν αυτό'}</p>`;
  return [[Math.floor(ms / 864e5), 'μέρα', 'μέρες'], [Math.floor(ms % 864e5 / 36e5), 'ώρα', 'ώρες'], [Math.floor(ms % 36e5 / 6e4), 'λεπτό', 'λεπτά']].map(x => `<span><b>${x[0]}</b>${x[0] === 1 ? x[1] : x[2]}</span>`).join('');
}
const BKX = [['plane', 'Αεροπορικά', 'Wizz Air, 1 και 7 Φεβρουαρίου'], ['bed', 'Διαμονή', 'Πάνω Γκουνταούρι, 2–6 Φεβρουαρίου']], BKN = BOOK.length + BKX.length;
const bkDone = () => BKX.length + BOOK.filter(b => S.bk[b.id] != null).length;
/* ένα μόνο «επόμενο βήμα»: πρώτα κρατήσεις, μετά βαλίτσα */
function nextStep() {
  if (Date.now() >= START) return '';
  const n = bkDone(), b = BOOK.find(x => S.bk[x.id] == null), bar = (a, t) => `<u class="nsb" aria-hidden="true">${Array.from({ length: t }, (_, i) => `<i class="${i < a ? 'on' : ''}"></i>`).join('')}</u>`;
  if (b) return `<button class="ns" data-book="${b.id}"><i>${IC[b.ic]}</i><span><small>${n} από ${BKN} έγιναν. Επόμενο:</small><b>${b.n}</b>${bar(n, BKN)}</span>${IC.chev}</button>`;
  const c = ckDone(); if (c < ckAll.length) return `<a class="ns" href="#/check"><i>${IC.bag}</i><span><small>Όλα κλεισμένα. Μένει η βαλίτσα</small><b>Τι να πάρω, ${c} από ${ckAll.length}</b></span>${IC.chev}</a>`;
  return `<p class="ns ns-ok"><i>${IC.check}</i><span><small>Όλα κλεισμένα, βαλίτσα έτοιμη</small><b>Μένει μόνο να φύγουμε</b></span></p>`;
}
function viewHome() {
  const { now, next } = nowNext();
  const live = during() && next ? `<button class="ns" data-goday="${next.d.id}"><i>${IC.play}</i><span><small>Τώρα: ${now ? now.it.t : ''}</small><b>${tmLabel(next.it.tm)}, ${next.it.t}</b></span>${IC.chev}</button>` : '';
  const today = during() && now ? now.d.id : null;
  return `<section class="cd"><img ${pi('gud_pano', big)} alt=""><div class="cd-t">${Date.now() < START ? '<p>Φεύγουμε για Γεωργία σε</p>' : ''}<div id="count">${countdown()}</div></div></section>
  <div class="pad home">${live || nextStep()}${prepRow()}<a class="prow" href="#/say">${IC.talk}<span><b>Φράσεις</b><small>Αγγλικά, γεωργιανά</small></span>${IC.chev}</a>
  <h2 class="h2">Οι μέρες</h2>
  <nav class="dl" aria-label="Οι μέρες">${DAYS.map(d => `<button data-goday="${d.id}" class="${d.id === today ? 'now' : ''}"><span class="dl-d"><small>${d.s}</small><b>${d.num}</b></span><span><b>${d.t}</b>${d.id === today ? '<small>Σήμερα</small>' : ''}</span><img ${pi(d.img, small)} alt=""></button>`).join('')}</nav>
  <div id="wx"></div>
  <a class="rcard" href="#/runs"><span><b>Θα τσουλήσουμε ~${Math.round(RDAYS.reduce((a, d) => a + rnSum(d).l, 0) / 1000)} km</b><small>Οι πίστες μας σε τρεις μέρες</small></span>${IC.chev}<i>${RDAYS.map(d => { const t = rnSum(d); return `<u><em>${dname(d)}</em><s style="width:${(t.l / Math.max(1, ...RDAYS.map(q => rnSum(q).l)) * 42).toFixed(1)}%"></s><strong>${km(t.l)} km</strong></u>`; }).join('')}</i></a>
  <h2 class="h2">Χρήσιμα</h2>
  <nav class="ug" aria-label="Χρήσιμα">${USE.map(u => `<a href="#/${u[0]}">${IC[u[1]]}<b>${u[2]}</b><small>${u[3]()}</small></a>`).join('')}</nav>
  <p class="hl"><a href="#/about">Πηγές και φωτογραφίες</a></p></div>`;
}
function xcard(e, day) {
  const on = !!S.ex[e.id];
  return `<article class="xc ${on ? 'on' : ''}"><button class="xc-o" data-extra="${e.id}"><span class="xc-i ${isNight(e) ? 'nite' : ''}"><img ${pi(exPic(e), small)} alt="" loading="lazy">${isNight(e) ? IC.music : ''}</span><span class="xc-t"><b>${e.n}</b><small>${day === true ? `${dname(e.d)}, ${eurTag(e).replace('Ρ', 'ρ').replace('Δωρ', 'δωρ')}` : eurTag(e)}</small></span></button><button class="xc-a" data-ex="${e.id}" aria-pressed="${on}" aria-label="${on ? 'Βγάλε από το πλάνο' : 'Βάλε στο πλάνο'}: ${e.n}">${on ? IC.check : IC.plus}</button></article>`;
}

/* ============ ΜΕΡΕΣ ============ */
const PARTS = [[0, 'Νύχτα', 'moon'], [6, 'Πρωί', 'rise'], [12, 'Μεσημέρι', 'sun'], [16, 'Απόγευμα', 'rise'], [20, 'Βράδυ', 'moon']];
const partOf = it => { const h = +it.tm.slice(0, 2); return PARTS.filter(p => p[0] <= h).pop(); };
function row(d, it, st) {
  const attr = it.ex ? `data-extra="${it.ex}"` : `data-item="${d.id}:${it.i}"`;
  const ic = IC[it.ic] || (it.ex ? IC[CATI[it.cat]] : IC[(it.s && SPOTS[it.s].ic) || 'pin']);
  const ex = it.ex && EXTRAS.find(e => e.id === it.ex);
  const thumb = ex ? exPic(ex) : it.k !== 'move' && it.s && !['locker', 'car', 'rent', 'bus', 'stay'].includes(it.s) ? (GAL[it.s] || [])[0] : '';
  const th2 = it.k === 'board' ? { wed: 'piste', thu: 'wUns', fri: 'gud_pano' }[d.id] : thumb;
  return `<li class="st st-${it.k} ${st}" ${it.ex ? `style="--c:${CATC[it.cat]}"` : ''}><button ${attr}><time>${tmLabel(it.tm) === it.tm ? it.tm : '00:00'}</time><span class="nd">${ic}</span><span class="st-b"><b>${it.t}</b>${it.dur ? `<em>${it.dur}</em>` : ''}${it.ex ? `<em class="ex">Έξτρα, ${eurTag(ex)}</em>` : ''}${it.x ? `<small>${it.x}</small>` : ''}${st === 'now' ? '<strong>Τώρα</strong>' : ''}</span>${th2 ? `<img ${pi(th2, small)} alt="" loading="lazy">` : `<span class="go">${IC.chev}</span>`}</button></li>`;
}
const dayMap = id => id === 'tue' || id === 'sat' ? `<button class="btn dmap" data-dmap="${id}">${IC.map}Η μέρα στον χάρτη</button>` : '';
function dayPane(id) {
  const d = DAYOF[id], i = DAYS.indexOf(d), its = dayItems(d), n = Date.now(), cur = during() ? nowNext().now : null;
  let last = '', html = '';
  its.forEach(it => {
    const p = partOf(it); if (p[1] !== last) { html += `${last ? '</ol>' : ''}<h3 class="part">${IC[p[2]]}${p[1]}</h3><ol class="tl">`; last = p[1]; }
    const isNow = cur && cur.d.id === id && cur.it.t === it.t && cur.it.tm === it.tm;
    html += row(d, it, isNow ? 'now' : n > START && atOf(d, it) < n ? 'past' : '');
  });
  const sug = EXTRAS.filter(e => e.d === id && !S.ex[e.id] && satOk(e.id)), pv = DAYS[i - 1], nx = DAYS[i + 1];
  return `<header class="dh"><img ${pi(d.img, big)} alt=""><div><small>${d.d}</small><h1>${d.t}</h1></div></header>
  <div class="dsum"><p>${d.sum}</p><ul>${d.facts.map(f => `<li>${IC[f[0]]}${f[1]}</li>`).join('')}</ul>${dayMap(id)}</div>${dayWx(id)}${id === 'sat' ? satCard() : ''}${dayRuns(id)}
  <div class="tlw">${html}</ol></div>
  ${sug.length ? `<section class="sug"><h3>Χωράνε και αυτά ${{ mon: 'τη Δευτέρα', tue: 'την Τρίτη', wed: 'την Τετάρτη', thu: 'την Πέμπτη', fri: 'την Παρασκευή', sat: 'το Σάββατο', sun: 'την Κυριακή' }[id]}</h3></section><div class="rail">${sug.map(xcard).join('')}</div>` : ''}
  <nav class="pager" aria-label="Άλλη μέρα">${pv ? `<button data-day="${pv.id}" class="pv">${IC.back}<span><small>Πριν</small><b>${dname(pv.id)}</b></span></button>` : ''}${nx ? `<button data-day="${nx.id}" class="nx"><span><small>${nx.d.split(' ')[0]}</small><b>${nx.t}</b></span>${IC.chev}</button>` : `<button data-story class="nx"><span><small>Τέλος</small><b>Ξαναδές το ταξίδι</b></span>${IC.play}</button>`}</nav>`;
}
function viewDays() { const id = curDay(); return `<div class="dstrip">${profile(id, 'bar')}</div><div id="pane" class="pane">${dayPane(id)}</div>`; }

/* ============ ΧΑΡΤΗΣ ============ */
function viewMap() {
  const g = S.mm === 'gud';
  return `<div class="mapv ${g ? 'mapg' : ''}"><div id="lmap"></div>
  <div class="mtop"><div class="seg" role="group" aria-label="Ποιος χάρτης"><i style="transform:translateX(${g ? 0 : 100}%)"></i><button data-mm="gud" aria-pressed="${g}">Γκουνταούρι</button><button data-mm="trip" aria-pressed="${!g}">Το ταξίδι</button></div>
  <div class="mchips" role="group" aria-label="Τι δείχνει ο χάρτης">${g ? Object.entries(GSETS).map(([k, v]) => `<button data-gs="${k}" class="${k === S.gs ? 'on' : ''}" aria-pressed="${k === S.gs}">${IC[v[1]]}${v[0]}</button>`).join('') : Object.entries(MAPSETS).map(([k, v]) => `<button data-set="${k}" class="${k === S.mapset ? 'on' : ''}" aria-pressed="${k === S.mapset}">${v[0]}</button>`).join('')}</div></div>
  ${g ? `<button class="mme" data-me aria-label="Πού είμαι">${IC.me}</button>` : ''}<div class="mcards" id="mcards"></div></div>`;
}
let lmap, marks = [], mline, mtile, mSel = 0, mIgnore = 0;
const mcard = (id, i) => `<button class="mc" data-i="${i}" data-spot="${id}"><img ${pi((GAL[id] || ['wUns'])[0], small)} alt="" loading="lazy"><span><small>${i + 1}. ${REG[SPOTS[id].r].n}${APPROX.has(id) ? ', θέση περίπου' : ''}</small><b>${SPOTS[id].n}</b><em>${SPOTS[id].g != null ? money(SPOTS[id].g) : 'Λεπτομέρειες'}</em></span></button>`;
function initMap() {
  const el = $('#lmap'); if (!el) return;
  if (lmap) { lmap.remove(); lmap = null; }
  if (S.mm === 'gud') return initGud(el);
  lmap = L.map(el, { zoomControl: false, zoomSnap: 0, attributionControl: false });
  L.control.attribution({ position: 'topright', prefix: false }).addAttribution('© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>').addTo(lmap);
  tLay = L.layerGroup().addTo(lmap); marks = []; mtile = null;
  lmap.on('zoomend moveend', pTidy);
  const cards = $('#mcards'); let t;
  cards.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { if (Date.now() < mIgnore) return; const w = $('.mc', cards).offsetWidth + 10, i = clamp(Math.round(cards.scrollLeft / w), 0, $$('.mc', cards).length - 1); if (i !== mSel) S.mapset === 'all' ? selLeg(i, false) : selMark(i, false); }, 90); }, { passive: true });
  setMap(S.mapset, true);
}
let tLay = null, tBase = null;
const padOpt = () => ({ paddingTopLeft: [46, 150], paddingBottomRight: [46, 180] });
function setMap(k, first) {
  const was = S.mapset; S.mapset = k; save(); const ids = MAPSETS[k][1], all = k === 'all';
  tLay.clearLayers(); marks = [];
  if (first || (was === 'all') !== all) {
    if (tBase) tBase.remove(); if (mtile) mtile.remove(); mtile = null; tBase = null;
    if (all) tBase = L.imageOverlay('img/tmap.webp', [[40.979898, 42.1875], [43.068888, 45]]).addTo(lmap);
    else { let warned = false; mtile = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 17 }).addTo(lmap); mtile.on('tileerror', () => { if (!warned && !navigator.onLine) { warned = true; toast('Χωρίς σήμα βλέπεις μόνο τα σημεία, χωρίς δρόμους'); } }); }
    lmap.setMaxZoom(all ? 10.6 : 17); first = true;
  }
  const c = $('#mcards'); mIgnore = Date.now() + 500; c.scrollLeft = 0;
  c.innerHTML = all ? `<button class="mc mc-g" data-leg="0"><span><b>Όλη η διαδρομή</b><em><i class="lg" style="--c:${TC.tue}"></i>Τρίτη <i class="lg" style="--c:${TC.sat}"></i>Σάββατο</em></span><u>${IC.chev}</u></button>` + LEGS.map((l, i) => `<button class="mc mc-g mc-l" data-leg="${i + 1}"><i style="background:${TC[l.d]}">${i + 1}</i><span><small>${l.w}</small><b>${l.n}</b><em>${l.s}</em></span>${IC[l.ic]}</button>`).join('') : ids.map(mcard).join('');
  $$('[data-set]').forEach(b => { const on = b.dataset.set === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); if (on) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: first || reduce ? 'auto' : 'smooth' }); });
  mSel = -1;
  if (all) return selLeg(0, false, first);
  const b = L.latLngBounds((k === 'sat' && S.sat === 'city' ? ids.slice(0, ids.indexOf('old')) : ids).map(i => LL[i])), o = { ...padOpt(), paddingTopLeft: [50, 222], maxZoom: 15 };
  first || reduce ? lmap.fitBounds(b, { ...o, animate: false }) : lmap.flyToBounds(b, { ...o, duration: .9 });
  marks = ids.map((id, i) => L.marker(LL[id], { icon: pinIcon(id, i, false), title: SPOTS[id].n, alt: SPOTS[id].n, riseOnHover: true }).addTo(tLay).on('click', () => selMark(i, true)));
  selMark(0, false, true); pTidy();
}
/* Μετακινήσεις: 0 = όλες */
const along = (p, f) => p[Math.round((p.length - 1) * f)];
function selLeg(i, scroll, first) {
  mSel = i; tLay.clearLayers(); const cur = LEGS[i - 1];
  const draw = (l, w, op) => { const p = TR[l.r]; L.polyline(p, { color: '#fff', weight: w + 4, opacity: op, interactive: false, lineJoin: 'round' }).addTo(tLay); return L.polyline(p, { color: TC[l.d], weight: w, opacity: op, lineJoin: 'round', interactive: false }).addTo(tLay); };
  if (!cur) { LEGS.filter(l => l.d === 'sat').forEach(l => draw(l, 9, 1)); LEGS.filter(l => l.d === 'tue').forEach(l => L.polyline(TR[l.r], { color: TC.tue, weight: 4, interactive: false, lineJoin: 'round' }).addTo(tLay)); }
  else { [...new Set(LEGS.map(l => l.r))].forEach(r => L.polyline(TR[r], { color: '#8a9dab', weight: 3, opacity: .55, interactive: false }).addTo(tLay)); draw(cur, 6, 1); }
  LEGS.forEach((l, j) => { if (cur && l !== cur) return; L.marker(along(TR[l.r], cur ? .5 : l.at), { icon: L.divIcon({ className: 'lgn', html: `<i style="background:${TC[l.d]}">${cur ? IC[l.ic] : j + 1}</i>`, iconSize: [32, 32] }), title: l.n, alt: l.n, zIndexOffset: 500 }).addTo(tLay).on('click', () => selLeg(j + 1, true)); });
  TOWNS.filter(t => (cur || !t[5]) && (t[0] !== 'bridgeD' || S.sat === 'bridge')).forEach(t => L.marker([t[2], t[3]], { icon: L.divIcon({ className: 'twn twn-' + t[4], html: `<i></i><b>${t[1]}</b>`, iconSize: [14, 14] }), title: t[1], alt: t[1], zIndexOffset: 300 }).addTo(tLay).on('click', () => openSheet(spotHtml(t[0]))));
  $$('.mc').forEach((c, j) => c.classList.toggle('on', j === i));
  if (scroll) { const c = $('#mcards'), m = $$('.mc')[i]; mIgnore = Date.now() + 700; c.scrollTo({ left: m.offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' }); }
  const b = L.latLngBounds(cur ? TR[cur.r] : LEGS.flatMap(l => TR[l.r])), o = { paddingTopLeft: [cur ? 46 : 30, 150], paddingBottomRight: [cur ? 46 : 34, 180], maxZoom: 10 };
  first || reduce ? lmap.fitBounds(b, { ...o, animate: false }) : lmap.flyToBounds(b, { ...o, duration: .8 });
}
const pinIcon = (id, i, on) => L.divIcon({ className: 'pin' + (on ? ' on' : '') + (APPROX.has(id) ? ' apx' : ''), html: (on ? `<span><img ${pi((GAL[id] || ['wUns'])[0], small)} alt=""></span><b>${i + 1}</b>` : `<span>${i + 1}</span>`) + `<em>${SPOTS[id].n.replace(/ \(.*|, .*|:.*/, '')}</em>`, iconSize: on ? [62, 62] : [32, 32], iconAnchor: on ? [31, 70] : [16, 16] });
/* ονόματα πάνω στον χάρτη, χωρίς να πέφτει το ένα πάνω στο άλλο */
function pTidy() {
  const l = marks.map((m, i) => [m.getElement(), i === mSel ? 1 : 0]).filter(x => x[0]).sort((a, b) => b[1] - a[1]), used = l.map(x => x[0].querySelector('span').getBoundingClientRect());
  l.forEach(([e], i) => { const n = e.querySelector('em'); n.style.visibility = ''; const r = n.getBoundingClientRect(), hit = used.some((u, j) => j !== i && r.left < u.right && r.right > u.left && r.top < u.bottom && r.bottom > u.top); if (hit) n.style.visibility = 'hidden'; else used.push(r); });
}
function selMark(i, scroll, still) {
  const ids = MAPSETS[S.mapset][1];
  if (mSel >= 0 && marks[mSel]) { marks[mSel].setIcon(pinIcon(ids[mSel], mSel, false)); marks[mSel].setZIndexOffset(0); }
  mSel = i; marks[i].setIcon(pinIcon(ids[i], i, true)); marks[i].setZIndexOffset(1000);
  $$('.mc').forEach((c, j) => c.classList.toggle('on', j === i));
  if (scroll) { const c = $('#mcards'), m = $$('.mc')[i]; mIgnore = Date.now() + 700; c.scrollTo({ left: m.offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' }); }
  if (!still) { const z = Math.max(lmap.getZoom(), 12.5), p = lmap.project(LL[ids[i]], z).add([0, 50]); reduce ? lmap.setView(lmap.unproject(p, z), z) : lmap.flyTo(lmap.unproject(p, z), z, { duration: .7 }); }
  pTidy();
}

/* ============ ΧΑΡΤΗΣ ΓΚΟΥΝΤΑΟΥΡΙ ============ */
const GSETS = { ski: ['Πίστες και λιφτ', 'lift'], bed: ['Διαμονή', 'bed'], food: ['Φαγητό και μπαρ', 'food'], rent: ['Εξοπλισμός', 'board'], use: ['Χρήσιμα', 'pin'] };
const GC = { n: '#1f8f4e', e: '#1767c9', i: '#d8232a', x: '#8a98a5' }, GD = { n: 'Πράσινη, πολύ εύκολη', e: 'Μπλε, εύκολη', i: 'Κόκκινη, μέτρια', x: 'Κλειστή, το λιφτ δεν λειτουργεί' };
const GAT = {
  new: ['Διαμερίσματα γύρω από τη γόνδολα', 'Το κέντρο της ζωής: εδώ είναι τα περισσότερα εστιατόρια, μπαρ και ενοικιάσεις. Δεν χρειάζεσαι αμάξι.'],
  up: ['Κοντά στο λιφτ Shino', 'Ξενοδοχεία δίπλα στον κεντρικό δρόμο, κάτω από τις πίστες. Πιο ήσυχα. Για βραδινή έξοδο θες ταξί ή αμάξι.'],
  mid: ['Πάνω άκρη του λιφτ Pirveli', 'Ανάμεσα στο πάνω χωριό και στο New Gudauri, γύρω από τον κεντρικό δρόμο.'],
  low: ['Το παλιό χωριό, στη βάση του Pirveli', 'Το πιο ήσυχο κομμάτι, με την πιο εύκολη πλαγιά δίπλα. Τα μπαρ του New Gudauri θέλουν αμάξι ή ταξί.'],
  down: ['Όπως έρχεσαι από Τιφλίδα', 'Τα πρώτα ξενοδοχεία στον δρόμο. Για το λιφτ θες αμάξι.'],
  slope: ['Πάνω στις πίστες', 'Για στάση χωρίς να κατέβεις στο χωριό.'],
  view: ['Έξω από το χωριό', 'Λίγα λεπτά με το αμάξι, προς το πέρασμα Jvari.']
};
const GAS = { new: 'New Gudauri', up: 'Πάνω χωριό', mid: 'Κέντρο', low: 'Κάτω χωριό', down: 'Sokol' };
/* Προτάσεις για κάθε μέρα: l = λιφτ, p = πίστες (θέση στο GPISTES) */
const GR = [
  { n: 'Όλο το βουνό', s: 'Πάτα ένα λιφτ ή μια πίστα' },
  { n: 'Τετάρτη: ζέσταμα', s: 'Shino και Good Aura, μπλε πίστες', l: ['shin', 'good'], p: [19, 20, 21, 22, 23], t: ['Ανέβα με το <b>Shino</b>, το πιο κοντινό λιφτ στο κατάλυμά μας.', 'Κατέβα την <b>Tatra 1</b>, μπλε, που γυρίζει στη βάση του. Δύο τρεις φορές.', 'Μετά πάρε την <b>Goodaura 1</b> ως το New Gudauri και ανέβα με τη γόνδολα <b>Good Aura</b>.', 'Τελευταία κατεβασιά ξανά η Tatra 1, για να βγεις κοντά στο σπίτι.'] },
  { n: 'Πέμπτη: ψηλά', s: 'Kudebi, οι κόκκινες, 2.993 μ.', l: ['shin', 'kude'], p: [19, 20, 21, 22, 23, 24, 25, 26, 36, 37, 38, 39], t: ['<b>Shino</b> ως πάνω και λίγο κατέβασμα στην Goodaura 1, ως τη βάση του <b>Kudebi</b>.', 'Το Kudebi φτάνει στα 2.993 μ., το ψηλότερο σημείο με λιφτ.', 'Κόκκινες <b>Kudebi 1, 2 και 3</b>, με μπλε συνέχεια ως τη βάση του λιφτ.', 'Με δυνατό αέρα μπορεί να κλείσει. Ξεκινήστε από εδώ το πρωί.', 'Για το σπίτι: από την κορυφή του Shino, <b>Tatra 1</b>.'] },
  { n: 'Παρασκευή: πίσω πλευρά', s: 'Πάνω από τη ράχη, προς Kobi', l: ['shin', 'kobi', 'kob2'], p: [27, 29, 19, 20, 21, 22], t: ['<b>Shino</b> ως πάνω, μετά η γόνδολα <b>Kobi Pass</b> ως τη ράχη.', 'Κατέβα την πίστα <b>Kobi</b> στη βόρεια πλευρά.', 'Γύρνα με τη γόνδολα <b>Kobi</b> στη ράχη και πάρε την <b>Frini</b>, μετά την <b>Tatra 1</b> για το σπίτι.', '<b>Ρώτα πριν πας τι ώρα φεύγει η τελευταία γόνδολα</b>. Αν τη χάσεις, μένεις στην άλλη πλευρά του βουνού.'] }
];
let gLay = null, gSel = 0, gCards = [], gFit = null;
const gxy = p => [-p[1], p[0]], gName = a => (GAREAS.find(x => x.id === a) || { n: GAT[a][0] }).n;
const gW = () => { const z = lmap.getZoom(); return z < -1.2 ? 2.4 : z < -.4 ? 3.2 : z < .8 ? 4.5 : 6.5; };
function initGud(el) {
  const B = [[-GM.H, 0], [0, GM.W]];
  lmap = L.map(el, { crs: L.CRS.Simple, zoomControl: false, zoomSnap: 0, minZoom: -3, maxZoom: 2.8, attributionControl: false, maxBounds: B, maxBoundsViscosity: 1, wheelPxPerZoomLevel: 110 });
  L.control.attribution({ position: 'topright', prefix: false }).addAttribution('© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>').addTo(lmap);
  L.imageOverlay('img/gmap.webp', B).addTo(lmap);
  lmap.setMinZoom(Math.log2(Math.max(el.clientWidth / GM.W, el.clientHeight / GM.H)));
  lmap.on('zoomend', () => { gWeights(); gTidy(); }); lmap.on('moveend', gTidy);
  const c = $('#mcards'); let t;
  c.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { if (Date.now() < mIgnore) return; const i = clamp(Math.round(c.scrollLeft / ($('.mc', c).offsetWidth + 10)), 0, gCards.length - 1); if (i !== gSel) gPick(i, false); }, 90); }, { passive: true });
  setGud(S.gs, true);
}
function gLabel(p, html, cls, pr, on, side) {
  const m = L.marker(gxy(p), { icon: L.divIcon({ className: 'gl ' + cls + (side ? ' side-' + side : ''), html, iconSize: null }), keyboard: !!on, interactive: !!on, zIndexOffset: pr * 10 }).addTo(gLay.labels); m.pr = pr; if (on) m.on('click', on); return m;
}
function gDraw() {
  if (gLay) Object.values(gLay).forEach(l => l.remove && l.remove());
  gLay = { roads: L.layerGroup().addTo(lmap), pistes: L.layerGroup().addTo(lmap), lifts: L.layerGroup().addTo(lmap), labels: L.layerGroup().addTo(lmap) };
  const ski = S.gs === 'ski', r = ski ? gSel ? GR[gSel] : gHot : null, tap = { renderer: lmap.options.renderer };
  GROADS.forEach(x => { L.polyline(x[1].map(gxy), { color: '#fff', weight: x[0] === 't' ? 5 : 3, opacity: .85, interactive: false }).addTo(gLay.roads); L.polyline(x[1].map(gxy), { color: '#6b5f45', weight: x[0] === 't' ? 2.2 : 1.3, opacity: .9, interactive: false }).addTo(gLay.roads); });
  GPISTES.forEach((x, i) => {
    const hot = !r || r.p.includes(i), dim = !ski || !hot || x[1] === 'x', pts = x[2].map(gxy), op = x[1] === 'x' ? .55 : !ski ? .45 : hot ? 1 : .22;
    if (!dim) { const c = L.polyline(pts, { color: '#fff', opacity: .95, interactive: false }).addTo(gLay.pistes); c.w = 1.9; }
    const l = L.polyline(pts, { color: GC[x[1]], opacity: op, interactive: false, dashArray: x[1] === 'x' ? '2 6' : null }).addTo(gLay.pistes); l.w = r && hot ? 1.25 : 1;
    if (ski) L.polyline(pts, { weight: 20, opacity: 0, color: '#000' }).on('click', () => openSheet(pisteHtml(i))).addTo(gLay.pistes);
  });
  if (r) r.p.forEach(i => $$('path', lmap.getPanes().overlayPane).length);
  GLIFTS.forEach(x => {
    const hot = !r || r.l.includes(x.id), pts = x.p.map(gxy), op = x.off ? .4 : !ski ? .5 : hot ? 1 : .25;
    L.polyline(pts, { color: '#fff', weight: 4.5, opacity: op * .9, interactive: false }).addTo(gLay.lifts);
    L.polyline(pts, { color: x.off ? '#8a98a5' : '#0e2233', weight: 2, opacity: op, interactive: false, dashArray: x.off ? '4 5' : null }).addTo(gLay.lifts);
    if (!x.off) pts.forEach(q => L.circleMarker(q, { radius: 4, color: '#0e2233', weight: 2, fillColor: '#fff', fillOpacity: 1, opacity: op, interactive: false }).addTo(gLay.lifts));
    if (!ski) return;
    L.polyline(pts, { weight: 24, opacity: 0, color: '#000' }).on('click', () => openSheet(liftHtml(x.id))).addTo(gLay.lifts);
    if (hot) gLabel([0, 1].map(j => x.p[0][j] + (x.p[1][j] - x.p[0][j]) * ({ shin: .55, good: .74, soli: .4, newg: .5, park: .8, kude: .6 }[x.id] || .5)), `<b>${x.n}</b>`, 'gl-l' + (x.off ? ' off' : ''), (r ? 60 : 0) + (x.off ? 1 : { good: 30, kude: 28, shin: 26, pirv: 24, soli: 22, kobi: 20, kob2: 18, kiki: 16, newg: 14, trus: 12 }[x.id] || 5), () => openSheet(liftHtml(x.id)));
  });
  GPEAKS.forEach(k => gLabel(k.p, `<svg viewBox="0 0 10 8"><path d="M5 0 10 8H0Z"/></svg><span>${k.n}<small>${k.h} μ.</small></span>`, 'gl-k', 8));
  const cnt = a => GPOIS.filter(p => p.k === S.gs && p.a === a).length;
  GAREAS.forEach((x, i) => { if (ski ? x.id === 'mid' : !cnt(x.id)) return; gLabel(x.p, `<b>${GAS[x.id]}</b>${ski ? '' : `<i>${cnt(x.id)}</i>`}`, 'gl-a', 50 - i * 2 + (x.id === 'mid' ? -6 : 0), () => ski ? openSheet(areaHtml(x.id, 'bed')) : gPick(gCards.findIndex(c => c.id === x.id), true), x.id === 'new' ? 'r' : 'l').area = true; });
  if (!ski) GPOIS.forEach((p, i) => { if (p.k !== S.gs || p.own) return; const m = gLabel(p.p, `<i>${IC[GSETS[p.k][1]]}</i><span>${p.n}</span>`, 'gl-p', 10, () => openSheet(poiHtml(i))); m.poi = true; });
  const st = GPOIS.find(p => p.own);
  if (st) gLabel(st.p, `<i>${IC.bed}</i><span>Μένουμε εδώ</span>`, 'gl-s', 99, () => openSheet(poiHtml(GPOIS.indexOf(st))));
  gWeights(); gTidy();
}
function gWeights() { if (!gLay) return; const w = gW(); gLay.pistes.eachLayer(l => { if (l.w) l.setStyle({ weight: l.w > 1.5 ? w + 3 : w * l.w }); }); }
/* Κρύβει ετικέτες που πέφτουν η μία πάνω στην άλλη. Τα σημεία μένουν, σβήνει μόνο το όνομα. */
function gTidy() {
  if (!gLay || !lmap) return; const z = lmap.getZoom(), used = [], ms = []; gLay.labels.eachLayer(m => ms.push(m)); ms.sort((a, b) => b.pr - a.pr);
  const hit = r => used.some(u => r.left < u.right + 2 && r.right > u.left - 2 && r.top < u.bottom + 1 && r.bottom > u.top - 1);
  ms.forEach(m => {
    const e = m.getElement(); if (!e) return; e.classList.remove('hid', 'dot');
    if (m.area && S.gs !== 'ski' && z > .9) return e.classList.add('hid');
    if (m.poi && z < -.25) return e.classList.add('hid');
    const r = (e.classList.contains('gl-l') ? e.firstElementChild : e).getBoundingClientRect();
    if (hit(r)) { if (m.poi) { e.classList.add('dot'); used.push(e.getBoundingClientRect()); } else e.classList.add('hid'); } else used.push(r);
  });
}
function setGud(k, first) {
  S.gs = k; gSel = 0; save();
  const has = Object.keys(GAT).filter(a => GPOIS.some(p => p.k === k && p.a === a));
  gCards = k === 'ski' ? GR : has.map(a => ({ id: a, n: gName(a), s: GAT[a][0] }));
  const c = $('#mcards'); mIgnore = Date.now() + 500;
  c.innerHTML = gCards.map((x, i) => `<button class="mc mc-g" data-gc="${i}"><span>${k === 'ski' ? '' : (n => `<small>${n} ${({ bed: ['κατάλυμα', 'καταλύματα'], food: ['μαγαζί', 'μαγαζιά'], rent: ['κατάστημα', 'καταστήματα'], use: ['σημείο', 'σημεία'] })[k][+(n > 1)]}</small>`)(GPOIS.filter(p => p.k === k && p.a === x.id).length)}<b>${x.n}</b><em>${x.s}</em></span><u>${k === 'ski' && !i ? 'Υπόμνημα' : 'Δες'}${IC.chev}</u></button>`).join(''); c.scrollLeft = 0;
  $$('[data-gs]').forEach(b => { const on = b.dataset.gs === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); if (on) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: first || reduce ? 'auto' : 'smooth' }); });
  gPick(0, false, first);
}
function gPick(i, scroll, first) {
  if (i || !first) gHot = null;
  gSel = i; $$('.mc').forEach((c, j) => c.classList.toggle('on', j === i)); gDraw();
  if (scroll) { mIgnore = Date.now() + 700; $('#mcards').scrollTo({ left: $$('.mc')[i].offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' }); }
  let pts;
  if (S.gs === 'ski') { const r = gHot || GR[i]; pts = r.l ? [...r.p.flatMap(x => GPISTES[x][2]), ...GLIFTS.filter(x => r.l.includes(x.id)).flatMap(x => x.p)] : [...GLIFTS.filter(x => !x.off && !['kobi', 'kob2', 'trus'].includes(x.id)).flatMap(x => x.p), [480, 1900]]; }
  else { pts = GPOIS.filter(p => p.k === S.gs && p.a === gCards[i].id).map(p => p.p); if (first !== undefined || !scroll && i === 0) pts = GPOIS.filter(p => p.k === S.gs && p.a !== 'slope' && p.a !== 'view').map(p => p.p).concat([[1190, 1800], [440, 1800]]); }
  const b = L.latLngBounds(pts.map(gxy)), o = { paddingTopLeft: [34, 134], paddingBottomRight: [34, 150], maxZoom: 1.6 };
  first || reduce ? (lmap.fitBounds(b, { ...o, animate: false }), gWeights(), gTidy()) : lmap.flyToBounds(b, { ...o, duration: .8 });
}
const gOpen = () => openSheet(S.gs === 'ski' ? (gSel ? routeHtml(GR[gSel]) : legendHtml()) : areaHtml(gCards[gSel].id, S.gs));
const STATUS = `<a class="btn wide" target="_blank" rel="noopener" href="https://status.mta.ski/en/gudauri/gudauri">${IC.web}Ποια λιφτ είναι ανοιχτά τώρα</a>`;
const sbg = h => `<div class="sb sb-sos">${h}</div>`;
const legendHtml = () => sbg(`<h2>Πώς διαβάζεται</h2><ul class="leg">${['n', 'e', 'i'].map(k => `<li><i style="background:${GC[k]}"></i>${GD[k]}</li>`).join('')}<li><i class="lf"></i>Λιφτ ή γόνδολα</li><li><i class="ofl"></i>Κλειστό</li></ul><h3>Τα λιφτ, από κάτω προς τα πάνω</h3><div class="plist2">${GLIFTS.filter(x => !x.off).map(x => `<button data-lift="${x.id}"><span><b>${x.n}</b><small>${x.k}, ${x.b}–${x.t} μ.</small></span>${IC.chev}</button>`).join('')}</div>${STATUS}<p class="fine">Βλέπεις το βουνό από τον νότο. Οι πίστες είναι από το OpenStreetMap και μπορεί να διαφέρουν λίγο από τις σημάνσεις επιτόπου. Τα λιφτ δουλεύουν περίπου 10:00–17:00.</p>`);
const routeHtml = r => sbg(`<h2>${r.n}</h2><p class="when">${r.s}</p><ol class="steps">${r.t.map(x => `<li>${x}</li>`).join('')}</ol>${STATUS}<p class="fine">Ενδεικτική, όχι επίσημη διαδρομή. Αλλάξτε την ανάλογα με τον καιρό και τα ανοιχτά λιφτ.</p>`);
function liftHtml(id) {
  const x = GLIFTS.find(l => l.id === id);
  return sbg(`<h2>${x.n}</h2><p class="when">${x.off ? 'Δεν λειτουργεί' : x.k}</p><p>${x.x}</p>${x.b ? `<dl class="nums"><div><dt>Κάτω</dt><dd>${x.b} μ.</dd></div><div><dt>Πάνω</dt><dd>${x.t} μ.</dd></div><div><dt>Μήκος</dt><dd>${(x.l / 1000).toFixed(1).replace('.', ',')} km</dd></div></dl>` : ''}${x.off ? '' : STATUS + `<a class="btn wide" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${x.ll.join(',')}">${IC.nav}Πλοήγηση ως το λιφτ</a>`}`);
}
function pisteHtml(i) { const ru = RUNS.find(q => q.p.includes(i) && q.id !== 'kud3') || RUNS.find(q => q.p.includes(i)); if (ru) return runHtml(ru.id); const x = GPISTES[i]; return sbg(`<h2>${x[0] === 'Σύνδεση' ? 'Συνδετική πίστα' : x[0]}</h2><p class="when" style="color:${GC[x[1]]}">${GD[x[1]]}</p><p>${x[0] === 'Pirveli' ? 'Φωτίζεται για το νυχτερινό. Τις τελευταίες σεζόν ήταν Παρασκευή και Σάββατο, 20:00–22:00.' : x[1] === 'i' ? 'Από τις πιο απότομες σημαδεμένες πίστες του Γκουνταούρι.' : x[1] === 'x' ? 'Χωρίς λιφτ, εδώ ανεβαίνουν μόνο με τα πόδια ή με οδηγό.' : x[1] === 'n' ? 'Για ζέσταμα ή για όποιον ξεκινάει τώρα.' : 'Πλατιά και άνετη, για ζέσταμα και ταχύτητα.'}</p>`); }
const gdist = m => m < 100 ? 'δίπλα στο' : `~${m} μ. από το`;
const poiRow = p => { const i = GPOIS.indexOf(p); return `<button data-poi="${i}"><span><b>${p.n}</b><small>${p.lift ? `${gdist(p.m)} λιφτ ${GLIFTS.find(l => l.id === p.lift).n}` : gName(p.a)}</small></span>${p.own ? `<em>Μένουμε εδώ</em>` : ''}${IC.chev}</button>`; };
function areaHtml(a, k) { const l = GPOIS.filter(p => p.a === a && p.k === k).sort((x, y) => (y.own || 0) - (x.own || 0) || (x.m || 0) - (y.m || 0)); return sbg(`<h2>${gName(a)}</h2><p class="when">${GAT[a][0]}</p><p>${GAT[a][1]}</p><h3>${GSETS[k][0]}</h3><div class="plist2">${l.map(poiRow).join('')}</div>${k === 'bed' ? '<p class="fine">Οι αποστάσεις είναι σε ευθεία γραμμή. Δεν είναι όλα τα καταλύματα στον χάρτη.</p>' : ''}`); }
function poiHtml(i) {
  const p = GPOIS[i];
  return sbg(`<h2>${p.n}</h2><p class="when">${gName(p.a)}</p>${p.lift ? `<p>${gdist(p.m).replace(/^./, c => c.toUpperCase())} λιφτ <b>${GLIFTS.find(l => l.id === p.lift).n}</b>${p.m < 100 ? '' : ', σε ευθεία γραμμή'}.</p>` : ''}${p.k === 'bed' || p.a === 'view' || p.a === 'slope' ? `<p>${GAT[p.a][1]}</p>` : ''}${p.own ? '<p>Η γόνδολα και τα μαγαζιά του New Gudauri είναι ~1,1 km σε ευθεία, άρα εκεί πάμε με αμάξι ή ταξί.</p>' : ''}`) + `<div class="acts"><a class="go" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${p.ll.join(',')}">${IC.nav}Πλοήγηση</a>${p.tel ? `<a class="tel" href="tel:${p.tel}">${IC.call}Κλήση</a>` : ''}<a target="_blank" rel="noopener" href="${mapOpen(p.own ? p.ll.join(',') : p.n.replace(/,.*/, '') + ' Gudauri')}">${IC.pin}Google Maps</a></div>`;
}
function whereAmI() {
  if (!navigator.geolocation) return toast('Το κινητό δεν δίνει τοποθεσία');
  toast('Ψάχνω πού είσαι…');
  navigator.geolocation.getCurrentPosition(g => {
    const la = g.coords.latitude, lo = g.coords.longitude; if (!lmap || S.mm !== 'gud' || route !== 'map') return;
    if (la < GM.LA0 || la > GM.la1 || lo < GM.LO0 || lo > GM.lo1) return toast('Είσαι εκτός χάρτη. Δουλεύει μόλις φτάσεις στο Γκουνταούρι.');
    const r = (la - GM.LA0) / (GM.la1 - GM.LA0) * (GM.nr - 1), c = (lo - GM.LO0) / (GM.lo1 - GM.LO0) * (GM.nc - 1), i = Math.min(GM.nr - 2, r | 0), j = Math.min(GM.nc - 2, c | 0), h = (a, b) => GM.z[a * GM.nc + b] * 5, f = r - i, q = c - j;
    const z = (h(i, j) * (1 - q) + h(i, j + 1) * q) * (1 - f) + (h(i + 1, j) * (1 - q) + h(i + 1, j + 1) * q) * f;
    const p = [(lo - GM.LO0) * GM.KX / GM.M, GM.H - 1 - (((la - GM.LA0) * GM.KY * GM.S + (z - 2000) * GM.C) / GM.M - GM.y0)];
    if (gLay.me) gLay.me.remove(); gLay.me = L.marker(gxy(p), { icon: L.divIcon({ className: 'gme', html: '<i></i>', iconSize: [22, 22] }), zIndexOffset: 2000 }).addTo(lmap); lmap.flyTo(gxy(p), Math.max(lmap.getZoom(), .3)); $('#toast').classList.remove('show');
  }, () => toast('Δεν βρήκα τοποθεσία. Δες αν την επιτρέπεις στον browser.'), { enableHighAccuracy: true, timeout: 15000, maximumAge: 20000 });
}

/* ============ ΠΙΣΤΕΣ: μήκη και συνδυασμοί ============ */
const km = m => (m / 1000).toFixed(1).replace('.', ','), mins = m => Math.max(1, Math.round(m / 500));
const runCol = x => GPISTES[x.p[0]][1], runOf = id => RUNS.find(x => x.id === id) || COMBOS.find(x => x.id === id);
const RTIP = {
  tatra: 'Η πίστα του σπιτιού. Ανεβαίνεις με το Shino και σε γυρίζει στη βάση του, ~300 μ. από το κατάλυμα.',
  soliko: 'Το ίδιο περίπου μήκος με την Tatra 1. Κράτα ταχύτητα στα τελευταία ~170 μέτρα, που ισιώνουν.',
  good: 'Από την κορυφή της γόνδολας ως το New Gudauri, εκεί που είναι τα μαγαζιά.',
  kobi: 'Η βόρεια πλευρά. Γυρνάς στη ράχη με τη γόνδολα.',
  frini: '<b>Πρόσεχε με το board:</b> τα τελευταία ~650 μέτρα είναι σχεδόν επίπεδα, με σημεία που ανηφορίζουν λίγο. Μπες με φόρα και μη σταματήσεις εκεί, αλλιώς βγάζεις δέστρες και περπατάς.',
  kud1: 'Η πιο άνετη από το ψηλότερο λιφτ. Κόκκινη στην αρχή, μετά μπλε.',
  sport: 'Παρακλάδι πιο κοντά στη γόνδολα, μπαίνεις πιο χαμηλά από την κορυφή.',
  kik1: 'Η ανατολική πλευρά. Ισιώνει στα τελευταία ~170 μέτρα.',
  pirv: 'Σύντομη και εύκολη, χαμηλά. Εδώ γίνεται και το νυχτερινό.',
  kud2: 'Το πάνω κομμάτι είναι το πιο απότομο απ’ όλα εδώ.',
  kik2: 'Σύντομη, με σταθερή κλίση.', park: 'Για άλματα και παιχνίδι, όχι για χιλιόμετρα.',
  kud3: 'Μικρή και απότομη. Συνεχίζεις με Kudebi 1 ή 2.',
  max: 'Από την κορυφή του Kudebi ως το κάτω Γκουνταούρι, σχεδόν 1.000 μέτρα υψομετρική. Γυρνάς πάνω με τα λιφτ Pirveli και Soliko.',
  home: 'Ό,τι πρέπει για τελευταία κατεβασιά την Παρασκευή. Πρόσεχε το επίπεδο στο τέλος της Frini, πριν μπεις στην Tatra 1.',
  steep: 'Ξεκινάς από το πιο απότομο κομμάτι και μετά αφήνεσαι στη Soliko 1.'
};
/* πρόταση για κάθε μέρα, στη σειρά που βγαίνει στο βουνό. Ό,τι αλλάζεις μένει στο κινητό σου */
const RPLAN = {
  wed: { r: { tatra: 4, good: 2 }, x: 'Ζέσταμα κοντά στο σπίτι. Ξεκινάτε και τελειώνετε με Tatra 1.' },
  thu: { r: { kud1: 2, kud2: 2, kud3: 1, max: 1, tatra: 1 }, x: 'Πρωί στο Kudebi, όσο είναι ξεκούραστα τα πόδια. Αν βάλετε paragliding, βγάλτε δύο τρεις.' },
  fri: { r: { tatra: 2, kobi: 2, home: 1 }, x: 'Πίσω πλευρά, και τελευταία κατεβασιά από τη ράχη ως το σπίτι.' }
};
const RDAYS = Object.keys(RPLAN);
let rDay = 'wed';
const rn = (d = rDay) => S.rd && S.rd[d] || RPLAN[d].r;
const rnOwn = d => !!(S.rd && S.rd[d]);
const rnList = d => { const m = rn(d); return [...new Set([...Object.keys(RPLAN[d].r), ...Object.keys(m)])].filter(k => m[k] && runOf(k)).map(k => [runOf(k), m[k]]); };
const rnMap = d => { const l = rnList(d).map(x => x[0]); return { p: [...new Set(l.flatMap(x => x.p))], l: [...new Set(l.map(x => x.lift))] }; };
function dayRuns(d) {
  if (!RPLAN[d]) return ''; rDay = d; const t = rnSum(d), l = rnList(d);
  return `<section class="drs" id="drs"><div class="drs-h"><h2>Οι κατεβασιές μας</h2><b>${km(t.l)} km</b></div><p>${rnOwn(d) ? `${t.n} ${t.n === 1 ? 'κατεβασιά' : 'κατεβασιές'}, ${t.d.toLocaleString('el-GR')} μ. υψομετρική.` : RPLAN[d].x}</p>
  ${l.length ? `<ul class="rl">${l.map(([x]) => `<li><button class="rr" data-run="${x.id}"><span class="rr-h"><b>${x.of ? x.of.join(', μετά ') : x.n}</b></span><small>${km(x.l)} km η μία</small></button>${stepper(x)}</li>`).join('')}</ul>` : ''}
  <div class="drs-b"><a class="btn" href="#/runs">${IC.plus}Κι άλλη πίστα</a><button class="btn" data-dmap="${d}">${IC.map}Στον χάρτη</button></div>${rnOwn(d) ? `<button class="drs-r" data-rn0="${d}">Γύρνα στην πρόταση</button>` : ''}</section>`;
}
function rnSum(d = rDay) { return rnList(d).reduce((a, [x, c]) => { return { n: a.n + c, l: a.l + x.l * c, d: a.d + (x.t - x.b) * c }; }, { n: 0, l: 0, d: 0 }); }
function runBar() {
  const t = rnSum();
  return `<div class="pbar rbar"><span><b>${dname(rDay)}: ${km(t.l)} km</b><small>${t.n} ${t.n === 1 ? 'κατεβασιά' : 'κατεβασιές'}, ${t.d.toLocaleString('el-GR')} μ. υψομετρική, ~${mins(t.l)} λεπτά κατέβασμα</small></span><button data-goday="${rDay}">Δες τη μέρα</button></div>`;
}
const runSeg = () => `<div class="seg seg3" role="group" aria-label="Για ποια μέρα"><i style="transform:translateX(${RDAYS.indexOf(rDay) * 100}%)"></i>${RDAYS.map(d => `<button data-rday="${d}" aria-pressed="${d === rDay}">${dname(d)}</button>`).join('')}</div>`;
function drawRuns() {
  if (route === 'days') { const e = $('#drs'); if (e) e.outerHTML = dayRuns(curDay()); return; }
  if (route !== 'runs') return;
  $('#rseg').innerHTML = runSeg(); $('#rl').innerHTML = runList(); $('#cbs').innerHTML = COMBOS.map(comboCard).join(''); $('#rbar').innerHTML = runBar();
}
/* το προφίλ της πίστας από πάνω προς τα κάτω */
function runProf(x, h = 150) {
  const W = 340, mx = x.l, lo = x.b - (x.t - x.b) * .12, X = d => 4 + d / mx * (W - 8), Y = z => 20 + (x.t - z) / (x.t - lo) * (h - 42), base = h - 20, at = d => { const i = x.z.findIndex(q => q[0] >= d); if (i < 1) return x.z[i < 0 ? x.z.length - 1 : 0][1]; const [a, m] = x.z[i - 1], [b, n] = x.z[i]; return m + (n - m) * (d - a) / (b - a || 1); };
  const part = (a, b) => [[a, at(a)], ...x.z.filter(q => q[0] > a && q[0] < b), [b, at(b)]].map(q => `${X(q[0]).toFixed(1)} ${Y(q[1]).toFixed(1)}`).join('L');
  let a = 0; const segs = x.c.map(([, e], i) => { const q = part(a, e), c = GC[GPISTES[x.p[i]][1]], o = `<path d="M${X(a).toFixed(1)} ${base}L${q}L${X(e).toFixed(1)} ${base}Z" fill="${c}" opacity=".16"/><path d="M${q}" fill="none" stroke="${c}" stroke-width="4"/>`; a = e; return o; }).join('');
  const step = mx > 3500 ? 1000 : 500, tk = []; for (let d = step; d < mx - step * .35; d += step) tk.push(`<path d="M${X(d)} ${base}v4" stroke="#8fa3b1"/><text x="${X(d)}" y="${h - 3}" text-anchor="middle">${step === 500 ? km(d) : d / 1000} km</text>`);
  return `<svg class="rprof" viewBox="0 0 ${W} ${h}" role="img" aria-label="Από ${x.t} ως ${x.b} μέτρα σε ${km(x.l)} χιλιόμετρα">${segs}${x.f.map(f => `<path d="M${part(f[0], Math.min(f[1], mx))}" fill="none" stroke="#e39a12" stroke-width="7"/>`).join('')}<path d="M4 ${base}H${W - 4}" stroke="#c3d0d9"/>${tk.join('')}<text x="4" y="12" class="h">${x.t} μ.</text><text x="${W - 4}" y="${Math.min(base - 6, Y(x.b) - 9)}" class="h" text-anchor="end">${x.b} μ.</text></svg>`;
}
const stepper = x => { const c = rn()[x.id] || 0; return `<span class="rst ${c ? 'on' : ''}">${c ? `<button data-rn="${x.id}:-1" aria-label="Μία λιγότερη, ${x.n}">−</button><b>${c}</b>` : ''}<button data-rn="${x.id}:1" aria-label="Βάλε μία κατεβασιά, ${x.n}">+</button></span>`; };
const runRow = x => `<li><button class="rr" data-run="${x.id}"><span class="rr-h"><b>${x.n}</b><em>${km(x.l)} km</em></span><u><i style="width:${(x.l / RUNS[0].l * 100).toFixed(1)}%;background:${GC[runCol(x)]}"></i></u><small>${x.t - x.b} μ. υψομετρική${x.mx >= 40 ? ', απότομη πάνω' : x.f.reduce((a, f) => a + f[1] - f[0], 0) > 400 ? ', με επίπεδο κομμάτι' : ''}</small></button>${stepper(x)}</li>`;
const runList = () => RUNS.map(runRow).join('');
const comboCard = x => `<li class="cb"><button data-run="${x.id}"><span class="cb-h"><b>${x.n}</b><em>${km(x.l)} km</em></span><small>${x.of.join(', μετά ')}</small>${runProf(x, 120)}</button><div><span>${x.t - x.b} μ. υψομετρική, ~${mins(x.l)} λεπτά</span>${stepper(x)}</div></li>`;
function viewRuns() {
  return `<div class="pad"><p class="lead">Οι μεγάλες πίστες είναι γύρω στα <b>3 km</b>, περίπου όσο η Νέα Παραλία στη Θεσσαλονίκη, αλλά κατηφόρα.</p>
  <h2 class="h2">Κάθε πίστα</h2><p class="rsub">Διάλεξε μέρα και πάτα + για να μπει στο πρόγραμμά της. Πάτα το όνομα για λεπτομέρειες.</p><div id="rseg">${runSeg()}</div><ul class="rl" id="rl">${runList()}</ul>
  <h2 class="h2">Συνδυασμοί χωρίς λιφτ ενδιάμεσα</h2><ul class="cbs" id="cbs">${COMBOS.map(comboCard).join('')}</ul>
  <p class="fine">Τα μήκη τα μετρήσαμε πάνω στις πίστες του OpenStreetMap και στο ανάγλυφο του βουνού. Δεν είναι επίσημα νούμερα του χιονοδρομικού, και με στροφές κάνεις λίγο παραπάνω. Ο χρόνος είναι εκτίμηση για 30 km/h χωρίς στάσεις, χωρίς λιφτ και ουρές.</p></div>
  <div id="rbar" class="pbar-w">${runBar()}</div>`;
}
function runHtml(id) {
  const x = runOf(id), cb = !!x.of, lf = GLIFTS.find(l => l.id === x.lift);
  return sbg(`<h2>${x.n}</h2><p class="when" style="color:${cb ? 'var(--slate)' : GC[runCol(x)]}">${cb ? x.of.join(', μετά ') : x.c.length > 1 && x.p.some(i => GPISTES[i][1] !== runCol(x)) ? 'Κόκκινη πάνω, μπλε μετά' : GD[runCol(x)]}</p>
  <dl class="nums"><div><dt>Μήκος</dt><dd>${km(x.l)} km</dd></div><div><dt>Υψομετρική</dt><dd>${x.t - x.b} μ.</dd></div><div><dt>Χρόνος</dt><dd>~${mins(x.l)}′</dd></div></dl>
  ${runProf(x)}${x.f.length ? '<p class="rflat"><i></i>Σχεδόν επίπεδο, θέλει φόρα</p>' : ''}
  <p>${RTIP[x.id] || ''}</p><p class="rmeta">Ανεβαίνεις με <b>${lf.n}</b>${lf.l ? ` (${km(lf.l)} km λιφτ)` : ''}. Πιο απότομο σημείο ~${x.mx}%, δηλαδή ~${Math.round(Math.atan(x.mx / 100) * 180 / Math.PI)}°.</p>
  <button class="btn btn-ink wide" data-runmap="${x.id}">${IC.map}Δες την στον χάρτη</button>`);
}
let gHot = null;

/* ============ ΚΡΑΤΗΣΕΙΣ ============ */
let bkOpen = null;
function bkStep(b, i) {
  const done = S.bk[b.id] != null, op = bkOpen === b.id, pick = done && b.o ? b.o[S.bk[b.id]] : null;
  const acts = (o, j) => `<p>${o.x}</p>
    <div class="op-a">${o.u ? `<a class="op-go" target="_blank" rel="noopener" href="${o.u}">Κλείσε εδώ${IC.web}</a>` : `<a class="op-go" target="_blank" rel="noopener" href="${mapOpen(o.q)}">Πας εκεί, χωρίς κράτηση${IC.pin}</a>`}${o.tel ? `<a class="op-i" href="tel:${o.tel}" aria-label="Κλήση, ${o.n}">${IC.call}</a>` : ''}${o.q && o.u ? `<a class="op-i" target="_blank" rel="noopener" href="${mapOpen(o.q)}" aria-label="Χάρτης, ${o.n}">${IC.pin}</a>` : ''}</div>
    <button class="op-k" data-bk="${b.id}:${j}" aria-pressed="${S.bk[b.id] === j}"><i>${IC.check}</i>${S.bk[b.id] === j ? 'Κλεισμένο. Πάτα για αναίρεση' : 'Το κλείσαμε'}</button>`;
  const head = o => `<span class="op-h"><b>${o.n}</b><span>${o.p}${o.e ? `<small>${o.e}</small>` : ''}</span></span>`;
  /* η πρόταση (ή ό,τι κλείσαμε) ανοιχτή, οι άλλες με ένα πάτημα */
  const main = done && b.o ? S.bk[b.id] : 0;
  const opt = (o, j) => j === main ? `<li class="op op-m ${done ? 'sel' : ''}"><em>${done ? 'Κλεισμένο' : 'Η πρότασή μας'}</em>${head(o)}${acts(o, j)}</li>` : '';
  const alt = (o, j) => j === main ? '' : `<li class="op"><details name="op-${b.id}"><summary>${head(o)}${IC.chev}</summary>${acts(o, j)}</details></li>`;
  return `<section class="bk ${done ? 'done' : ''} ${op ? 'op1' : ''}" id="bk-${b.id}"><button class="bk-h" data-step="${b.id}" aria-expanded="${op}"><i>${done ? IC.check : i + 1}</i><span><b>${b.n}</b><small>${done ? (pick ? `Κλεισμένο: ${pick.n}` : 'Έτοιμο') : b.w}</small></span>${b.o && !done ? `<u>${b.o.length} επιλογές</u>` : ''}${IC.chev}</button>
  ${op ? `<div class="bk-b">${b.legs ? `<dl class="legs">${b.legs.map(l => `<div><dt>${l[0]}</dt><dd><b>${l[1]}</b>${l[2]}</dd></div>`).join('')}</dl>` : ''}
    ${b.o ? `<ol class="ops">${b.o.map(opt).join('')}</ol><h3>${b.o.length === 2 ? 'Άλλη επιλογή' : 'Άλλες επιλογές'}</h3><ol class="ops ops-a">${b.o.map(alt).join('')}</ol>` : `<p>${b.txt}</p><h3>Να γράφει ρητά</h3><ul class="tips">${b.need.map(n => `<li>${n}</li>`).join('')}</ul><button class="tog ${done ? 'on' : ''}" data-bk="${b.id}:0">${IC.check}<span>${done ? 'Την έχω. Άλλαξέ το' : 'Την έχω'}</span></button>`}
    ${b.note ? `<p class="bk-n">${IC.warn}<span>${b.note}</span></p>` : ''}</div>` : ''}</section>`;
}
const bkProg = () => { const n = bkDone(); return `<p class="prg"><b>${n === BKN ? 'Όλα κλεισμένα' : `${n} από ${BKN} κλεισμένα`}</b><span>${n === BKN ? 'Καλό ταξίδι.' : 'Πήγαινε με τη σειρά, από πάνω προς τα κάτω.'}</span><u class="nsb" aria-hidden="true">${Array.from({ length: BKN }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</u></p>`; };
function viewBook() {
  if (bkOpen === null) bkOpen = (BOOK.find(b => S.bk[b.id] == null) || { id: '' }).id;
  return `<div class="pad"><div id="bkp">${bkProg()}</div><ul class="bkx">${BKX.map(x => `<li><i>${IC.check}</i><span><b>${x[1]}</b><small>${x[2]}</small></span></li>`).join('')}</ul><div id="bks">${BOOK.map(bkStep).join('')}</div>
  <section class="nob"><h2 class="h2">Δεν θέλουν κράτηση</h2><p><b>Κάρτα λιφτ:</b> 305 GEL (~${eur(305)} €) για 3 μέρες, στο ταμείο την Τετάρτη το πρωί.</p><p><b>Diamond Bridge:</b> εισιτήριο στην είσοδο, αν πάμε.</p></section>
  <p class="fine">Ό,τι σημειώνεις ως κλεισμένο μένει μόνο στο δικό σου κινητό. Πείτε στην παρέα ποιος κλείνει τι. Τιμές από τις σελίδες των εταιρειών και οδηγούς, έλεγχος 1/1/2027. Για τις μέρες μας μπορεί να αλλάζουν.</p></div>`;
}
function bkDraw(id) { const y = scrollY; $('#bks').innerHTML = BOOK.map(bkStep).join(''); $('#bkp').innerHTML = bkProg(); scrollTo(0, y); const e = $('#bk-' + id), t = e.getBoundingClientRect().top; if (bkOpen && (t < 60 || t > innerHeight * .6)) scrollTo({ top: scrollY + t - 70, behavior: reduce ? 'auto' : 'smooth' }); }

/* ============ ΙΔΕΕΣ ============ */
function pickBar() {
  const on = exOn(), g = on.reduce((a, e) => a + (e.g || 0), 0);
  return on.length ? `<div class="pbar"><span><b>${on.length} ${on.length === 1 ? 'επιλογή' : 'επιλογές'}</b><small>${g ? `+${g} GEL, ~${eur(g)} € το άτομο` : 'χωρίς επιπλέον κόστος'}</small></span><button data-share>${IC.share}Στείλ' το στην παρέα</button></div>` : '';
}
let xCat = 'extreme';
const CATN = { extreme: 'Extreme', night: 'Βράδυ', chill: 'Χαλαρά', food: 'Φαγητό' };
const catL = () => xCat === 'mine' ? exOn() : EXTRAS.filter(e => e.cat === xCat);
const catGrid = () => { const l = catL(); return l.length ? l.map(e => xcard(e, true)).join('') : '<p class="xnone">Δεν έχεις διαλέξει κάτι ακόμα. Πάτα + σε όποια ιδέα σου αρέσει και θα μαζεύονται εδώ.</p>'; };
function drawCat() { $('#xg').innerHTML = catGrid(); $$('[data-cat]').forEach(b => { const on = b.dataset.cat === xCat; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); }
function viewExtras() {
  return `<div class="pad"><p class="lead">Πάτα + σε ό,τι ψήνεσαι. Μπαίνει μόνο του στη σωστή μέρα και στο κόστος.</p></div>
  <div class="xtabs" role="group" aria-label="Κατηγορία">${Object.entries(CATN).map(([k, n]) => `<button data-cat="${k}" class="${k === xCat ? 'on' : ''}" aria-pressed="${k === xCat}">${n}</button>`).join('')}<button data-cat="mine" class="${xCat === 'mine' ? 'on' : ''}" aria-pressed="${xCat === 'mine'}">Δικά μου</button></div>
  <div id="xg" class="xg">${catGrid()}</div>
  <div class="pad"><button class="deckcta" data-deck><span class="fan"><img ${pi('para1', small)} alt=""><img ${pi('wFab', small)} alt=""><img ${pi('wPowder', small)} alt=""></span><span><b>Διάλεξε με swipe</b><small>Όλες οι ιδέες μία μία. Δεξιά αν ψήνεσαι.</small></span>${IC.chev}</button></div>
  <div id="pbar" class="pbar-w">${pickBar()}</div>
  <div class="pad"><details class="acc"><summary>${IC.warn}<b>Αν κλείσουν τα λιφτ από αέρα</b>${IC.chev}</summary><div><p>Χιονοπέδιλα στην κοιλάδα Khada, spa, khinkali με κρασί, ή κατεβαίνετε στο Ανανούρι και στη Μτσχέτα.</p></div></details>
  <details class="acc"><summary>${IC.music}<b>Γιατί δεν έχει Bassiani και KHIDI</b>${IC.chev}</summary><div><p>Τα δύο μεγάλα techno clubs της Τιφλίδας ανοίγουν μόνο Παρασκευή και Σάββατο, από τις 23:00 ή τα μεσάνυχτα. Το λεωφορείο σας φεύγει Σάββατο 23:00. Χωράνε μόνο αν πάτε στο Κουταΐσι με ταξί ή transfer γύρω στις 00:30, για να είστε στο αεροδρόμιο κατά τις 04:30. Είσοδος περίπου 20–50 GEL με εισιτήριο online.</p></div></details>
  <details class="acc"><summary>${IC.home}<b>Γιατί δεν πάμε Kazbegi</b>${IC.chev}</summary><div><p>Ο δρόμος Γκουνταούρι–Kobi κλείνει συχνά τον χειμώνα και θα έτρωγε μια μέρα από το board. Αν κλείσουν τα λιφτ και ο δρόμος είναι ανοιχτός, αξίζει.</p></div></details></div>`;
}

/* ============ ΧΡΗΣΙΜΑ ============ */
const USE = [['whatif', 'warn', 'Κι αν…', () => 'Αν κάτι στραβώσει'], ['gym', 'legs', 'Ασκήσεις', () => `${gmDone()} από 12`], ['check', 'check', 'Τι να πάρω', () => `${ckDone()} από ${ckAll.length}`], ['docs', 'id', 'Ταυτότητα', () => 'Και ασφάλεια'], ['phones', 'call', 'Τηλέφωνα', () => '112, πρεσβεία'], ['cost', 'euro', 'Κόστος', () => `~${eur(total().all)} €`], ['road', 'car', 'Στον δρόμο', () => 'Χιόνι, αλυσίδες'], ['food', 'food', 'Τι θα φάμε', () => 'Khinkali'], ['install', 'phone', 'Στο κινητό', () => 'Χωρίς σήμα']];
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
const viewAbout = () => `<div class="pad prose"><h2 class="h2">Τι πρέπει να επιβεβαιώσουμε</h2><ol class="steps"><li><b>Λεωφορεία Φεβρουαρίου.</b> Το 23:00 υπήρχε στο πρόγραμμα του Δεκεμβρίου.</li><li><b>Diamond Bridge.</b> Οι πηγές γράφουν είσοδο 49 ως 79 GEL. Τον χειμώνα ρωτάμε πρώτα αν είναι ανοιχτή.</li><li><b>Φύλαξη αποσκευών.</b> Ότι δέχονται στις 07:00 στο Station Square.</li><li><b>Νυχτερινό σκι.</b> Τις προηγούμενες χρονιές ήταν Παρασκευή και Σάββατο.</li><li><b>Αυτοκίνητο.</b> Η τιμή για τις δικές μας μέρες.</li><li><b>Λιφτ.</b> Ποια δουλεύουν αλλάζει κάθε μέρα. Κοίτα τη σελίδα του χιονοδρομικού το πρωί.</li></ol><p class="fine">Τιμές και ώρες από georgianbus.com, smartcase.ge, geo-lander.com, sundanceski.ge, gudauri.com, skyatlantida.com, georgiaparagliding.com, bord.ge, mfa.gr, astynomia.gr. Τελευταίος έλεγχος 31/12/2026. Καιρός από το <a href="https://open-meteo.com" target="_blank" rel="noopener">Open-Meteo</a>, χάρτης, πίστες και λιφτ από το <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>, ανάγλυφο από Mapzen Terrain Tiles (SRTM), στοιχεία λιφτ από gudauri.com.</p>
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
  ${s.wa ? `<a class="tog" target="_blank" rel="noopener" href="https://wa.me/${s.phone.slice(1)}?text=${enc(s.wa)}">${IC.talk}<span>Ρώτα στο WhatsApp, έτοιμο μήνυμα</span></a>` : ''}
  ${BOOK.some(b => b.id === id) ? `<button class="tog" data-book="${id}">${IC.book}<span>Δες τις ${BOOK.find(b => b.id === id).o.length} επιλογές για κράτηση</span></button>` : ''}
  ${id === 'gud' && !e ? `<button class="tog" data-gmap>${IC.map}<span>Χάρτης με πίστες και λιφτ</span></button>` : ''}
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
const extraHtml = id => { const e = EXTRAS.find(x => x.id === id), h = spotHtml(e.s, { extra: e, title: e.n, x: e.x, when: `${dname(e.d)}, ${tmLabel(e.tm)}` }); return e.s === 'para' ? h.replace(h.includes('<h3>Καλό') ? '<h3>Καλό' : '<h3>Κι άλλες', m => paraPick(id) + m) : h; };
const sosHtml = () => `<div class="sb sb-sos"><h2>Έκτακτη ανάγκη</h2><a class="c112" href="tel:112">${IC.call}<span><b>Κάλεσε 112</b><small>Ασθενοφόρο, αστυνομία, πυροσβεστική</small></span></a><button class="btn wide" data-say="help:0">${IC.talk}Δείξε «Βοήθεια» στα γεωργιανά</button><h3>Τι λες</h3><ul class="tips"><li>Πού είσαι: στο κατάλυμα λες «Upper Gudauri, near Shino lift» και τις συντεταγμένες <b>42.47553, 44.48047</b>.</li><li>Στην πίστα, ειδοποίησε πρώτα τον υπάλληλο στο πιο κοντινό λιφτ. Η ομάδα διάσωσης φτάνει πιο γρήγορα.</li><li>Μετά πάρε την ασφαλιστική σου. Το τηλέφωνο είναι στο συμβόλαιο.</li></ul><h3>Ελληνικές αρχές</h3>${telList(PHONES.slice(1, 3))}</div>`;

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
function hideFull() { const f = $('#full'); stopStory(); gymStop(); f.classList.remove('open'); setTimeout(() => { if (!f.classList.contains('open')) { f.hidden = true; f.innerHTML = ''; } }, reduce ? 0 : 280); }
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

/* ============ ΔΡΟΜΟΛΟΓΗΣΗ ============ */
const TABS = [['home', 'home', 'Αρχική'], ['days', 'days', 'Μέρες'], ['book', 'book', 'Κρατήσεις'], ['map', 'map', 'Χάρτης'], ['extras', 'star', 'Ιδέες']];
const R = { home: [viewHome, 'Γεωργία 2027'], days: [viewDays, 'Μέρες'], map: [viewMap, 'Χάρτης'], extras: [viewExtras, 'Ιδέες'], weather: [viewWeather, 'Καιρός, Γκουνταούρι', 'home'], book: [viewBook, 'Κρατήσεις'], cost: [viewCost, 'Κόστος', 'home'], check: [viewCheck, 'Τι να πάρω', 'home'], docs: [viewDocs, 'Ταυτότητα και ασφάλεια', 'home'], phones: [viewPhones, 'Τηλέφωνα', 'home'], road: [viewRoad, 'Στον δρόμο', 'home'], food: [viewFood, 'Τι θα φάμε', 'home'], install: [viewInstall, 'Στο κινητό σου', 'home'], prep: [viewPrep, 'Πριν φύγουμε', 'home'], say: [viewSay, 'Φράσεις', 'home'], whatif: [viewIf, 'Κι αν κάτι πάει στραβά;', 'home'], gym: [viewGym, 'Ασκήσεις για τα πόδια', 'home'], runs: [viewRuns, 'Πίστες και μήκη', 'home'], about: [viewAbout, 'Πηγές και φωτογραφίες', 'home'] };
const OLD = { guide: 'home', more: 'home', '': 'home' };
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
  const sel = dayX(curDay()); if (route === 'days') riderX == null ? placeRider(sel) : (placeRider(riderX), moveRider(sel));
  if (route === 'home') loadWx();
  if (route === 'map') initMap();
  if (route === 'weather') loadWx();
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
  $('#toast').classList.remove('show');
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
  const pb = $('#pbar'); if (pb) { pb.innerHTML = pickBar(); if (xCat === 'mine') drawCat(); }
  if (route === 'days' && !over) { const y = scrollY; $('#pane').innerHTML = dayPane(curDay()); scrollTo(0, y); }
  chrome();
}
function countTo(el, to) { const a = +el.textContent, t0 = performance.now(); if (reduce || a === to) return void (el.textContent = to); const f = t => { const k = clamp((t - t0) / 500, 0, 1); el.textContent = Math.round(a + (to - a) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
function costChange(fn) { const a = $('#totE').textContent; fn(); save(); render(true); const el = $('#totE'), to = eur(total().all); el.textContent = a; countTo(el, to); }

/* ============ ΠΑΤΗΜΑΤΑ ============ */
document.addEventListener('click', e => {
  const t = e.target.closest('a[href^="#/"],[data-close],[data-day],[data-goday],[data-item],[data-extra],[data-ex],[data-spot],[data-set],[data-book],[data-dmap],[data-pp],[data-say],[data-togo],[data-talk],[data-sayc],[data-gm],[data-gym],[data-gyp],[data-gyn],[data-run],[data-rn],[data-rn0],[data-rday],[data-runmap],[data-cat],[data-mm],[data-gs],[data-gc],[data-poi],[data-lift],[data-me],[data-bk],[data-step],[data-wday],[data-wseg],[data-leg],[data-sat],[data-pd],[data-mode],[data-story],[data-deck],[data-dk],[data-dkun],[data-share],[data-copy],[data-addall],[data-syp],[data-syn],#sosBtn,#topBack,#inst');
  if (!t) return; const d = t.dataset;
  if (t.matches('a[href^="#/"]')) { e.preventDefault(); return go(t.getAttribute('href').slice(2)); }
  if ('close' in d) return close();
  if (prepClick(d)) return;
  if (d.goday) { S.day = d.goday; save(); return route === 'days' && !over ? setDay(d.goday) : go('days'); }
  if (d.day) return setDay(d.day);
  if (d.item) { const [a, i] = d.item.split(':'); return openSheet(itemHtml(a, +i)); }
  if (d.extra) return openSheet(extraHtml(d.extra));
  if (d.ex) return toggleEx(d.ex);
  if (d.spot) { if (d.i != null && +d.i !== mSel) return selMark(+d.i, true); const x = EXTRAS.find(z => z.s === d.spot); return openSheet(x && S.mapset === 'city' && d.spot !== 'gud' && d.spot !== 'bridgeD' ? extraHtml(x.id) : spotHtml(d.spot)); }
  if (d.set) return setMap(d.set);
  if (d.book) { bkOpen = d.book; return go('book'); }
  if (d.run) return openSheet(runHtml(d.run));
  if (d.rn) { const [id, k] = d.rn.split(':'), m = { ...rn() }; m[id] = clamp((m[id] || 0) + +k, 0, 30); S.rd = { ...S.rd, [rDay]: m }; save(); buzz(); drawRuns(); $(`[data-rn="${id}:${k}"]`)?.focus({ preventScroll: true }); return; }
  if (d.rday) { rDay = d.rday; return drawRuns(); }
  if (d.rn0) { S.rd = { ...S.rd, [d.rn0]: undefined }; save(); return drawRuns(); }
  if (d.runmap) { const x = runOf(d.runmap); S.mm = 'gud'; S.gs = 'ski'; save(); gHot = { p: x.p, l: [x.lift] }; if (route !== 'map') return go('map'); dismiss(); history.back(); return setGud('ski', true); }
  if (d.dmap) { const tr = d.dmap === 'tue' || d.dmap === 'sat'; S.mm = tr ? 'trip' : 'gud'; if (tr) S.mapset = d.dmap; else { S.gs = 'ski'; if (RPLAN[d.dmap]) { const h = rnMap(d.dmap); gHot = h.p.length ? h : null; } } save(); return go('map'); }
  if (d.cat) { xCat = d.cat; const y = scrollY, top = $('#xg').offsetTop - $('.xtabs').offsetHeight - $('#top').offsetHeight; drawCat(); return scrollTo(0, Math.min(y, top)); }
  if (d.mm) { if (d.mm === S.mm) return; S.mm = d.mm; save(); return render(); }
  if (d.gs) return setGud(d.gs);
  if (d.sat) { if (d.sat === S.sat) return; S.sat = d.sat; save(); applyPlan(); const y = scrollY; render(); scrollTo(0, y); return toast(S.sat === 'bridge' ? 'Το Σάββατο έγινε Diamond Bridge' : 'Το Σάββατο έγινε χαλαρό'); }
  if (d.pd) { S.pd = d.pd; save(); applyPlan(); buzz(); openSheet(extraHtml(d.pid || 'para')); return; }
  if (d.leg) { const n = +d.leg; if (n !== mSel) return selLeg(n, true); if (!n) return selLeg(1, true); const l = LEGS[n - 1]; return openSheet(itemHtml(l.d, l.i)); }
  if (d.wday) return openSheet(wDayHtml(d.wday));
  if (d.wseg) { wxSeg = d.wseg; if (!wx) { wxErr = false; return loadWx(); } const y = scrollY; drawWx(); return scrollTo(0, y); }
  if (d.gc) return +d.gc === gSel ? gOpen() : gPick(+d.gc, true);
  if (d.poi) return openSheet(poiHtml(+d.poi));
  if (d.lift) return openSheet(liftHtml(d.lift));
  if ('me' in d) return whereAmI();
  if (d.step) { bkOpen = bkOpen === d.step ? '' : d.step; return bkDraw(d.step); }
  if (d.bk) { const [s, i] = d.bk.split(':'); if (S.bk[s] === +i) delete S.bk[s]; else S.bk[s] = +i; save(); buzz(14); const nx = BOOK.find(b => S.bk[b.id] == null); if (S.bk[s] != null) { toast(nx ? `Έγινε. Επόμενο: ${nx.n}` : 'Όλα κλεισμένα!'); bkOpen = nx ? nx.id : ''; } return bkDraw(nx && S.bk[s] != null ? nx.id : s); }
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
