(() => {
const $ = s => document.querySelector(s), app = $('#app'), E = window.ETAPES, U = window.UNITES, cfg = window.VIDA_CONFIG || {};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const jour = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const plus = n => { const d = new Date(); d.setDate(d.getDate() + n); return jour(d); };
const melange = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const lire = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const toast = t => { $('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 3200); };

/* ---------- base ---------- */
const prueba = location.hash === '#prueba', // essai d'un chapitre depuis tide : rien n'est lu ni enregistré
  apercu = prueba || location.hash.startsWith('#apercu'), demo = !!window.VIDA_DEMO;
let code = (location.hash.match(/c=([\w-]+)/) || [])[1] || lire('vida.code') || '';
let R = {}, items = [], fermees = [], S = neuf();
function neuf() { return { t: 0, debut: jour(), jours: {}, fait: {}, finies: [], cartes: {}, conf: {}, missions: {}, vues: {}, chansons: {}, glanes: [] }; }
async function rpc(nom, corps) {
  const r = await fetch(cfg.url + '/rest/v1/rpc/' + nom, { method: 'POST', headers: { apikey: cfg.cle, 'content-type': 'application/json' }, body: JSON.stringify(corps) });
  if (!r.ok) throw new Error('http ' + r.status); return r.json();
}
let attente;
function sauver(vite) {
  S.t = Date.now(); if (apercu || demo) return Promise.resolve();
  ecrire('vida.etat', S); clearTimeout(attente);
  const go = () => rpc('vida_guardar', { p_code: code, p_state: S }).catch(() => {});
  if (vite) return go(); attente = setTimeout(go, 1500); return Promise.resolve();
}
function poser(d) { R = d.reglages || {}; items = d.contenu || []; fermees = d.fermees || []; window.poserUnites(R.unidades); }
async function charger() {
  if (demo || apercu) {
    let d = window.VIDA_DEMO; if (!d) d = lire('vida.apercu'); if (!d) return erreur('ouvre l’aperçu depuis ton espace.');
    poser({ reglages: d.reglages, contenu: d.contenu.filter(c => apercu || !c.brouillon) }); return true;
  }
  if (!code) return demander();
  try {
    const d = await rpc('vida_abrir', { p_code: code });
    if (!d) return demander('ce code ne marche pas (ou plus).');
    ecrire('vida.code', code); poser(d); ecrire('vida.copie', { reglages: d.reglages, contenu: d.contenu, fermees: d.fermees });
    const local = lire('vida.etat'), loin = d.state && d.state.t ? d.state : null;
    if (lire('vida.pour') !== code) { ecrire('vida.pour', code); S = { ...neuf(), ...(loin || {}) }; }
    else S = { ...neuf(), ...((local?.t || 0) > (loin?.t || 0) ? local : loin || {}) };
    ecrire('vida.etat', S); if ((local?.t || 0) > (loin?.t || 0)) sauver();
  } catch {
    const c = lire('vida.copie'); if (!c) return erreur('pas de connexion. réessaie dans un moment.');
    poser(c); S = { ...neuf(), ...(lire('vida.etat') || {}) }; toast('hors ligne : ta progression partira plus tard');
  }
  return true;
}
function erreur(t) { app.innerHTML = `<div class="pile"><h1>ay, ay, ay.</h1><p>${esc(t)}</p><button class="btn" id="re">réessayer</button></div>`; $('#re').onclick = () => location.reload(); }
function demander(msg) {
  app.innerHTML = `<form class="pile"><h1>¿quién eres?</h1><p>colle ici le lien ou le code que tu as reçu.</p>${msg ? `<p class="verdict">${esc(msg)}</p>` : ''}<label>ton code<input class="code" name="c" autocomplete="off" required></label><button class="btn">entrar</button></form>`;
  $('form').onsubmit = async e => { e.preventDefault(); const v = e.target.c.value.trim(); code = (v.match(/c=([\w-]+)/) || [0, v])[1]; if (await charger()) accueil(); };
}
const nom = t => String(t ?? '').replaceAll('{el}', R.el || 'él').replaceAll('{ella}', R.ella || 'ella');
const de = (k, st) => items.filter(i => i.kind === k && (st === undefined || i.stage === st));

/* ---------- parcours ---------- */
function etapes(st) {
  const sc = de('escena', st), out = [];
  (U[st] || []).forEach((u, i) => {
    const k = cu(st, i);
    if (sc[i]) out.push({ k: 's' + sc[i].id, type: 'scene', sc: sc[i], min: 1 });
    out.push({ k: k + 'l', type: 'lecon', u, min: 1.5 }, { k: k + 'q', type: 'quiz', u, min: 1.5 }, { k: k + 'm', type: 'mots', u, st, min: 2.5 }, { k: k + 'e', type: 'ecoute', u, min: 1.5 }, { k: k + 'd', type: 'dialogue', u, min: 2.5 }, { k: k + 'p', type: 'parler', u, min: 1.5 });
  });
  sc.slice((U[st] || []).length).forEach(s => out.push({ k: 's' + s.id, type: 'scene', sc: s, min: 1 }));
  return out;
}
const reste = st => etapes(st).filter(e => !S.fait[e.k]);
const part = st => { const t = etapes(st); return t.length ? 1 - reste(st).length / t.length : 0; };
const ouverte = id => !!U[id] || de('escena', id).length > 0; // une étape sans leçons s'ouvre dès qu'elle a une scène
const ouvertes = () => E.filter(e => ouverte(e.id));
const actuelle = () => (S.choix && reste(S.choix).length ? S.choix : ouvertes().find(e => reste(e.id).length)?.id) || null;
const cle = m => m[0] + '|' + m[1];
const cu = window.cleUnite; // clé de progression d'un chapitre
function tousMots() { const t = []; for (const st in U) U[st].forEach(u => t.push(...u.mots)); de('mot').forEach(i => t.push([i.data.es, i.data.fr, i.data.it || ''])); for (const c of Object.values(S.chansons)) t.push(...c.mots.map(m => [m[0], m[1], ''])); t.push(...S.glanes); return t; }
function aRevoir() { const j = jour(), t = tousMots(); return melange(t.filter(m => S.cartes[cle(m)] && S.cartes[cle(m)].du <= j)); }
function nouveauxPerso() { return de('mot').filter(i => !i.stage || S.finies.includes(i.stage) || i.stage === actuelle()).map(i => [i.data.es, i.data.fr, i.data.it || '']).filter(m => !S.cartes[cle(m)]); }
function serie() { let n = 0, d = new Date(); if (!S.jours[jour(d)]) d.setDate(d.getDate() - 1); while (S.jours[jour(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }

/* ---------- dessins ---------- */
const dessin = id => `<svg viewBox="0 0 32 32" aria-hidden="true">${window.DIBUJOS[id] || window.DIBUJOS.perezoso}</svg>`;
const HP = `<svg viewBox="0 0 24 24" fill="none" stroke="#24324F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>`;
const MIC = `<svg viewBox="0 0 24 24" fill="none" stroke="#24324F" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>`;

/* ---------- accueil ---------- */
const amor = () => R.apodo || 'cariño';
const saludo = () => { const h = new Date().getHours(); return (h >= 5 && h < 12 ? 'buenos días' : h >= 12 && h < 19 ? 'buenas tardes' : 'buenas noches') + ', ' + amor(); };
const MIMOS = ['qué bueno verte.', 'te estaba esperando.', '¿cómo estás, mi amor?', 'hoy también te quiero.', '¿me regalas unos minutos?', 'hablas cada día más lindo.', 'un ratico de español y un beso.'];
const mimo = () => MIMOS[Math.floor(Date.now() / 864e5) % MIMOS.length];
function accueil() {
  arreter(); scrollTo(0, 0);
  if (!S.vues.bienvenue && R.bienvenida) {
    app.innerHTML = `<div class="pile" style="padding-top:12vh"><div style="width:130px">${dessin('perezoso')}</div><h1>${esc(saludo())}.</h1><p style="font-size:1.2rem">${esc(nom(R.bienvenida))}</p><button class="btn" id="go">nacer</button><p class="gris petit">${esc(R.ella || 'ta prof')} suit tes progrès 👀 : tes jours, tes minutes, tes erreurs et ce que tu écris sur les chansons. pas ta voix, elle reste sur ton téléphone.</p></div>`;
    $('#go').onclick = () => { S.vues.bienvenue = 1; sauver(); accueil(); }; return;
  }
  const ici = actuelle(), n = serie(), H = 122, haut = E.length * H;
  const pts = E.map((e, i) => [i % 2 ? 82 : 18, i * H + H / 2]);
  let p = `M${pts[0]}`; for (let i = 1; i < pts.length; i++) { const m = (pts[i - 1][1] + pts[i][1]) / 2; p += ` C${pts[i - 1][0]} ${m} ${pts[i][0]} ${m} ${pts[i]}`; }
  let compte = ''; if (R.panama) { const j = Math.ceil((new Date(R.panama + 'T00:00') - new Date()) / 864e5); if (j > 0) compte = `panama dans ${j} jour${j > 1 ? 's' : ''}`; else if (j > -30) compte = '¡estamos en panamá!'; }
  const sem = Math.max(0, Math.floor((new Date(jour()) - new Date(S.debut)) / 6048e5)), ms = de('mision'), mi = ms.length ? ms[sem % ms.length] : null, mk = mi ? sem + ':' + mi.id : '';
  const su = de('surprise');
  app.innerHTML = `<header class="tete"><div><h1>${esc(saludo())}.</h1><p class="gris">${esc(mimo())}</p>${compte ? `<p class="etiq">${esc(compte)}</p>` : ''}</div><p class="serie"><b>${n}</b><span class="petit">jour${n > 1 ? 's' : ''} de suite</span></p></header>
  <section class="temps"><h2>${S.jours[jour()] ? 'encore un peu ?' : 'tu as combien de temps ?'}</h2><div class="rang">${[5, 15, 30].map(m => `<button data-min="${m}">${m}<small>minutes</small></button>`).join('')}</div></section>
  ${mi ? `<section class="bloc mission"><h3>mission à deux de la semaine</h3><p class="cliq" lang="es">${cliquable(nom(mi.data.texte))}</p><div id="glo" role="status"></div>${mi.data.fr ? '<button class="lien petit" id="tr">tout traduire</button>' : ''}<label><input type="checkbox" id="mi" ${S.missions[mk] ? 'checked' : ''}> mission accomplie</label></section>` : ''}
  ${blocChanson()}
  <section class="chemin" style="height:${haut}px" aria-label="ta vie en espagnol"><svg viewBox="0 0 100 ${haut}" preserveAspectRatio="none" aria-hidden="true"><path d="${p}" fill="none" stroke="#FCDDD0" stroke-width="14" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
  ${E.map((e, i) => { const ok = ouverte(e.id), f = ok && !reste(e.id).length, pc = ok ? Math.round(part(e.id) * 100) : 0; return `<button class="pas ${i % 2 ? 'd' : 'g'} ${!ok ? 'tard' : f ? 'fini' : e.id === ici ? 'ici' : ''}" style="top:${i * H + H / 2}px" data-st="${e.id}" ${ok ? '' : 'disabled'}><i class="rond">${dessin(e.id)}</i><span><b>${e.nom}</b><small>${!ok ? 'bientôt' : f ? 'vécu' : pc ? pc + ' %' : e.sous}</small></span></button>`; }).join('')}</section>
  ${su.length || fermees.length ? `<section class="pile"><h2>tes surprises</h2><div class="surp">${su.map(s => `<button data-su="${s.id}">${esc(nom(s.data.titre || 'surprise'))}</button>`).join('')}${fermees.map(f => `<div>${f.apres && !S.finies.includes(f.apres) ? 'fermée. finis « ' + esc(E.find(e => e.id === f.apres)?.nom || '') + ' ».' : 'fermée. patience…'}</div>`).join('')}</div></section>` : ''}
  <p class="gris petit" style="margin-top:26px">${apercu ? 'aperçu : rien n’est enregistré.' : esc(R.ella || 'ta prof') + ' suit tes progrès 👀'}</p>`;
  app.querySelectorAll('[data-min]').forEach(b => b.onclick = () => seance(+b.dataset.min));
  app.querySelectorAll('[data-st]').forEach(b => b.onclick = () => ficheEtape(b.dataset.st));
  app.querySelectorAll('[data-su]').forEach(b => b.onclick = () => surprise(b.dataset.su));
  if ($('#ch')) $('#ch').onclick = chanson; if ($('#chl')) $('#chl').onclick = carnet;
  if (mi) brancherMots(mi);
  if (mi) $('#mi').onchange = e => { if (e.target.checked) S.missions[mk] = jour(); else delete S.missions[mk]; sauver(); };
}
function ficheEtape(st) {
  const e = E.find(x => x.id === st), sc = de('escena', st).filter(s => S.fait['s' + s.id]);
  scrollTo(0, 0);
  app.innerHTML = `<div class="barre"><button id="x" aria-label="retour">←</button></div><div class="pile"><div style="width:96px">${dessin(st)}</div><h1>${e.nom}</h1><p class="gris">${e.sous}</p>
  ${(U[st] || []).map((u, i) => `<div class="bloc"><h3>${i + 1}. ${esc(u.titre)}</h3><p class="gris petit">${S.fait[cu(st, i) + 'p'] ? 'fait' : u.mots.length + ' mots, un dialogue, un piège italien'}</p>${S.fait[cu(st, i) + 'l'] ? `<button class="petit" data-l="${i}" style="text-decoration:underline;padding:8px 0;min-height:44px">relire la leçon</button>` : ''}</div>`).join('')}
  ${reste(st).length ? `<button class="btn" id="ch">${actuelle() === st ? 'c’est ici que tu en es' : 'continuer par cette étape'}</button>` : '<p class="verdict ok">étape vécue. les mots reviennent dans tes révisions.</p>'}
  ${sc.length ? `<h2>relire l’histoire</h2>${sc.map(s => `<button class="btn clair" data-sc="${s.id}">${esc(nom(s.data.titre))}</button>`).join('')}` : ''}</div>`;
  $('#x').onclick = accueil; if ($('#ch')) $('#ch').onclick = () => { S.choix = st; sauver(); accueil(); };
  const seul = pas => { file = [pas]; idx = 0; total = 0; libre = () => ficheEtape(st); montrer(); };
  app.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => seul({ type: 'scene', sc: items.find(i => i.id === b.dataset.sc) }));
  app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => seul({ type: 'lecon', u: U[st][b.dataset.l] }));
}
/* ---------- mots cliquables ---------- */
const cliquable = t => t.split(/([\p{L}\p{M}]+)/u).map((x, i) => i % 2 ? `<button>${esc(x)}</button>` : esc(x)).join('');
function brancherMots(mi) {
  const g = Object.fromEntries((mi.data.mots || []).map(m => [norm(m[0]), m[1]]));
  if ($('#tr')) $('#tr').onclick = () => { $('#glo').innerHTML = `<p class="glo">${esc(nom(mi.data.fr))}</p>`; };
  app.querySelectorAll('.cliq button').forEach(b => b.onclick = () => {
    const es = b.textContent, k = norm(es), fr = g[k] || tousMots().find(m => nu(m[0]) === nu(es))?.[1]; app.querySelectorAll('.cliq .on').forEach(x => x.classList.remove('on')); b.classList.add('on'); dire(es);
    if (!fr) { $('#glo').innerHTML = `<p class="glo"><b>${esc(es)}</b> <a href="https://www.wordreference.com/esfr/${encodeURIComponent(k)}" target="_blank" rel="noopener">chercher dans le dictionnaire</a></p>`; return; }
    const m = [k, fr, ''], deja = !!S.cartes[cle(m)];
    $('#glo').innerHTML = `<div class="glo"><p><b>${esc(es)}</b> : ${esc(fr)}</p><button class="lien petit" ${deja ? 'disabled' : ''}>${deja ? 'déjà dans tes cartes' : 'ajouter à mes cartes'}</button></div>`;
    $('#glo button').onclick = e => { if (!tousMots().some(x => cle(x) === cle(m))) S.glanes.push(m); S.cartes[cle(m)] = { b: 0, du: plus(1), ok: 0, ko: 0 }; sauver(); e.target.disabled = true; e.target.textContent = 'ajouté, à revoir demain'; };
  });
}

/* ---------- chansons ---------- */
const liste = () => R.canciones || window.CANCIONES || [];
const parSemaine = () => R.chansons_semaine || 2;
const lundi = () => { const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return jour(d); };
const cetteSemaine = () => Object.values(S.chansons).filter(c => c.d >= lundi()).length;
const nonLues = () => Object.keys(S.chansons).filter(id => R.reponses?.[id] && S.vues['r' + id] !== R.reponses[id]).length;
function blocChanson() {
  if (!liste().length) return ''; const n = cetteSemaine(), m = parSemaine(), nl = nonLues(), encours = S.chanson && liste().find(c => c.id === S.chanson);
  return `<section class="bloc pile chanson"><div><h3>${encours ? 'ta chanson en cours' : 'le défi chanson'}</h3><p>${encours ? `${esc(encours.t)}, ${esc(encours.a)}` : n >= m ? `${n} cette semaine : c’est tout bon. la prochaine t’attend lundi.` : `${n} sur ${m} cette semaine. écoute, puis raconte ce que tu as compris.`}</p></div><button class="btn ${!encours && n >= m ? 'clair' : ''}" id="ch">${encours ? 'reprendre' : n >= m ? 'j’en veux encore une' : 'tirer une chanson'}</button>${Object.keys(S.chansons).length ? `<button id="chl" class="lien">${nl ? esc(R.ella || 'ta prof') + ' t’a répondu' : 'mon carnet de chansons'}</button>` : ''}</section>`;
}
function tirer(sauf) { const l = liste().filter(c => !S.chansons[c.id]), k = l.filter(c => c.id !== sauf), c = (k.length ? k : l); return c.length ? c[Math.random() * c.length | 0].id : null; }
function chanson() {
  let c = liste().find(x => x.id === S.chanson && !S.chansons[x.id]); if (!c) { S.chanson = tirer(); sauver(); c = liste().find(x => x.id === S.chanson); }
  scrollTo(0, 0); if (!c) { toast('tu as écouté toutes les chansons !'); return; }
  const b = lire('vida.brouillon'), br = b && b.id === c.id ? b : { mots: [] };
  const mot = (m = ['', '']) => `<div class="motc"><input class="champ" data-k="es" lang="es" aria-label="mot en espagnol" placeholder="le mot" maxlength="60" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(m[0])}"><input class="champ" data-k="fr" aria-label="sa traduction en français" placeholder="en français" maxlength="80" autocapitalize="off" value="${esc(m[1])}"><button type="button" class="lien" data-dico>le chercher dans le dictionnaire</button></div>`;
  app.innerHTML = `<div class="barre"><button id="x" aria-label="retour">←</button></div><div class="pile"><p class="quoi">le défi chanson</p><h1>${esc(c.t)}</h1><p class="gris">${esc(c.a)}</p>
  <a class="btn" href="https://open.spotify.com/track/${encodeURIComponent(c.id)}" target="_blank" rel="noopener">écouter sur spotify</a><a class="btn clair" href="https://www.google.com/search?q=${encodeURIComponent('letra ' + c.t + ' ' + c.a)}" target="_blank" rel="noopener">trouver les paroles</a>
  <p class="gris petit">première écoute sans les paroles, deuxième avec. sur spotify, elles sont souvent sous le lecteur.</p>
  <form class="pile"><label>de quoi elle parle ?<textarea name="sujet" maxlength="600" required placeholder="une phrase suffit. en espagnol si tu oses.">${esc(br.sujet)}</textarea></label><label>qu’est-ce que tu as compris ?<textarea name="compris" maxlength="2000" required>${esc(br.compris)}</textarea></label>
  <h3>les mots que tu ne connaissais pas</h3><p class="gris petit">au moins un. ils deviennent des cartes à réviser.</p><div class="pile" id="ms">${(br.mots.length ? br.mots : [['', '']]).map(mot).join('')}</div><button type="button" class="btn clair" id="pl">ajouter un mot</button><button class="btn">envoyer à ${esc(R.ella || 'ta prof')}</button></form>
  <button class="lien" id="au">elle ne me dit rien, tires-en une autre</button></div>`;
  const f = $('form'), mots = () => [...f.querySelectorAll('.motc')].map(d => [...d.querySelectorAll('input')].map(i => i.value.trim().toLowerCase()));
  f.oninput = () => ecrire('vida.brouillon', { id: c.id, sujet: f.sujet.value, compris: f.compris.value, mots: mots() });
  f.onclick = e => { if (!e.target.matches('[data-dico]')) return; const m = e.target.parentNode.querySelector('input').value.trim(); if (!m) return toast('écris d’abord le mot'); window.open('https://www.wordreference.com/esfr/' + encodeURIComponent(m), '_blank', 'noopener'); };
  $('#pl').onclick = () => { if (f.querySelectorAll('.motc').length < 10) $('#ms').insertAdjacentHTML('beforeend', mot()); };
  $('#x').onclick = accueil; $('#au').onclick = () => { S.chanson = tirer(c.id); sauver(); chanson(); };
  f.onsubmit = async e => {
    e.preventDefault(); const l = mots().filter(m => m[0] || m[1]); if (!l.length) return toast('il manque au moins un mot nouveau'); if (l.some(m => !m[0] || !m[1])) return toast('chaque mot a besoin de sa traduction');
    if (!f.sujet.value.trim() || !f.compris.value.trim()) return toast('raconte un peu ce que tu as compris');
    S.chansons[c.id] = { d: jour(), t: c.t, a: c.a, sujet: f.sujet.value.trim(), compris: f.compris.value.trim(), mots: l }; S.chanson = null;
    l.forEach(m => { S.cartes[cle(m)] = S.cartes[cle(m)] || { b: 0, du: plus(1), ok: 0, ko: 0 }; }); ecrire('vida.brouillon', null); noter(5); accueil(); toast(`envoyé. ${l.length > 1 ? l.length + ' mots rejoignent' : 'un mot rejoint'} tes cartes.`); sauver(true);
  };
}
function carnet() {
  scrollTo(0, 0); const l = Object.entries(S.chansons).sort((a, b) => b[1].d.localeCompare(a[1].d));
  app.innerHTML = `<div class="barre"><button id="x" aria-label="retour">←</button></div><div class="pile"><h1>mon carnet de chansons</h1>${l.map(([id, c]) => `<div class="bloc pile"><div><h3>${esc(c.t)}</h3><p class="gris petit">${esc(c.a)}</p></div><p class="large">${esc(c.sujet)}</p><p class="large">${esc(c.compris)}</p><p>${c.mots.map(m => `<b>${esc(m[0])}</b> : ${esc(m[1])}`).join('<br>')}</p>${R.reponses?.[id] ? `<div class="verdict"><b>${esc(R.ella || 'ta prof')}</b><span class="large">${esc(R.reponses[id])}</span></div>` : ''}</div>`).join('')}</div>`;
  $('#x').onclick = accueil; let ch = 0; l.forEach(([id]) => { if (R.reponses?.[id] && S.vues['r' + id] !== R.reponses[id]) { S.vues['r' + id] = R.reponses[id]; ch = 1; } }); if (ch) sauver();
}
async function surprise(id) {
  const s = items.find(i => i.id === id); scrollTo(0, 0);
  app.innerHTML = `<div class="barre"><button id="x" aria-label="retour">←</button></div><div class="pile"><h1>${esc(nom(s.data.titre))}</h1><div id="med"></div><p style="font-size:1.2rem;white-space:pre-wrap">${esc(nom(s.data.texte))}</p></div>`;
  $('#x').onclick = accueil; if (!S.vues[id]) { S.vues[id] = jour(); sauver(); }
  if (!s.media_type) return; $('#med').textContent = 'un momento…';
  let m = s.media; if (!m && !demo && !apercu) m = await rpc('vida_media', { p_code: code, p_id: id }).catch(() => null);
  if (!$('#med')) return; $('#med').textContent = '';
  if (!m) { $('#med').textContent = apercu ? '(la photo ou le vocal s’affichera ici)' : 'impossible de l’ouvrir sans connexion.'; return; }
  if (/^data:image\/(jpeg|png|webp)/.test(m)) { const i = new Image(); i.src = m; i.className = 'photo'; i.alt = s.data.titre || ''; $('#med').append(i); }
  else if (/^data:audio\//.test(m)) { const a = document.createElement('audio'); a.controls = true; a.src = m; $('#med').append(a); }
}

/* ---------- voix ---------- */
let voix = null; const synth = window.speechSynthesis;
function choisirVoix() { const v = synth ? synth.getVoices() : [], l = x => x.lang.replace('_', '-').toLowerCase(); for (const p of ['es-ve', 'es-co', 'es-419', 'es-mx', 'es-us', 'es-']) { const f = v.find(x => l(x).startsWith(p)); if (f) { voix = f; return; } } }
choisirVoix(); if (synth) synth.onvoiceschanged = choisirVoix;
let muet = prueba; if (prueba) addEventListener('pointerdown', () => { muet = false; }, true); // en essai : pas de voix avant qu'on touche l'écran
function dire(t, lent) { if (muet) return; if (!synth) return toast('pas de voix sur cet appareil'); synth.cancel(); const u = new SpeechSynthesisUtterance(nom(t)); if (voix) u.voice = voix; u.lang = voix ? voix.lang : 'es-MX'; u.rate = lent ? .6 : .92; synth.speak(u); }
let rec = null, flux = null;
function arreter() { try { synth?.cancel(); } catch {} if (rec && rec.state === 'recording') { rec.onstop = null; rec.stop(); } flux?.getTracks().forEach(t => t.stop()); rec = flux = null; }
async function micro(b, sortie) {
  if (rec && rec.state === 'recording') { rec.stop(); return; }
  try { flux = await navigator.mediaDevices.getUserMedia({ audio: true }); if (!b.isConnected) return arreter(); }
  catch { sortie.textContent = 'micro non autorisé : dis-le quand même à voix haute.'; return; }
  const m = []; rec = new MediaRecorder(flux); rec.ondataavailable = e => m.push(e.data);
  rec.onstop = () => { flux?.getTracks().forEach(t => t.stop()); b.classList.remove('on'); b.setAttribute('aria-label', 'recommencer'); const a = document.createElement('audio'); a.controls = true; a.src = URL.createObjectURL(new Blob(m, { type: rec?.mimeType || 'audio/mp4' })); sortie.replaceChildren(a); a.play().catch(() => {}); };
  synth?.cancel(); rec.start(); b.classList.add('on'); b.setAttribute('aria-label', 'arrêter'); sortie.textContent = 'je t’écoute… touche encore pour arrêter.';
}

/* ---------- séance ---------- */
let file = [], idx = 0, total = 0, libre = null, minutes = 0, bilan = null;
function seance(min) {
  libre = null; minutes = min; bilan = { bon: 0, faux: 0, it: [], fini: null }; const st = actuelle(); let t = min; file = [];
  const rev = aRevoir().slice(0, min === 5 ? 6 : min === 15 ? 14 : 28), perso = nouveauxPerso().slice(0, min === 5 ? 1 : 3);
  const cartes = rev; if (cartes.length) { file.push({ type: 'cartes', liste: cartes }); t -= cartes.length * .2; } t -= perso.length * .3;
  // l'étape choisie d'abord ; s'il reste du temps, la suivante. les pas restent dans l'ordre.
  let suite = st ? reste(st).map(e => ({ ...e, st })) : [];
  if (st) for (const e of ouvertes()) if (e.id !== st) suite.push(...reste(e.id).map(x => ({ ...x, st: e.id })));
  for (const e of suite) { if (t < e.min * .6 && file.some(f => f.k)) break; file.push(e); t -= e.min; }
  if (!file.length || (!st && file.length < 2)) { const m = melange(tousMots().filter(x => S.cartes[cle(x)])).slice(0, min); if (m.length && !cartes.length) file.push({ type: 'cartes', liste: m }); }
  if (perso.length) { const i = file.at(-1)?.type === 'parler' ? file.length - 1 : file.length; file.splice(i, 0, { type: 'mots', u: { mots: perso } }); } // ses mots perso, présentés puis demandés, après l'histoire
  if (file.at(-1)?.type !== 'parler') { // on finit toujours par parler
    const connus = []; for (const s in U) U[s].forEach((u, i) => { if (S.fait[cu(s, i) + 'l'] || file.some(f => f.u === u)) connus.push(...u.parler); });
    if (connus.length) file.push({ type: 'parler', u: { parler: melange(connus).slice(0, min === 5 ? 1 : 2) } });
  }
  idx = 0; total = file.length; montrer();
}
const LIB = { scene: 'l’histoire', lecon: 'le piège italien', quiz: 'quiz', mots: 'nouveaux mots', cartes: 'révision', ecoute: 'écoute', dialogue: 'dialogue', parler: 'à toi de parler' };
function montrer() {
  arreter(); scrollTo(0, 0);
  if (idx >= file.length) return libre ? libre() : fin();
  const p = file[idx];
  app.innerHTML = `<div class="barre"><button id="x" aria-label="quitter">×</button>${total ? `<i role="progressbar" aria-valuenow="${idx}" aria-valuemax="${total}"><b style="width:${idx / total * 100}%"></b></i>` : ''}</div><div class="pile" id="z"></div>`;
  $('#x').onclick = () => { if (idx && !libre) noter(Math.max(1, Math.round(minutes * idx / total))); libre ? libre() : accueil(); };
  ECR[p.type]($('#z'), p, () => { if (p.k) { S.fait[p.k] = jour(); if (p.st && !reste(p.st).length && !S.finies.includes(p.st)) { S.finies.push(p.st); bilan.fini = p.st; } sauver(); } idx++; montrer(); });
}
function noter(m) { const j = jour(); S.jours[j] = (S.jours[j] || 0) + m; sauver(); }
const titre = (p, t) => `<p class="quoi">${LIB[p.type]}</p><h2>${esc(t)}</h2>`;
const bouton = (z, t, f) => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = t; b.onclick = f; z.append(b); return b; };
const ajout = (z, h) => { const d = document.createElement('div'); d.innerHTML = h; const n = d.firstElementChild; z.append(n); n.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return n; };

const norm = s => String(s).toLowerCase().normalize('NFC').replace(/[¿?¡!.,;:«»()…]/g, ' ').replace(/[’']/g, ' ').replace(/\s+/g, ' ').trim();
const plat = s => norm(s).replace(/ñ/g, '~').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const nu = s => plat(s).replace(/^(el|la|los|las|un|una) /, '');
const nuIt = s => plat(s).replace(/^(il|lo|la|i|gli|le|un|una|uno|el) /, '');
function juger(rep, m) { // 'ok' | 'accent' | 'article' | 'it' | 'non'
  if (norm(rep) === norm(m[0])) return 'ok';
  if (plat(rep) === plat(m[0])) return 'accent';
  if (nu(rep) === nu(m[0])) return /^(el|la|los|las) /.test(m[0]) ? 'article' : 'ok';
  if (m[2] && nuIt(rep) === nuIt(m[2])) return 'it';
  return 'non';
}
function carte(z, m, apres, encore) {
  z.innerHTML = `<p class="quoi">${encore}</p><h2>${esc(m[1])}</h2><form class="pile"><input class="champ" name="r" aria-label="ta réponse en espagnol" placeholder="en espagnol" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="es"><div class="touches">${['á', 'é', 'í', 'ó', 'ú', 'ñ'].map(c => `<button type="button">${c}</button>`).join('')}</div><button class="btn">vérifier</button><button type="button" class="btn clair" id="nsp">je ne sais pas</button></form>`;
  const f = z.querySelector('form'), i = f.r; i.focus({ preventScroll: true });
  f.querySelectorAll('.touches button').forEach(b => b.onclick = () => { i.setRangeText(b.textContent, i.selectionStart, i.selectionEnd, 'end'); i.focus(); });
  const juge = v => {
    const c = S.cartes[cle(m)] || (S.cartes[cle(m)] = { b: 0, du: jour(), ok: 0, ko: 0 }), bon = ['ok', 'accent', 'article'].includes(v);
    if (bon) { c.b = Math.min(6, c.b + 1); c.ok++; if (bilan) bilan.bon++; } else { c.b = 0; c.ko++; if (bilan) bilan.faux++; }
    c.du = plus([0, 1, 3, 7, 16, 35, 70][c.b]);
    if (v === 'it') { S.conf[cle(m)] = (S.conf[cle(m)] || 0) + 1; bilan?.it.push(m); }
    sauver(); f.remove(); dire(m[0]);
    const t = { ok: ['eso es.', ''], accent: ['presque parfait.', 'regarde l’accent.'], article: ['oui.', 'apprends-le avec son article.'], it: ['ça, c’est de l’italien.', `« ${m[2]} » reste en italie.`], non: ['pas encore.', 'il reviendra plus tard.'], nsp: ['pas grave.', 'maintenant tu le sais.'] }[v];
    ajout(z, `<div class="verdict ${bon ? 'ok' : ''}" role="status"><b>${t[0]}</b><span class="es">${esc(m[0])}</span><br>${esc(t[1])}</div>`);
    const r = document.createElement('div'); r.className = 'pile'; z.append(r); const e = document.createElement('button'); e.className = 'btn clair'; e.textContent = 'réécouter'; e.onclick = () => dire(m[0]); bouton(r, 'continuer', () => apres(bon)).focus({ preventScroll: true }); r.append(e);
  };
  f.onsubmit = e => { e.preventDefault(); if (i.value.trim()) juge(juger(i.value, m)); }; $('#nsp').onclick = () => juge('nsp');
}
function serieCartes(z, liste, suite) { const q = [...liste], vus = new Set(); let fait = 0; const n = q.length; const un = () => { if (!q.length) return suite(); const m = q.shift(); carte(z, m, bon => { if (!bon && !vus.has(cle(m))) { vus.add(cle(m)); q.push(m); } else fait++; un(); }, `mot ${Math.min(fait + 1, n)} sur ${n}`); }; un(); }

const ECR = {
  scene(z, p, ok) {
    z.innerHTML = titre(p, nom(p.sc.data.titre)); let i = 0; const L = p.sc.data.lignes || [];
    const b = bouton(z, 'suite', () => un()); const un = () => {
      if (i >= L.length) return ok(); const [q, es, fr] = L[i++], moi = q === '{el}';
      const n = document.createElement('button'); n.className = 'ligne ' + (!q ? 'narr' : moi ? 'moi' : ''); n.innerHTML = `${q ? `<b>${esc(nom(q))}</b>` : ''}<span class="es">${esc(nom(es))}</span><em hidden>${esc(nom(fr))}</em>`;
      n.onclick = () => { n.querySelector('em').hidden = !n.querySelector('em').hidden; dire(es); }; b.before(n); if (q) dire(es);
      if (i === 1) { const g = document.createElement('p'); g.className = 'gris petit'; g.textContent = 'touche une phrase pour l’entendre et la traduire.'; b.before(g); }
      if (i >= L.length) b.textContent = 'continuer'; b.scrollIntoView({ block: 'end', behavior: 'smooth' });
    }; un();
  },
  lecon(z, p, ok) {
    z.innerHTML = titre(p, p.u.titre) + `<p>${esc(p.u.lecon.regle)}</p><div class="bloc"><table class="comp"><tr><th>italien</th><th>espagnol</th><th>français</th></tr>${p.u.lecon.ex.map(e => `<tr><td class="it">${esc(e[0])}</td><td class="ok">${esc(e[1])}</td><td>${esc(e[2])}</td></tr>`).join('')}</table></div>`;
    bouton(z, 'compris', ok);
  },
  quiz(z, p, ok) {
    const q = melange(p.u.quiz); let i = 0;
    const un = () => {
      if (i >= q.length) return ok(); const [t, bon, f1, f2, pq] = q[i++];
      z.innerHTML = `<p class="quoi">quiz, ${i} sur ${q.length}</p><h2>${esc(t)}</h2><div class="choix">${melange([bon, f1, f2]).map(r => `<button>${esc(r)}</button>`).join('')}</div>`;
      const bs = [...z.querySelectorAll('.choix button')]; bs.forEach(b => b.onclick = () => {
        const juste = b.textContent === bon; bs.forEach(x => { x.disabled = true; x.style.color = 'inherit'; if (x.textContent === bon) x.classList.add('bon'); }); if (!juste) b.classList.add('faux'); if (bilan) juste ? bilan.bon++ : bilan.faux++;
        S.quiz = S.quiz || { ok: 0, ko: 0 }; juste ? S.quiz.ok++ : S.quiz.ko++; sauver();
        ajout(z, `<div class="verdict ${juste ? 'ok' : ''}" role="status"><b>${juste ? 'eso es.' : 'pas tout à fait.'}</b>${esc(pq)}</div>`); bouton(z, 'continuer', un).focus({ preventScroll: true }); scrollTo({ top: 9999, behavior: 'smooth' });
      });
    }; un();
  },
  mots(z, p, ok) {
    z.innerHTML = titre(p, 'touche un mot pour l’entendre') + `<div class="bloc"><table class="comp">${p.u.mots.map((m, i) => `<tr><td class="ok"><button data-i="${i}" style="padding:8px 0;font-weight:650;text-align:left;min-height:40px">${esc(m[0])}</button></td><td style="padding-top:16px">${esc(m[1])}</td></tr>`).join('')}</table></div>`;
    z.querySelectorAll('[data-i]').forEach(b => b.onclick = () => dire(p.u.mots[b.dataset.i][0])); bouton(z, 'je suis prêt', () => serieCartes(z, melange(p.u.mots), ok));
  },
  cartes(z, p, ok) { serieCartes(z, p.liste, ok); },
  ecoute(z, p, ok) {
    let i = 0; const un = () => {
      if (i >= p.u.ecoute.length) return ok(); const ph = p.u.ecoute[i++], mots = norm(ph).split(' '); let rep = [];
      z.innerHTML = titre(p, 'qu’est-ce que tu entends ?') + `<button class="son" aria-label="écouter">${HP}</button><button class="petit gris" id="lent" style="min-height:44px">plus lentement</button><div class="mots rep" aria-label="ta phrase"></div><div class="mots src"></div>`;
      $('.son').onclick = () => dire(ph); $('#lent').onclick = () => dire(ph, 1); const src = melange(mots.map((m, k) => ({ m, k })));
      const v = bouton(z, 'vérifier', () => {
        const juste = rep.map(r => r.m).join(' ') === mots.join(' '); v.remove(); z.querySelectorAll('.mots button').forEach(b => b.disabled = true);
        ajout(z, `<div class="verdict ${juste ? 'ok' : ''}" role="status"><b>${juste ? 'bien entendu.' : 'écoute encore :'}</b><span class="es">${esc(ph)}</span></div>`); if (!juste) dire(ph, 1); bouton(z, 'continuer', un); scrollTo({ top: 9999, behavior: 'smooth' });
      });
      const des = () => { const mk = (x, a) => { const b = document.createElement('button'); b.textContent = x.m; b.onclick = a; return b; }; $('.rep').replaceChildren(...rep.map(x => mk(x, () => { rep = rep.filter(y => y !== x); des(); }))); $('.src').replaceChildren(...src.filter(x => !rep.includes(x)).map(x => mk(x, () => { rep.push(x); des(); }))); v.disabled = rep.length !== mots.length; };
      des(); dire(ph);
    }; un();
  },
  dialogue(z, p, ok) {
    z.innerHTML = titre(p, 'réponds à voix haute, puis compare'); let i = 0; const L = p.u.dialogue;
    const un = () => {
      if (i >= L.length) { bouton(z, 'continuer', ok); return; } const [q, es, fr] = L[i++];
      if (q === 'a') { const n = ajout(z, `<button class="ligne"><span class="es">${esc(es)}</span><em hidden>${esc(fr)}</em></button>`); n.onclick = () => { n.querySelector('em').hidden = false; dire(es); }; dire(es); un(); }
      else { const n = ajout(z, `<div class="ligne moi"><b>dis en espagnol</b>${esc(fr)}</div>`); const b = bouton(z, 'je l’ai dit, montre', () => { b.remove(); n.innerHTML = `<b>toi</b><span class="es">${esc(es)}</span>`; n.onclick = () => dire(es); if (i >= L.length) dire(es); un(); }); b.scrollIntoView({ block: 'end', behavior: 'smooth' }); }
    }; un();
  },
  parler(z, p, ok) {
    let i = 0; const un = () => {
      if (i >= p.u.parler.length) return ok(); const [es, fr] = p.u.parler[i++];
      z.innerHTML = titre(p, fr) + `<p class="gris">enregistre-toi en espagnol, sans tricher.</p><button class="son mic" aria-label="enregistrer">${MIC}</button><div id="so" class="gris petit" style="text-align:center;min-height:24px" role="status"></div>`;
      $('.mic').onclick = e => micro(e.currentTarget, $('#so'));
      const b = bouton(z, 'écouter le modèle', () => {
        if (rec?.state === 'recording') rec.stop(); b.remove(); dire(es); const n = ajout(z, `<button class="ligne" style="max-width:100%"><span class="es">${esc(es)}</span></button>`); n.onclick = () => dire(es);
        const r = document.createElement('div'); r.className = 'pile'; z.append(r); const note = v => () => { S.parle = S.parle || { ok: 0, dur: 0 }; S.parle[v]++; sauver(); un(); };
        bouton(r, 'je l’avais', note('ok')); bouton(r, 'c’était dur', note('dur')).classList.add('clair'); scrollTo({ top: 9999, behavior: 'smooth' });
      });
    }; un();
  },
};
async function fin() {
  noter(minutes); const f = bilan.fini, avant = de('surprise').length;
  app.innerHTML = `<div class="pile" style="padding-top:8vh"><div style="width:110px">${dessin(f || 'perezoso')}</div><h1>${f ? 'étape vécue : ' + E.find(e => e.id === f).nom : 'listo.'}</h1><p>${minutes} minutes, ${bilan.bon} bonne${bilan.bon > 1 ? 's' : ''} réponse${bilan.bon > 1 ? 's' : ''}. ${serie()} jour${serie() > 1 ? 's' : ''} de suite.</p>${bilan.it.length ? `<div class="bloc"><h3>l’italien est passé par là</h3>${bilan.it.map(m => `<p>${esc(m[2])} → <b>${esc(m[0])}</b></p>`).join('')}</div>` : ''}<div id="nv"></div><button class="btn" id="go">retour à ma vie</button></div>`;
  $('#go').onclick = accueil; await sauver(true);
  if (!apercu && !demo) try { const d = await rpc('vida_abrir', { p_code: code }); if (d) { poser(d); ecrire('vida.copie', { reglages: d.reglages, contenu: d.contenu, fermees: d.fermees }); if (de('surprise').length > avant && $('#nv')) $('#nv').innerHTML = '<p class="verdict ok"><b>une surprise s’est ouverte.</b>elle t’attend sur l’accueil.</p>'; } } catch {}
}
if ('serviceWorker' in navigator && location.protocol === 'https:' && !demo && !apercu) navigator.serviceWorker.register('sw.js').catch(() => {});
window.addEventListener('online', () => { if (S.t && !apercu && !demo && code) sauver(); });
if (prueba) {
  app.innerHTML = '<p class="gris">un moment…</p>';
  addEventListener('message', e => {
    if (e.origin !== location.origin || e.source !== parent || e.data?.vida !== 'prueba') return;
    const { tipo, unit } = e.data; muet = true; S = neuf(); arreter();
    if (!ECR[tipo]) { app.innerHTML = '<p class="gris">rien à montrer pour l’instant.</p>'; return; }
    const deb = () => { file = [{ type: tipo, u: unit }]; idx = 0; total = 0; montrer(); }; libre = deb; deb();
  });
  parent.postMessage({ vida: 'listo' }, location.origin);
} else charger().then(o => { if (o) accueil(); });
})();
