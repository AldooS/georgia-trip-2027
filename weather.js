'use strict';
/* ============ ΚΑΙΡΟΣ ΓΚΟΥΝΤΑΟΥΡΙ ============ Πηγή: Open-Meteo. Σπίτι 2.190 μ., κορυφή Kudebi 2.990 μ. */
const WXH = [[2016, 5, -2, -10], [2017, 1, -5, -18], [2018, 2, 0, -12], [2019, 1, 0, -13], [2020, 31, -2, -11], [2021, 13, 1, -10], [2022, 3, -5, -14], [2023, 55, -6, -14], [2024, 21, -4, -12], [2025, 4, -3, -15], [2026, 28, -2, -11]]; // 1–7 Φεβ: χρονιά, cm χιόνι, μέση μέγιστη, μέση ελάχιστη
const SKI = { '2027-02-03': 'wed', '2027-02-04': 'thu', '2027-02-05': 'fri' };
const WI = (() => {
  const cl = 'M7 18.5a4 4 0 0 1-.4-8A5.5 5.5 0 0 1 17 9.3a4.6 4.6 0 0 1 .2 9.2Z', fl = (x, y) => `<circle cx="${x}" cy="${y}" r="1.25" fill="#5ba3d6" stroke="none"/>`, w = b => `<svg viewBox="0 0 24 24" class="wi">${b}</svg>`, c = f => `<path d="${cl}" fill="${f}" stroke="none"/>`, sun = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f2ab27" stroke="none"/>`, up = '<g transform="translate(0 -3.5)">' + c('#a9bccb') + '</g>';
  return { sun: w(sun(12, 12, 4.6) + '<path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" stroke="#f2ab27"/>'), part: w(sun(16.5, 7.5, 4) + c('#a9bccb')), cloud: w(c('#a9bccb')), fog: w(up + '<path d="M5 18h14M7.5 21h9" stroke="#8fa4b5"/>'), snow: w(up + fl(8, 18) + fl(12, 21) + fl(16, 18)), heavy: w(up + fl(7, 18) + fl(10.5, 21.5) + fl(13, 18) + fl(16, 21.5) + fl(18, 18)), rain: w(up + '<path d="M8.5 17.5 7.5 20M12.5 17.5l-1 2.5M16.5 17.5l-1 2.5" stroke="#4a8fc4"/>') };
})();
const wIcon = (c, sn) => c <= 1 ? 'sun' : c === 2 ? 'part' : c === 3 ? 'cloud' : c < 50 ? 'fog' : c >= 71 && c < 80 || c === 85 || c === 86 ? (sn >= 5 ? 'heavy' : 'snow') : 'rain';
const wName = { sun: 'Ήλιος', part: 'Λίγα σύννεφα', cloud: 'Συννεφιά', fog: 'Ομίχλη', snow: 'Χιόνι', heavy: 'Πυκνό χιόνι', rain: 'Βροχή' };
const SC = [['Τέλεια', '#1f7a4d'], ['Καλή', '#3c7f9c'], ['Μέτρια', '#a86400'], ['Δύσκολη', '#c41e26']];
const deg = v => `${Math.round(v) || 0}°`.replace('-', '−'), cm = v => v >= 1 ? Math.round(v) : v >= .1 ? '<1' : 0, sum = a => a.reduce((x, y) => x + (y || 0), 0), med = a => { const b = a.filter(x => x != null).sort((x, y) => x - y); return b.length ? b[b.length >> 1] : null; };
const tbs = (t = Date.now()) => new Date(t + 4 * 36e5).toISOString();
const dshort = t => ['Κυρ', 'Δευ', 'Τρί', 'Τετ', 'Πέμ', 'Παρ', 'Σάβ'][new Date(t + 'T12:00Z').getUTCDay()], dnum = t => +t.slice(8), dmon = t => `${+t.slice(8)}/${+t.slice(5, 7)}`;
const dlong = t => new Date(t + 'T12:00Z').toLocaleDateString('el', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
let wx = null, ses = null, wxSeg = '7', wxErr = false;
try { wx = JSON.parse(localStorage.getItem('g27wx2')); ses = JSON.parse(localStorage.getItem('g27ses')); localStorage.removeItem('g27wx'); } catch (e) {}

/* Μία μέρα: ώρες λιφτ 10–17, στην κορυφή */
function wDay(t) {
  if (!wx) return null; const i = wx.top.daily.time.indexOf(t); if (i < 0) return null;
  const h = wx.top.hourly, b = wx.base.hourly, a = i * 24 + 10, z = i * 24 + 17, cut = k => h[k].slice(a, z + 1);
  if (h.temperature_2m[a] == null) return null;
  const gust = Math.max(...cut('wind_gusts_10m').map(x => x || 0)), vis = med(cut('visibility')), cloud = med(cut('cloud_cover')), day = sum(cut('snowfall')), fresh = sum(h.snowfall.slice(Math.max(0, a - 16), a)), feels = Math.min(...cut('apparent_temperature')), tt = cut('temperature_2m'), bt = b.temperature_2m.slice(a, z + 1);
  const s = gust >= 70 ? 3 : gust >= 50 || (vis != null && vis < 1000) || day >= 8 ? 2 : gust < 40 && (cloud < 45 || fresh >= 10) ? 0 : 1;
  const why = gust >= 70 ? 'Πολύς αέρας, ίσως κλείσουν τα πάνω λιφτ' : gust >= 50 ? 'Αέρας ψηλά' : vis != null && vis < 1000 ? 'Ομίχλη, χαμηλή ορατότητα' : day >= 8 ? 'Χιονίζει όλη μέρα' : fresh >= 10 ? 'Φρέσκο χιόνι από τη νύχτα' : day >= 1 ? 'Λίγο χιόνι, ήρεμα' : cloud < 45 ? 'Ήλιος και ήρεμα' : 'Συννεφιά, ήρεμα';
  const sn = wx.top.daily.snowfall_sum[i], codes = cut('weather_code'), ic = wIcon(day >= .5 ? Math.max(...codes) : med(codes), sn);
  return { t, i, s, why, gust, vis, cloud, day, fresh, feels, hi: Math.max(...tt), lo: Math.min(...tt), bhi: Math.max(...bt), blo: Math.min(...bt), sn, ic, up: wx.base.daily.sunrise[i].slice(11), dn: wx.base.daily.sunset[i].slice(11) };
}
const wDays = () => { const n = tbs().slice(0, 10); return wx ? wx.top.daily.time.filter(t => t >= n).map(wDay).filter(Boolean) : []; };
const chip = d => `<em class="sc" style="--c:${SC[d.s][1]}">${SC[d.s][0]}</em>`;

async function loadWx() {
  drawWx();
  if (!wx || Date.now() - wx.at > 30 * 6e4) try {
    const u = 'https://api.open-meteo.com/v1/forecast?latitude=42.4755,42.4967,41.588&longitude=44.4805,44.5075,44.12&elevation=2190,2990,1450&timezone=Asia%2FTbilisi&forecast_days=16&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,wind_gusts_10m,snow_depth&hourly=temperature_2m,apparent_temperature,weather_code,wind_gusts_10m,snowfall,visibility,cloud_cover&daily=snowfall_sum,sunrise,sunset';
    const j = await (await fetch(u)).json(); if (!Array.isArray(j)) throw 0;
    const k = o => ({ current: o.current, hourly: o.hourly, daily: o.daily }); wx = { base: k(j[0]), top: k(j[1]), dash: j[2] && j[2].hourly, at: Date.now() }; wxErr = false;
    try { localStorage.setItem('g27wx2', JSON.stringify(wx)); } catch (e) {} drawWx();
  } catch (e) { wxErr = true; drawWx(); }
  if (route === 'weather' && (!ses || Date.now() - ses.at > 12 * 36e5)) try {
    const j = await (await fetch('https://seasonal-api.open-meteo.com/v1/seasonal?latitude=42.4755&longitude=44.4805&elevation=2190&daily=temperature_2m_max,temperature_2m_min,snowfall_sum&forecast_days=45&timezone=Asia%2FTbilisi')).json(); if (!j.daily) throw 0;
    const m = k => Object.keys(j.daily).filter(x => x.startsWith(k)).map(x => j.daily[x]), X = m('temperature_2m_max'), N = m('temperature_2m_min'), Z = m('snowfall_sum');
    ses = { at: Date.now(), d: j.daily.time.map((t, i) => [t, med(X.map(a => a[i])), med(N.map(a => a[i])), Z.filter(a => a[i] >= 1).length / Z.length]).filter(r => r[1] != null) };
    try { localStorage.setItem('g27ses', JSON.stringify(ses)); } catch (e) {} drawWx();
  } catch (e) {}
}
const wAge = () => Date.now() - wx.at < 36e5 ? 'Μόλις ενημερώθηκε' : `Τελευταία ενημέρωση ${new Date(wx.at).toLocaleString('el', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })}`;
function drawWx() {
  const el = $('#wx'), p = $('#wxp');
  if (p) { p.innerHTML = wxBody(); return; }
  if (!el || !wx) return; const l = wDays().slice(0, 6), c = wx.top.current;
  el.innerHTML = `<a class="wxc" href="#/weather"><span class="wxc-h"><span><b>Καιρός στο Γκουνταούρι</b><small>Τώρα ${deg(wx.base.current.temperature_2m)} στο σπίτι, ${deg(c.temperature_2m)} στην κορυφή</small></span>${IC.chev}</span><span class="wxc-d">${l.map((d, i) => `<span><small>${i || d.t !== tbs().slice(0, 10) ? dshort(d.t) : 'Σήμ'}</small>${WI[d.ic]}<b>${deg(d.hi)}</b><i style="background:${SC[d.s][1]}"></i></span>`).join('')}</span></a>`;
}

/* ---- σχέδια ---- */
function wNow() {
  const b = wx.base.current, t = wx.top.current, ic = wIcon(t.weather_code, 0), night = tbs().slice(11, 16) < wx.base.daily.sunrise[0].slice(11) || tbs().slice(11, 16) > wx.base.daily.sunset[0].slice(11), g = t.wind_gusts_10m;
  const pt = (c, n, m, cls) => `<div class="mt ${cls}"><small>${n}</small><b>${deg(c.temperature_2m)}</b><span>${m}<br>μοιάζει ${deg(c.apparent_temperature)}</span></div>`;
  return `<section class="wnow ${night ? 'ngt' : ic === 'sun' || ic === 'part' ? 'clr' : ''}"><div class="wnow-h">${WI[ic]}<span><b>${wName[ic]}</b><small>${wAge()}</small></span></div>
  <svg viewBox="0 0 390 230" preserveAspectRatio="none" aria-hidden="true"><path d="M0 150 60 96l34 24 58-62 44 40 40-34 66 62 40-30 48 46v88H0Z" fill="#8fb0c6" opacity=".5"/><path d="M0 230V196l70-26 52-30 46-22 40-44 28-38 26 34 30 22 34 52 64 38v48Z" fill="#fff"/><path d="m236 36 26 34 30 22 34 52 64 38v48H232l14-62-22-44Z" fill="#c9dbe7"/><path d="M104 154 232 44" stroke="#0e2233" stroke-width="1.6" stroke-dasharray="1 5" stroke-linecap="round"/><circle cx="236" cy="38" r="6" fill="#d8232a" stroke="#fff" stroke-width="2.5"/><circle cx="102" cy="156" r="6" fill="#d8232a" stroke="#fff" stroke-width="2.5"/></svg>
  ${pt(t, 'Κορυφή', '2.990 μ.', 'mt-t')}${pt(b, 'Σπίτι μας', '2.190 μ.', 'mt-b')}</section>
  <dl class="wfacts"><div><dt>Ριπές ψηλά</dt><dd style="color:${g >= 70 ? SC[3][1] : g >= 50 ? SC[2][1] : 'inherit'}">${Math.round(g)} <i>km/h</i></dd></div><div><dt>Χιόνι κορυφή</dt><dd>~${Math.round(t.snow_depth * 100)} <i>cm</i></dd></div><div><dt>Χιόνι σπίτι</dt><dd>~${Math.round(b.snow_depth * 100)} <i>cm</i></dd></div></dl>`;
}
function wRow(d, lo, hi) {
  const x = v => (v - lo) / (hi - lo || 1) * 100, today = d.t === tbs().slice(0, 10);
  return `<button class="wr" data-wday="${d.t}"><span class="wr-d"><b>${today ? 'Σήμ.' : dshort(d.t)}</b><small>${dmon(d.t)}</small></span>${WI[d.ic]}<span class="wr-m"><span>${chip(d)}<small>${d.why}</small></span><span class="wr-t"><i>${deg(d.lo)}</i><u><s style="left:${x(d.lo)}%;right:${100 - x(d.hi)}%"></s></u><i>${deg(d.hi)}</i></span></span><span class="wr-n"><span>${IC.flake}${cm(d.sn)} cm</span><span class="${d.gust >= 70 ? 'r3' : d.gust >= 50 ? 'r2' : ''}">${IC.wind}${Math.round(d.gust)}</span></span></button>`;
}
function wRows(l) { const all = wDays(), lo = Math.min(...all.map(d => d.lo)), hi = Math.max(...all.map(d => d.hi)); return `<div class="wrs">${l.map(d => wRow(d, lo, hi)).join('')}</div>`; }
/* θερμοκρασία (ζώνη) και χιόνι (στήλες) σε έναν οριζόντιο άξονα χρόνου */
function wMonth() {
  if (!ses) return `<p class="wload">${navigator.onLine ? 'Φορτώνει η εικόνα του μήνα…' : 'Χρειάζεται internet την πρώτη φορά.'}</p>`;
  const n = tbs().slice(0, 10), l = ses.d.filter(r => r[0] >= n && r[0] <= '2027-02-14').slice(0, 45); if (l.length < 5) return '<p class="wload">Το ταξίδι είναι πολύ κοντά. Δες τις 7 και τις 16 μέρες.</p>';
  const W = 360, X0 = 30, w = (W - X0 - 4) / l.length, lo = Math.floor(Math.min(...l.map(r => r[2])) / 5) * 5, hi = Math.ceil(Math.max(...l.map(r => r[1]), 0) / 5) * 5, y = v => 26 + (hi - v) / (hi - lo) * 104, x = i => X0 + (i + .5) * w;
  const a = l.findIndex(r => r[0] === '2027-02-01'), z = l.findIndex(r => r[0] === '2027-02-07'), tr = a >= 0 && z > a ? `<rect x="${X0 + a * w}" y="18" width="${(z - a + 1) * w}" height="196" fill="#d8232a" opacity=".1" rx="5"/><text x="${X0 + (a + z + 1) / 2 * w}" y="12" class="c" fill="#d8232a">Εμείς</text>` : '';
  const grid = []; for (let v = hi; v >= lo; v -= 5) grid.push(`<path d="M${X0} ${y(v)}H${W - 4}" stroke="${v ? '#dbe4ea' : '#8fa4b5'}" stroke-width="${v ? 1 : 1.3}"/><text x="${X0 - 5}" y="${y(v) + 4}" class="e">${deg(v)}</text>`);
  const line = k => l.map((r, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(r[k]).toFixed(1)}`).join('');
  const wk = ses.d && [0, 1, 2, 3, 4, 5, 6].map(k => l.slice(k * 7, k * 7 + 7)).filter(g => g.length > 3).map(g => ({ a: g[0][0], b: g[g.length - 1][0], hi: sum(g.map(r => r[1])) / g.length, lo: sum(g.map(r => r[2])) / g.length, s: sum(g.map(r => r[3])), us: g.some(r => r[0] >= '2027-02-02' && r[0] <= '2027-02-06') }));
  return `<figure class="wch"><figcaption>Θερμοκρασία στο σπίτι, μέρα και νύχτα</figcaption><svg viewBox="0 0 ${W} 236" role="img" aria-label="Τάση θερμοκρασίας και πιθανότητα χιονιού ως τις 14 Φεβρουαρίου">${tr}${grid.join('')}<path d="${line(1)}${l.map((r, i) => `L${x(l.length - 1 - i).toFixed(1)} ${y(l[l.length - 1 - i][2]).toFixed(1)}`).join('')}Z" fill="#7fb0d2" opacity=".35"/><path d="${line(1)}" fill="none" stroke="#c8641b" stroke-width="2.2"/><path d="${line(2)}" fill="none" stroke="#1767c9" stroke-width="2.2"/>
  <text x="${X0}" y="156" class="h">Πιθανότητα χιονιού</text><path d="M${X0} 214H${W - 4}" stroke="#8fa4b5"/>${l.map((r, i) => `<rect x="${(X0 + i * w + .8).toFixed(1)}" y="${(214 - Math.min(1, r[3] / .6) * 50).toFixed(1)}" width="${(w - 1.6).toFixed(1)}" height="${(Math.min(1, r[3] / .6) * 50).toFixed(1)}" rx="1.5" fill="#5ba3d6"/>`).join('')}<text x="${X0 - 5}" y="176" class="e">50%</text><text x="${X0 - 5}" y="217" class="e">0%</text>${l.map((r, i) => i % 7 ? '' : `<text x="${x(i)}" y="230" class="${i ? 'c' : ''}">${dmon(r[0])}</text>`).join('')}</svg></figure>
  <div class="wks">${wk.map(g => `<div class="${g.us ? 'us' : ''}"><small>${dmon(g.a)}–${dmon(g.b)}${g.us ? ', εμείς' : ''}</small><b>${deg(g.hi)} / ${deg(g.lo)}</b><span>~${Math.round(g.s)} ${Math.round(g.s) === 1 ? 'μέρα' : 'μέρες'} με χιόνι</span></div>`).join('')}</div>
  <p class="fine">Αυτό είναι <b>τάση, όχι πρόγνωση</b>: η μεσαία τιμή από 51 σενάρια. Δείχνει αν πάει προς κρύο ή χιόνι, όχι τι θα γίνει μια συγκεκριμένη μέρα.</p>`;
}
function wTrip() {
  const l = Object.keys(SKI).map(t => wDay(t)), have = l.filter(Boolean), mx = 60, opens = dt => { const d = new Date(dt + 'T12:00Z'); d.setUTCDate(d.getUTCDate() - 15); return d.toLocaleDateString('el', { day: 'numeric', month: 'long', timeZone: 'UTC' }); };
  const past = tbs().slice(0, 10) > '2027-02-05'; if (past) return '';
  const top = have.length ? wRows(have) + (have.length < 3 ? '<p class="fine">Οι υπόλοιπες μέρες μπαίνουν μόλις βγει πρόγνωση.</p>' : '') : `<div class="wopen">${IC.days}<p><b>Πρώτη πρόγνωση στις ${opens('2027-02-03')}</b>Τότε θα εμφανιστούν εδώ Τετάρτη, Πέμπτη και Παρασκευή. Σίγουρη εικόνα έχουμε 3–4 μέρες πριν.</p></div>`;
  return `<section class="sec"><h2>Οι μέρες μας στο βουνό</h2></section>${top}
  <figure class="wch wh"><figcaption>Τι έγινε τα προηγούμενα χρόνια, 1–7 Φεβρουαρίου<small>Φρέσκο χιόνι στα 2.190 μ., σε cm, από ιστορικά δεδομένα μοντέλου</small></figcaption><div>${WXH.map(r => `<span><b>${r[1]}</b><i style="height:${Math.max(3, r[1] / mx * 110)}px"></i><small>’${r[0] - 2000}</small></span>`).join('')}</div></figure>
  <ul class="wsum"><li><b>−3° / −13°</b><span>Συνήθης μέρα και νύχτα στο σπίτι. Στην κορυφή ~5° πιο κρύο.</span></li><li><b>4 στις 11</b><span>Χρονιές με πάνω από 20 cm φρέσκο εκείνη τη βδομάδα.</span></li><li><b>~7 ώρες</b><span>Ήλιος τη μέρα, κατά μέσο όρο.</span></li></ul>`;
}
function wxBody() {
  if (!wx) return `<div class="pad"><p class="wload">${wxErr ? 'Η πρόγνωση δεν φόρτωσε. Δες αν έχεις internet και ξαναδοκίμασε.' : 'Φορτώνει ο καιρός…'}</p>${wxErr ? `<button class="btn btn-ink wide" data-wseg="7">Δοκίμασε ξανά</button>${wTrip()}` : ''}</div>`;
  const l = wDays(); if (!l.length) return `<div class="pad"><p class="wload">Η αποθηκευμένη πρόγνωση έληξε. Άνοιξε το site με internet.</p></div>`;
  const wk = l.slice(0, 7), best = wk.filter((d, i) => i || d.t !== tbs().slice(0, 10) || tbs().slice(11, 13) < 13).sort((a, b) => a.s - b.s || a.gust - b.gust)[0], snow7 = sum(wk.map(d => d.sn)), seg = ['7', '16', 'm'].indexOf(wxSeg);
  const head = `<p class="wlead">${best.s < 2 ? `Καλύτερη μέρα για board: <b>${dlong(best.t)}</b>.` : 'Καμία μέρα δεν φαίνεται ιδανική.'} ${snow7 >= 1 ? `Περιμένουμε ~${Math.round(snow7)} cm φρέσκο ψηλά μέσα στη βδομάδα.` : 'Χωρίς νέο χιόνι μέσα στη βδομάδα.'}</p>`;
  return `${wNow()}<div class="pad"><section class="sec"><h2>Πρόγνωση</h2></section>
  <div class="seg seg3" role="group" aria-label="Διάστημα"><i style="transform:translateX(${seg * 100}%)"></i><button data-wseg="7" aria-pressed="${seg === 0}">7 μέρες</button><button data-wseg="16" aria-pressed="${seg === 1}">16 μέρες</button><button data-wseg="m" aria-pressed="${seg === 2}">Μήνας</button></div>
  ${wxSeg === 'm' ? wMonth() : head + wRows(wk) + (wxSeg === '16' && l.length > 7 ? `<p class="wfar">Από εδώ και κάτω η πρόγνωση αλλάζει συχνά</p><div class="far">${wRows(l.slice(7))}</div>` : '') + '<p class="fine">Για την κορυφή, τις ώρες των λιφτ (10:00–17:00). Πάτα μια μέρα για να τη δεις ώρα ώρα.</p>'}
  ${wTrip()}
  <section class="sec"><h2>Τι σημαίνει ο αέρας</h2></section><div class="wsc"><p style="--c:${SC[0][1]}"><b>Κάτω από 40 km/h</b>Ήρεμα. Ρωτήστε τότε και για paragliding.</p><p style="--c:${SC[2][1]}"><b>50–70 km/h</b>Κρύο και ριπές στη ράχη. Το Kudebi και το Kobi μπορεί να σταματήσουν.</p><p style="--c:${SC[3][1]}"><b>Πάνω από 70 km/h</b>Πιθανό να μείνουν ανοιχτά μόνο τα χαμηλά λιφτ.</p></div>
  <p class="fine">Τα όρια και οι χαρακτηρισμοί «Τέλεια» ως «Δύσκολη» είναι δικός μας κανόνας. Τι ανοίγει το αποφασίζει το χιονοδρομικό.</p>
  <section class="sec"><h2>Δες το και ζωντανά</h2></section><nav class="ulist">${[['lift', 'Ανοιχτά λιφτ τώρα', 'https://status.mta.ski/en/gudauri/gudauri'], ['cam', 'Κάμερα στο Γκουνταούρι', 'https://www.skylinewebcams.com/webcam/georgia/mtskheta-mtianeti/gudauri/ski-resort.html'], ['cam', 'Κάμερα Cafe Vitamin, στην πίστα', 'https://www.skiresort.info/ski-resort/gudauri/webcams/wcy1574'], ['flake', 'Δεύτερη πρόγνωση, Snow-Forecast', 'https://www.snow-forecast.com/resorts/Gudauri/6day/mid']].map(x => `<a target="_blank" rel="noopener" href="${x[2]}">${IC[x[0]]}<b>${x[1]}</b>${IC.web}</a>`).join('')}</nav>
  <p class="fine">Δεδομένα από το <a href="https://open-meteo.com" target="_blank" rel="noopener">Open-Meteo</a>. Είναι μοντέλα, όχι μετρήσεις, και το πάχος χιονιού είναι εκτίμηση. Για κίνδυνο χιονοστιβάδας ρωτήστε οδηγό ή τη διάσωση πριν βγείτε εκτός πίστας.</p></div>`;
}
const viewWeather = () => `<div id="wxp">${wxBody()}</div>`;
function wDayHtml(t) {
  const d = wDay(t); if (!d) return ''; const H = wx.top.hourly, B = wx.base.hourly, o = d.i * 24, hs = Array.from({ length: 13 }, (_, k) => 7 + k), W = 350, X0 = 28, w = (W - X0) / hs.length, x = k => X0 + (k + .5) * w;
  const tv = hs.flatMap(h => [H.temperature_2m[o + h], B.temperature_2m[o + h]]), lo = Math.min(...tv) - 1, hi = Math.max(...tv) + 1, y = v => 20 + (hi - v) / (hi - lo) * 82, ln = A => hs.map((h, k) => `${k ? 'L' : 'M'}${x(k).toFixed(1)} ${y(A[o + h]).toFixed(1)}`).join('');
  const lift = hh => `<rect x="${X0 + 3 * w}" y="0" width="${7 * w}" height="${hh}" fill="#cfe4ef" opacity=".55" rx="6"/>`, hrs = yy => hs.map((h, k) => k % 2 ? `<text x="${x(k)}" y="${yy}" class="c">${h}:00</text>`.replace(':00', '') : '').join('');
  const gm = Math.max(80, ...hs.map(h => H.wind_gusts_10m[o + h])), gy = v => 88 - v / gm * 74, sn = hs.map(h => H.snowfall[o + h] || 0), sm = Math.max(2, ...sn), hasSn = sum(sn) > .2;
  const wear = d.feels <= -22 ? ['Πολύ κρύο', ['Ισοθερμικά πάνω και κάτω, fleece, μπουφάν', 'Μπαλακλάβα: τίποτα γυμνό στο πρόσωπο', 'Χοντρά γάντια και διάλειμμα για ζέσταμα κάθε μία δύο ώρες']] : d.feels <= -12 ? ['Κρύο', ['Ισοθερμικά, λεπτό fleece, μπουφάν', 'Λαιμός ή μπαλακλάβα για το λιφτ', 'Κανονικά χειμερινά γάντια']] : ['Ήπιο', ['Ισοθερμικά και μπουφάν, το fleece στο σακίδιο', 'Αντηλιακό και στα χείλη']];
  const lens = d.cloud > 60 || d.day >= 1 ? 'Ανοιχτόχρωμος φακός στη μάσκα: έχει λίγο φως.' : 'Σκούρος φακός στη μάσκα και αντηλιακό.';
  return `<div class="sb sb-sos wds"><h2>${dlong(t).replace(/^./, c => c.toUpperCase())}</h2><div class="wds-h">${WI[d.ic]}<span>${chip(d)}<b>${d.why}</b></span></div>
  <dl class="nums"><div><dt>Κορυφή</dt><dd>${deg(d.hi)}</dd></div><div><dt>Μοιάζει ως</dt><dd>${deg(d.feels)}</dd></div><div><dt>Χιόνι 24ώρου</dt><dd>${cm(d.sn)} cm</dd></div></dl>
  <figure class="wch"><figcaption>Θερμοκρασία <i style="--c:#1767c9">κορυφή</i> <i style="--c:#c8641b">σπίτι</i></figcaption><svg viewBox="0 0 ${W} 126">${lift(108)}${[lo + 1, hi - 1].map(v => `<text x="${X0 - 4}" y="${y(v) + 4}" class="e">${deg(v)}</text>`).join('')}<path d="${ln(B.temperature_2m)}" fill="none" stroke="#c8641b" stroke-width="2.6"/><path d="${ln(H.temperature_2m)}" fill="none" stroke="#1767c9" stroke-width="2.6"/>${hrs(122)}</svg></figure>
  <figure class="wch"><figcaption>Ριπές ανέμου στην κορυφή, km/h</figcaption><svg viewBox="0 0 ${W} 108">${lift(88)}<path d="M${X0} ${gy(50)}H${W}" stroke="#a86400" stroke-dasharray="3 4"/><text x="${X0 - 4}" y="${gy(50) + 4}" class="e">50</text>${hs.map((h, k) => { const v = H.wind_gusts_10m[o + h] || 0; return `<rect x="${X0 + k * w + 3}" y="${gy(v)}" width="${w - 6}" height="${88 - gy(v)}" rx="3" fill="${v >= 70 ? SC[3][1] : v >= 50 ? '#d08a1c' : '#7fa3ba'}"/>`; }).join('')}${hrs(104)}</svg></figure>
  ${hasSn ? `<figure class="wch"><figcaption>Χιόνι ανά ώρα, cm</figcaption><svg viewBox="0 0 ${W} 74">${lift(54)}${sn.map((v, k) => `<rect x="${X0 + k * w + 3}" y="${54 - v / sm * 40}" width="${w - 6}" height="${v / sm * 40}" rx="3" fill="#5ba3d6"/>${v >= .1 ? `<text x="${x(k)}" y="${50 - v / sm * 40}" class="c">${v.toFixed(1).replace('.', ',')}</text>` : ''}`).join('')}${hrs(70)}</svg></figure>` : ''}
  <p class="fine">Η γαλάζια ζώνη είναι οι ώρες των λιφτ. Ήλιος ${d.up}–${d.dn}.${d.vis != null ? ` Ορατότητα ψηλά ${d.vis < 1000 ? `~${Math.round(d.vis / 100) * 100} μ.` : d.vis > 10000 ? 'καθαρή' : `~${Math.round(d.vis / 1000)} km`}.` : ''}</p>
  <h3>${wear[0]}: τι να φορέσεις</h3><ul class="tips">${[...wear[1], lens].map(v => `<li>${v}</li>`).join('')}</ul></div>`;
}
const dayWx = id => { const t = Object.keys(SKI).find(k => SKI[k] === id), d = t && wDay(t); return d ? `<button class="dwx" data-wday="${t}">${WI[d.ic]}<span>${chip(d)}<b>${d.why}</b><small>${deg(d.lo)} ως ${deg(d.hi)} ψηλά, ριπές ${Math.round(d.gust)} km/h</small></span>${IC.chev}</button>` : ''; };
