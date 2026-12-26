(() => {
const $ = s => document.querySelector(s), app = $('#app'), cfg = window.VIDA_CONFIG, E = window.ETAPES, U = window.UNITES;
const db = window.supabase.createClient(cfg.url, cfg.cle);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const toast = t => { $('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 3500); };
const jour = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const CH = 'id,kind,stage,pos,data,brouillon,apres,des,media_type,created_at';
let reg, items = [], prog = {}, onglet = 'progres';
const nomE = id => E.find(e => e.id === id)?.nom || '';
const lien = () => new URL('./', location.href).href.split('#')[0] + '#c=' + reg.code;

// anciennes missions en français → espagnol (une seule fois, à la connexion)
const MISIONES = [
  [/^commande tout un repas/, 'pide una comida completa en español. {ella} hace de mesera, y no tiene prisa.', 'pide=commande|una=un, une|comida=repas|completa=complet|en=en|español=espagnol|hace=joue le rôle (hacer de…)|de=de|mesera=serveuse|y=et|no=ne… pas|tiene=a (tener prisa : être pressé)|prisa=hâte'],
  [/^raconte ta journée en cinq/, 'cuenta tu día en cinco frases, sin una palabra en italiano. cada palabra italiana cuesta una lavada de platos.', 'cuenta=raconte|tu=ta|día=jour, journée|en=en|cinco=cinq|frases=phrases|sin=sans|una=un, une|palabra=mot|italiano=italien|cada=chaque|italiana=italien (accordé avec palabra)|cuesta=coûte|lavada=lavage|de=de|platos=assiettes, vaisselle'],
  [/^invente une disquette/, 'inventa un piropo en español y pruébalo de verdad.', 'inventa=invente|un=un, une|piropo=compliment dragueur, disquette|en=en|español=espagnol|y=et|pruébalo=essaie-le|de=de|verdad=vérité (de verdad : en vrai)'],
  [/^faites les courses/, 'hagan las compras en español, desde la lista hasta la caja.', 'hagan=faites|las=les|compras=courses|en=en|español=espagnol|desde=depuis|la=la|lista=liste|hasta=jusqu’à|caja=caisse'],
  [/^cuisinez un plat/, 'cocinen un plato en español: tú das las instrucciones.', 'cocinen=cuisinez|un=un|plato=plat|en=en|español=espagnol|tú=toi|das=donnes|las=les|instrucciones=instructions'],
  [/^appelle \{ella\} et tiens/, 'llama a {ella} y aguanta tres minutos, solo en español.', 'llama=appelle|a=à (devant une personne)|y=et|aguanta=tiens bon|tres=trois|minutos=minutes|solo=seulement|en=en|español=espagnol'],
  [/^raconte un secret à (.+?), à voix haute/, 'cuéntale un secreto a $1, en voz alta y en español. no va a decir nada, te lo prometo.', 'cuéntale=raconte-lui|un=un|secreto=secret|a=à|en=en, à|voz=voix|alta=haute|y=et|español=espagnol|no=ne… pas|va=va|decir=dire|nada=rien|te=te|lo=le|prometo=promets'],
];
const glose = t => t.split('|').map(x => x.split('='));
async function traduireMissions() {
  for (const i of items.filter(x => x.kind === 'mision' && !x.data.fr)) {
    const m = MISIONES.find(x => x[0].test(i.data.texte)); if (!m) continue; const r = i.data.texte.match(m[0]);
    const data = { texte: m[1].replace('$1', r[1] || ''), fr: i.data.texte, mots: glose(m[2]) }, w = await db.from('vida_contenu').update({ data }).eq('id', i.id); if (!w.error) i.data = data;
  }
}
async function demarrer() {
  const { data } = await db.auth.getSession(); if (!data.session) return login();
  const a = await db.rpc('is_admin'); if (a.error) return login('la base ne répond pas. vérifie ta connexion internet.'); if (!a.data) { await db.auth.signOut(); return login('ce compte n’est pas admin.'); }
  if (!await charger()) return;
  if (/^joyeux noël\. voici ta deuxième vie/.test(reg.data.bienvenida || '')) { const d = { ...reg.data, bienvenida: 'joyeux noël, mon amour. cette histoire, c’est la tienne, en espagnol. tu nais, tu grandis, tu me rencontres, et on part ensemble au panama. ¿listo?' }, r = await db.from('vida_reglages').update({ data: d }).eq('id', 1); if (!r.error) reg.data = d; }
  await traduireMissions();
  dessiner();
}
function login(m) {
  app.innerHTML = `<form class="pile" style="max-width:420px"><h1>les coulisses</h1><p class="gris">la même connexion que pour l’admin de ton autre site.</p>${m ? `<p class="verdict">${esc(m)}</p>` : ''}<label>e-mail<input type="email" name="e" autocomplete="username" required></label><label>mot de passe<input type="password" name="p" autocomplete="current-password" required></label><button class="btn">entrer</button></form>`;
  $('form').onsubmit = async ev => { ev.preventDefault(); const f = ev.target, r = await db.auth.signInWithPassword({ email: f.e.value.trim(), password: f.p.value }); r.error ? login('la connexion n’a pas marché : vérifie l’e-mail et le mot de passe.') : demarrer(); };
}
async function charger() {
  const [a, b, c] = await Promise.all([db.from('vida_reglages').select('*').eq('id', 1).maybeSingle(), db.from('vida_contenu').select(CH).order('pos').order('created_at'), db.from('vida_progres').select('*').eq('id', 1).maybeSingle()]);
  if (a.error || b.error || c.error || !a.data) { app.innerHTML = `<div class="pile"><h1>presque.</h1><p>les tables n’existent pas encore : lance le fichier vida-base.sql dans supabase, puis recharge cette page.</p><p class="gris petit">${esc((a.error || b.error || c.error || {}).message)}</p></div>`; return false; }
  reg = a.data; window.poserUnites(reg.data.unidades); items = b.data; prog = c.data || {}; return true;
}
const O = { progres: 'progression', escena: 'histoire', surprise: 'surprises', mot: 'mots', mision: 'missions', chansons: 'chansons', coller: 'écrire avec claude', reglages: 'réglages et lien' };
function dessiner() {
  app.innerHTML = `<div class="rang" style="justify-content:space-between"><h1>les coulisses</h1><div class="rang"><button class="btn clair" id="ap" style="width:auto">aperçu</button><button id="out" class="gris" style="min-height:44px">sortir</button></div></div><nav class="onglets">${Object.entries(O).map(([k, v]) => `<button data-o="${k}" class="${k === onglet ? 'on' : ''}">${v}</button>`).join('')}</nav><section id="z" class="pile"></section>`;
  app.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { onglet = b.dataset.o; dessiner(); });
  $('#out').onclick = async () => { await db.auth.signOut(); localStorage.removeItem('vida.apercu'); login(); };
  $('#ap').onclick = () => { localStorage.setItem('vida.apercu', JSON.stringify({ reglages: reg.data, contenu: items })); window.open('./#apercu', '_blank'); };
  onglet === 'progres' ? progres() : onglet === 'chansons' ? chansons() : onglet === 'coller' ? coller() : onglet === 'reglages' ? reglages() : liste(onglet);
}
function progres() {
  const s = prog.state || {}, J = s.jours || {}, C = s.cartes || {}, tot = Object.values(J).reduce((a, b) => a + b, 0), z = $('#z');
  if (!s.t) { z.innerHTML = '<div class="bloc"><h2>il n’a pas encore commencé.</h2><p class="gris">sa progression s’affichera ici dès sa première ouverture.</p></div>'; return; }
  const js = []; for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); js.push([d.getDate(), J[jour(d)] || 0]); } const max = Math.max(15, ...js.map(x => x[1]));
  const it = {}; items.filter(i => i.kind === 'mot').forEach(i => it[i.data.es + '|' + i.data.fr] = i.data.it); for (const k in U) U[k].forEach(u => u.mots.forEach(m => it[m[0] + '|' + m[1]] = m[2]));
  const top = (o, f) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 10).map(f).join('');
  const rates = Object.fromEntries(Object.entries(C).filter(([, c]) => c.ko).map(([k, c]) => [k, c.ko])), su = Object.values(C).filter(c => c.b >= 3).length;
  z.innerHTML = `<p class="gris">dernière activité : ${new Date(s.t).toLocaleString('fr-CH', { dateStyle: 'long', timeStyle: 'short' })}</p>
  <div class="chiffres"><div><b>${Object.keys(J).length}</b>jours pratiqués</div><div><b>${tot}</b>minutes</div><div><b>${su}</b>mots bien ancrés, sur ${Object.keys(C).length} vus</div><div><b>${Object.keys(s.missions || {}).length}</b>missions faites</div><div><b>${Object.keys(s.chansons || {}).length}</b>chansons racontées</div></div>
  <div class="bloc"><h3>minutes, 14 derniers jours</h3><div class="jours">${js.map(([d, m]) => `<div>${m || ''}<i style="height:${m / max * 70}%"></i>${d}</div>`).join('')}</div></div>
  <div class="bloc"><h3>étapes</h3>${E.filter(e => U[e.id] || items.some(i => i.kind === 'escena' && i.stage === e.id)).map(e => { if (!U[e.id]) return `<p>${e.nom} : ${(s.finies || []).includes(e.id) ? 'terminée' : 'en cours ou à venir'}</p>`; const n = U[e.id].length, f = U[e.id].filter((_, i) => s.fait?.[window.cleUnite(e.id, i) + 'p']).length; return `<p>${e.nom} : ${(s.finies || []).includes(e.id) ? 'terminée' : f + ' chapitre' + (f > 1 ? 's' : '') + ' sur ' + n}</p>`; }).join('')}</div>
  <div class="bloc"><h3>quand l’italien s’invite</h3>${top(s.conf || {}, ([k, n]) => `<p>${esc(it[k] || '?')} au lieu de <b>${esc(k.split('|')[0])}</b> <span class="etiq">${n} fois</span></p>`) || '<p class="gris">aucune confusion pour l’instant.</p>'}</div>
  <div class="bloc"><h3>les mots qu’il rate le plus</h3>${top(rates, ([k, n]) => `<p><b>${esc(k.split('|')[0])}</b>, ${esc(k.split('|')[1])} <span class="etiq">${n} fois</span></p>`) || '<p class="gris">aucun.</p>'}</div>`;
}
const AIDE = {
  escena: 'une scène ouvre chaque chapitre, dans l’ordre. utilise {el} et {ella} pour vos prénoms.',
  surprise: 'il ne voit rien d’une surprise fermée, sauf qu’elle existe. un brouillon est totalement invisible.',
  mot: 'tes mots à toi arrivent dans ses cartes, quelques-uns par séance.',
  mision: 'une nouvelle mission chaque semaine, dans cet ordre, puis ça recommence. il peut toucher chaque mot pour le comprendre.',
};
const NEUF = { escena: 'ajouter une scène', surprise: 'ajouter une surprise', mot: 'ajouter un mot', mision: 'ajouter une mission' };
function resume(i) {
  const d = i.data;
  if (i.kind === 'escena') return `<b>${esc(d.titre)}</b><br><span class="gris petit">${(d.lignes || []).length} lignes</span>`;
  if (i.kind === 'mot') return `<b>${esc(d.es)}</b>, ${esc(d.fr)}${d.it ? ` <span class="gris petit">(italien : ${esc(d.it)})</span>` : ''}`;
  if (i.kind === 'mision') return `${esc(d.texte)}<br><span class="gris petit">${d.fr ? esc(d.fr) : 'sans traduction'}</span>`;
  const q = [i.apres ? 'après « ' + nomE(i.apres) + ' »' : '', i.des ? 'dès le ' + i.des.split('-').reverse().join('.') : ''].filter(Boolean).join(', ') || 'visible tout de suite';
  return `<b>${esc(d.titre)}</b> ${i.brouillon ? '<span class="etiq">brouillon</span>' : ''}<br><span class="gris petit">${q}${i.media_type ? ', avec ' + (i.media_type === 'image' ? 'photo' : 'vocal') : ''}</span>`;
}
function liste(k) {
  const z = $('#z'), l = items.filter(i => i.kind === k), it = i => `<div class="item"><div>${resume(i)}</div>${k !== 'surprise' && k !== 'mot' ? `<button data-h="${i.id}" aria-label="monter">↑</button>` : ''}<button data-m="${i.id}">modifier</button><button class="suppr" data-s="${i.id}" aria-label="supprimer">×</button></div>`;
  z.innerHTML = `<p class="gris">${AIDE[k]}</p><button class="btn" id="n">${NEUF[k]}</button>` + (k === 'escena' ? E.map(e => `<h2>${e.nom}</h2>${l.filter(i => i.stage === e.id).map(it).join('') || '<p class="gris petit">pas encore de scène. l’étape s’ouvrira dès la première.</p>'}`).join('') : l.map(it).join('') || '<p class="gris">rien pour l’instant.</p>');
  $('#n').onclick = () => fiche(k); z.querySelectorAll('[data-m]').forEach(b => b.onclick = () => fiche(k, items.find(i => i.id === b.dataset.m)));
  z.querySelectorAll('[data-s]').forEach(b => b.onclick = async () => { if (!b.dataset.sur) { b.dataset.sur = 1; b.textContent = 'supprimer ?'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sur; b.textContent = '×'; } }, 3500); return; } await faire(db.from('vida_contenu').delete().eq('id', b.dataset.s), 'supprimé'); });
  z.querySelectorAll('[data-h]').forEach(b => b.onclick = async () => { const i = items.find(x => x.id === b.dataset.h), g = l.filter(x => x.stage === i.stage), n = g.indexOf(i); if (!n) return; g.splice(n, 1); g.splice(n - 1, 0, i); for (const [p, x] of g.entries()) if (x.pos !== p) { const r = await db.from('vida_contenu').update({ pos: p }).eq('id', x.id); if (r.error) return toast('pas enregistré : ' + r.error.message); } await faire(Promise.resolve({}), 'déplacé'); });
}
async function faire(p, t) { const r = await p; if (r.error) { toast('pas enregistré : ' + r.error.message); return false; } if (await charger()) dessiner(); toast(t); return true; }
const opts = (v, vide) => `<option value="">${vide}</option>` + E.map(e => `<option value="${e.id}" ${v === e.id ? 'selected' : ''}>${e.nom}</option>`).join('');
const lireF = f => new Promise((o, n) => { const r = new FileReader(); r.onload = () => o(r.result); r.onerror = () => n(new Error('fichier illisible')); r.readAsDataURL(f); });
async function media(f) {
  if (f.type.startsWith('audio/') || /\.(m4a|mp3|wav|aac)$/i.test(f.name || '')) { if (f.size > 5e6) throw new Error('ce vocal est trop long (5 mo maximum, environ 5 minutes).'); const u = await lireF(f); return ['audio', u.startsWith('data:audio/') ? u : u.replace(/^data:[^;,]*/, 'data:audio/mp4')]; }
  const url = URL.createObjectURL(f), i = new Image(); try { await new Promise((o, n) => { i.onload = o; i.onerror = () => n(new Error('cette photo n’est pas lisible, essaie en jpg.')); i.src = url; }); } finally { URL.revokeObjectURL(url); }
  const e = Math.min(1, 1400 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = i.naturalWidth * e; c.height = i.naturalHeight * e; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return ['image', c.toDataURL('image/jpeg', .82)];
}
function fiche(k, i) {
  const d = i?.data || {}, z = $('#z'); let M, rec, flux; scrollTo(0, 0);
  const champs = {
    escena: `<label>étape<select name="stage" required>${opts(i?.stage, 'choisis…')}</select></label><label>titre en espagnol<input name="titre" value="${esc(d.titre)}" required></label><label>le texte, une phrase par ligne :<span class="gris petit">qui | espagnol | français (laisse « qui » vide pour le narrateur)</span><textarea name="lignes" required placeholder="{ella} | hola, ¿qué más? | salut, ça va ?">${esc((d.lignes || []).map(l => l.join(' | ')).join('\n'))}</textarea></label>`,
    mot: `<label>en espagnol (avec l’article)<input name="es" value="${esc(d.es)}" required></label><label>en français<input name="fr" value="${esc(d.fr)}" required></label><label>en italien, pour repérer la confusion (facultatif)<input name="it" value="${esc(d.it)}"></label><label>à partir de quelle étape ?<select name="stage">${opts(i?.stage, 'tout de suite')}</select></label>`,
    mision: `<label>la mission en espagnol<textarea name="texte" required style="min-height:100px">${esc(d.texte)}</textarea></label><label>en français<textarea name="fr" required style="min-height:80px">${esc(d.fr)}</textarea></label><label>les mots qu’il peut toucher, un par ligne :<span class="gris petit">espagnol | français (sans ça, le mot ouvre un dictionnaire)</span><textarea name="mots">${esc((d.mots || []).map(m => m.join(' | ')).join('\n'))}</textarea></label>`,
    surprise: `<label>titre<input name="titre" value="${esc(d.titre)}" required></label><label>petit mot<textarea name="texte" style="min-height:110px">${esc(d.texte)}</textarea></label><div class="pile"><span>photo ou vocal (facultatif)</span><input type="file" name="f" accept="image/*,audio/*,.m4a"><button type="button" class="btn clair" id="mic">enregistrer un vocal</button><div id="med" class="gris petit">${i?.media_type ? 'il y a déjà ' + (i.media_type === 'image' ? 'une photo' : 'un vocal') + '. un nouveau fichier le remplace.' : ''}</div>${i?.media_type ? '<label class="coche"><input type="checkbox" name="sans"> retirer le fichier actuel</label>' : ''}</div><label>elle s’ouvre quand il a fini<select name="apres">${opts(i?.apres, 'rien : tout de suite')}</select></label><label>pas avant le (facultatif)<input type="date" name="des" value="${esc(i?.des)}"></label><label class="coche"><input type="checkbox" name="brouillon" ${i?.brouillon ? 'checked' : ''}> garder en brouillon (invisible pour lui)</label>`,
  };
  z.innerHTML = `<form class="pile bloc">${champs[k]}<button class="btn">enregistrer</button><button type="button" class="btn clair" id="an">annuler</button></form>`;
  const f = $('form'), stop = () => flux?.getTracks().forEach(t => t.stop()); $('#an').onclick = () => { stop(); dessiner(); };
  const montre = () => { const n = M[0] === 'image' ? new Image() : document.createElement('audio'); if (M[0] === 'image') { n.className = 'photo'; n.alt = ''; n.style.maxWidth = '260px'; } else n.controls = true; n.src = M[1]; $('#med').replaceChildren(n); };
  if (k === 'surprise') {
    f.f.onchange = async () => { if (!f.f.files[0]) return; try { M = await media(f.f.files[0]); montre(); } catch (e) { M = null; f.f.value = ''; $('#med').textContent = e.message; } };
    $('#mic').onclick = async () => {
      if (rec?.state === 'recording') return rec.stop();
      try { flux = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { $('#med').textContent = 'le micro n’est pas autorisé.'; return; }
      const b = [], mt = ['audio/mp4', 'audio/webm'].find(t => MediaRecorder.isTypeSupported(t)); rec = new MediaRecorder(flux, mt ? { mimeType: mt } : {}); rec.ondataavailable = e => b.push(e.data);
      rec.onstop = async () => { stop(); if (!f.isConnected) return; $('#mic').textContent = 'recommencer le vocal'; try { M = await media(new File(b, 'vocal', { type: (rec.mimeType || 'audio/mp4').split(';')[0] })); montre(); } catch (e) { $('#med').textContent = e.message; } }; rec.start(); $('#mic').textContent = 'arrêter l’enregistrement';
    };
  }
  f.onsubmit = async ev => {
    ev.preventDefault(); if (rec?.state === 'recording') return toast('arrête d’abord l’enregistrement'); const v = n => f[n].value.trim(), o = { kind: k };
    if (k === 'escena') { const L = v('lignes').split('\n').filter(x => x.trim()).map(x => x.split('|').map(y => y.trim())); const faux = L.findIndex(x => x.length !== 3 || !x[1]); if (faux >= 0) return toast(`ligne ${faux + 1} : il faut « qui | espagnol | français »`); o.stage = v('stage'); o.data = { titre: v('titre'), lignes: L }; }
    if (k === 'mot') { o.stage = v('stage') || null; o.data = { es: v('es').toLowerCase(), fr: v('fr').toLowerCase(), it: v('it').toLowerCase() }; }
    if (k === 'mision') o.data = { texte: v('texte'), fr: v('fr'), mots: v('mots').split('\n').map(x => x.split('|').map(y => y.trim().toLowerCase())).filter(x => x[0] && x[1]).map(x => x.slice(0, 2)) };
    if (k === 'surprise') { o.data = { titre: v('titre'), texte: v('texte') }; o.apres = v('apres') || null; o.des = v('des') || null; o.brouillon = f.brouillon.checked; if (M) { o.media_type = M[0]; o.media = M[1]; } else if (f.sans?.checked) o.media = o.media_type = null; }
    if (!i) o.pos = Math.max(-1, ...items.filter(x => x.kind === k && x.stage === (o.stage ?? null)).map(x => x.pos)) + 1;
    const b = f.querySelector('.btn'); b.disabled = true; b.textContent = 'un moment…';
    if (!await faire(i ? db.from('vida_contenu').update(o).eq('id', i.id) : db.from('vida_contenu').insert(o), 'enregistré') && b.isConnected) { b.disabled = false; b.textContent = 'enregistrer'; }
  };
}
/* ---------- écrire avec claude ---------- */
const brut = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
const etape = t => { const b = brut(t); return E.find(e => brut(e.nom) === b || e.id === b)?.id; };
function promptTexte() {
  const d = reg.data, sc = items.filter(i => i.kind === 'escena'), qui = [...new Set(sc.flatMap(i => (i.data.lignes || []).map(l => l[0])))].filter(q => q && !q.startsWith('{'));
  const ex = sc.find(i => i.stage === 'nino') || sc[0], ligne = l => `${l[0] || 'narrador'} | ${l[1]} | ${l[2]}`;
  return `tu écris avec moi l’histoire d’une petite application qui apprend l’espagnol à mon amoureux. il traverse sa propre vie, de bébé à petit vieux, et chaque scène vient de nos vrais souvenirs. moi, je te raconte des anecdotes en français, en vrac. toi, tu en fais des scènes.

les personnes
- {el}, c’est lui (${d.el}). {ella}, c’est moi (${d.ella}). écris toujours {el} et {ella} avec les accolades, l’application met les prénoms.
- déjà dans l’histoire : ${qui.join(', ') || 'personne d’autre'}.

son niveau
- il est francophone, il comprend bien l’espagnol mais le parle peu, et il le mélange avec l’italien.

l’espagnol
- espagnol du venezuela, naturel et parlé : ustedes et jamais vosotros, carro, jugo, plata, cuarto, celular, chévere, chamo, pana, un ratico, morochos pour des jumeaux. jamais de mots d’espagne (coche, zumo, móvil, vale, coger, guay). pas de grossièretés.
- phrases courtes, 12 mots au maximum, grammaire irréprochable, accents et ¿ ? ¡ ! compris.
- la traduction est en français naturel, pas mot à mot.

le ton
- drôle et complice, avec un vrai moment tendre de temps en temps. pas de morale, pas de clichés.
- une scène fait 5 à 9 lignes et se termine par une chute.
- quand c’est possible, glisse un piège entre l’italien et l’espagnol (salir et salire, burro, largo, guardar…), mais seulement s’il est exact.
- n’invente pas de faits importants sur nos vies. s’il te manque un détail qui change l’histoire, pose-moi une seule question avant d’écrire.

les étapes (utilise exactement ces noms) : ${E.map(e => e.nom).join(', ')}.
scènes qui existent déjà : ${sc.map(i => `${i.data.titre} (${nomE(i.stage)})`).join(', ')}. si je te demande d’en modifier une, garde exactement son titre : elle sera remplacée.

ta réponse
- quand tu écris, réponds uniquement avec un bloc de code dans ce format, sans rien avant ni après. tout en minuscules.
- une ligne par phrase : qui | espagnol | français. le narrateur s’appelle narrador. n’utilise jamais le signe | à l’intérieur d’une phrase.
- après chaque scène, ajoute 3 à 6 mots utiles tirés de la scène, avec l’article pour les noms : espagnol | français | italien.
- une mission est un petit défi à faire à deux dans la vraie vie, écrit en espagnol et adressé à lui (tú, ou ustedes pour nous deux). ajoute sa traduction après « fr: », puis tous les mots de la mission, un par ligne, sous la forme exacte où ils apparaissent : espagnol | français. ajoutes-en une seulement si je le demande.

exemple du format :
\`\`\`
### escena | ${ex ? nomE(ex.stage) : 'enfant'}
titulo: ${ex ? ex.data.titre : 'el secreto'}
${ex ? ex.data.lignes.slice(0, 5).map(ligne).join('\n') : 'narrador | es de noche. | il fait nuit.'}

### palabras | ${ex ? nomE(ex.stage) : 'enfant'}
el perro | le chien | cane
la puerta | la porte | porta

### mision
escribe una carta corta para {ella}.
fr: écris une courte lettre à {ella}.
escribe | écris
una | une
carta | lettre
corta | courte
para | pour
\`\`\`

pour commencer, dis-moi juste « cuéntame » et attends mon anecdote.`;
}
function analyser(txt) {
  const out = [], err = []; let b = null; const fin = () => { if (!b) return; if (b.k === 'escena' && (!b.titre || !b.lignes.length)) err.push(`ligne ${b.n} : cette scène n’a pas de titre ou pas de phrases`); else if (b.k === 'mision' && (!b.texte || !b.fr)) err.push(`ligne ${b.n} : cette mission n’a pas de texte espagnol ou pas de ligne « fr: »`); else out.push(b); b = null; };
  txt.split('\n').forEach((l0, i) => {
    const l = l0.replace(/\*\*/g, '').trim(), n = i + 1; if (!l || l.startsWith('```') || /^[-|: ]+$/.test(l)) return;
    const h = l.match(/^#+\s*(escena|palabras|misi[oó]n)\s*(?:\|\s*(.*))?$/i);
    if (h) { fin(); const k = brut(h[1]), st = h[2] ? etape(h[2]) : null; if (k !== 'mision' && !st) { err.push(`ligne ${n} : je ne connais pas l’étape « ${h[2] || ''} »`); b = null; return; } b = { k, st, n, lignes: [], mots: [], texte: '' }; return; }
    if (!b) return; const p = l.split('|').map(x => x.trim()); if (p.length > 3 && p.at(-1) === '') p.pop(); if (p.length > 3 && p[0] === '') p.shift();
    if (b.k === 'mision') { const f = l.match(/^fr\s*:\s*(.+)$/i); if (f) { b.fr = f[1].toLowerCase(); return; } if (p.length > 1) { if (p[0] && p[1]) b.mots.push([p[0].toLowerCase(), p[1].toLowerCase()]); return; } b.texte = (b.texte + ' ' + l).trim(); return; }
    if (b.k === 'escena') { const t = l.match(/^t[ií]tulo\s*:\s*(.+)$/i); if (t) { b.titre = t[1].toLowerCase(); return; } if (p.length !== 3 || !p[1] || !p[2]) { err.push(`ligne ${n} : il faut « qui | espagnol | français »`); return; } b.lignes.push([/^narr?ad/i.test(p[0]) ? '' : p[0].toLowerCase(), p[1].toLowerCase(), p[2].toLowerCase()]); return; }
    if (p.length < 2 || !p[0] || !p[1]) { err.push(`ligne ${n} : il faut « espagnol | français | italien »`); return; } b.mots.push({ es: p[0].toLowerCase(), fr: p[1].toLowerCase(), it: (p[2] || '').toLowerCase() });
  }); fin();
  const neuf = [], maj = [], dit = []; let deja = 0; const pos = {}, suiv = (k, st) => { const c = k + st; pos[c] = c in pos ? pos[c] + 1 : Math.max(-1, ...items.filter(x => x.kind === k && x.stage === st).map(x => x.pos)) + 1; return pos[c]; };
  const connus = new Set([...items.filter(x => x.kind === 'mot').map(x => x.data.es), ...Object.values(U).flat().flatMap(u => u.mots.map(m => m[0]))]);
  out.forEach(o => {
    if (o.k === 'escena') { const data = { titre: o.titre, lignes: o.lignes }, v = items.find(x => x.kind === 'escena' && x.stage === o.st && x.data.titre.toLowerCase() === o.titre); v ? maj.push({ id: v.id, data }) : neuf.push({ kind: 'escena', stage: o.st, pos: suiv('escena', o.st), data }); dit.push(`<div class="bloc"><h3>${esc(o.titre)}</h3><p class="gris petit">${nomE(o.st)}, ${v ? 'remplace la scène du même nom' : 'nouvelle scène'}</p>${o.lignes.map(l => `<p>${l[0] ? `<b>${esc(l[0])}</b> : ` : ''}${esc(l[1])}<br><span class="gris petit">${esc(l[2])}</span></p>`).join('')}</div>`); }
    if (o.k === 'palabras') { const m = o.mots.filter(x => !connus.has(x.es) && connus.add(x.es)); deja += o.mots.length - m.length; m.forEach(x => neuf.push({ kind: 'mot', stage: o.st, pos: suiv('mot', o.st), data: x })); if (m.length) dit.push(`<div class="bloc"><h3>mots, ${nomE(o.st)}</h3>${m.map(x => `<p><b>${esc(x.es)}</b> : ${esc(x.fr)}${x.it ? ` <span class="gris petit">(${esc(x.it)})</span>` : ''}</p>`).join('')}</div>`); }
    if (o.k === 'mision' && !items.some(x => x.kind === 'mision' && x.data.texte === o.texte.toLowerCase())) { neuf.push({ kind: 'mision', stage: null, pos: suiv('mision', null), data: { texte: o.texte.toLowerCase(), fr: o.fr, mots: o.mots } }); dit.push(`<div class="bloc"><h3>mission</h3><p>${esc(o.texte)}<br><span class="gris petit">${esc(o.fr)}</span></p><p class="petit">${o.mots.map(m => esc(m.join(' : '))).join(', ')}</p></div>`); }
  });
  return { neuf, maj, dit, err, deja };
}
function coller() {
  const z = $('#z');
  z.innerHTML = `<div class="bloc pile"><h2>1. le prompt</h2><p>colle-le dans une nouvelle conversation claude, puis raconte ton anecdote. il connaît déjà vos prénoms et les scènes existantes.</p><button class="btn" id="cp">copier le prompt</button><details><summary>le lire</summary><p class="large petit" id="pt" style="text-transform:none">${esc(promptTexte())}</p></details></div>
  <div class="bloc pile"><h2>2. sa réponse</h2><form class="pile"><label>colle ici toute la réponse<textarea name="t" required style="text-transform:none"></textarea></label><button class="btn">vérifier</button></form></div><div id="vu" class="pile"></div>`;
  $('#cp').onclick = async () => { try { await navigator.clipboard.writeText(promptTexte()); toast('prompt copié'); } catch { z.querySelector('details').open = true; toast('copie-le à la main dans « le lire »'); } };
  $('form').onsubmit = e => {
    e.preventDefault(); const r = analyser(e.target.t.value), n = r.neuf.length + r.maj.length, v = $('#vu');
    v.innerHTML = (r.err.length ? `<div class="verdict"><b>à corriger avant d’ajouter</b>${r.err.map(esc).join('<br>')}</div>` : '') + (!n && !r.err.length ? '<p class="verdict">je n’ai rien trouvé de nouveau. copie bien toute la réponse, avec les lignes qui commencent par ###.</p>' : '') + r.dit.join('') + (r.deja ? `<p class="gris petit">${r.deja} mot${r.deja > 1 ? 's' : ''} déjà dans l’app, ignoré${r.deja > 1 ? 's' : ''}.</p>` : '') + (n && !r.err.length ? '<button class="btn" id="ok">3. ajouter à l’app</button>' : '');
    v.scrollIntoView({ behavior: 'smooth' });
    if ($('#ok')) $('#ok').onclick = async ev => {
      ev.target.disabled = true; if (r.neuf.length) { const a = await db.from('vida_contenu').insert(r.neuf); if (a.error) { ev.target.disabled = false; return toast('pas enregistré : ' + a.error.message); } r.neuf = []; }
      while (r.maj.length) { const m = r.maj[0], a = await db.from('vida_contenu').update({ data: m.data }).eq('id', m.id); if (a.error) { ev.target.disabled = false; return toast('pas tout enregistré, réessaie : ' + a.error.message); } r.maj.shift(); }
      await charger(); onglet = 'escena'; dessiner(); toast('ajouté à l’histoire');
    };
  };
}
// les chansons et tes réponses vivent dans les réglages : on relit toujours la dernière version avant d'écrire.
async function majReg(f, t) { const r = await db.from('vida_reglages').select('*').eq('id', 1).maybeSingle(); if (r.error || !r.data) { toast('pas enregistré : ' + (r.error?.message || 'base injoignable')); return false; } const d = { ...r.data.data }; f(d); return faire(db.from('vida_reglages').update({ data: d }).eq('id', 1), t); }
function chansons() {
  const z = $('#z'), d = reg.data, L = d.canciones || window.CANCIONES, C = Object.entries(prog.state?.chansons || {}).sort((a, b) => b[1].d.localeCompare(a[1].d)), rep = d.reponses || {};
  z.innerHTML = `<h2>ce qu’il a compris</h2>${C.map(([id, c]) => `<form class="bloc pile" data-r="${esc(id)}"><div><h3>${esc(c.t)}</h3><p class="gris petit">${esc(c.a)}, le ${c.d.split('-').reverse().join('.')}</p></div><p class="large">${esc(c.sujet)}</p><p class="large">${esc(c.compris)}</p><p>${c.mots.map(m => `<b>${esc(m[0])}</b> : ${esc(m[1])}`).join('<br>')}</p><label>ta réponse<textarea name="r" maxlength="1000" style="min-height:80px">${esc(rep[id])}</textarea></label><button class="btn">répondre</button></form>`).join('') || '<p class="gris">rien pour l’instant. ses réponses arriveront ici, et tu pourras lui répondre.</p>'}
  <h2>le rythme</h2><label class="rang">chansons par semaine <select id="ry" class="champ" style="width:auto">${[1, 2, 3, 4, 5, 7].map(n => `<option ${n === (d.chansons_semaine || 2) ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
  <h2>${L.length} chansons</h2><form class="bloc pile" id="aj"><label>lien spotify de la chanson<input name="l" required placeholder="https://open.spotify.com/track/…" autocapitalize="off"></label><label>titre<input name="t" required></label><label>artiste<input name="a" required></label><button class="btn">ajouter</button></form>${L.map(c => `<div class="item"><div><b>${esc(c.t)}</b><br><span class="gris petit">${esc(c.a)}</span></div><button class="suppr" data-x="${esc(c.id)}" aria-label="retirer ${esc(c.t)}">×</button></div>`).join('')}`;
  const base = x => x.canciones || window.CANCIONES;
  z.querySelectorAll('[data-r]').forEach(f => f.onsubmit = e => { e.preventDefault(); const t = f.r.value.trim(); majReg(x => { x.reponses = { ...x.reponses }; if (t) x.reponses[f.dataset.r] = t; else delete x.reponses[f.dataset.r]; }, 'réponse envoyée'); });
  $('#ry').onchange = e => majReg(x => { x.chansons_semaine = +e.target.value; }, 'enregistré');
  $('#aj').onsubmit = e => { e.preventDefault(); const f = e.target, id = (f.l.value.match(/track[/:]([A-Za-z0-9]{22})/) || [])[1]; if (!id) return toast('il faut le lien d’une chanson (avec « track » dedans)'); if (L.some(c => c.id === id)) return toast('elle y est déjà'); majReg(x => { x.canciones = [{ id, t: f.t.value.trim(), a: f.a.value.trim() }, ...base(x)]; }, 'ajoutée'); };
  z.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { if (!b.dataset.sur) { b.dataset.sur = 1; b.textContent = 'retirer ?'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sur; b.textContent = '×'; } }, 3500); return; } majReg(x => { x.canciones = base(x).filter(c => c.id !== b.dataset.x); }, 'retirée'); });
}
// carte à scanner : le code secret reste dans la page, rien n'est envoyé ailleurs.
async function carteQr(d) {
  const q = window.qrcode(0, 'H'); q.addData(lien()); q.make(); const n = q.getModuleCount(), W = 1080, H = 1320, t = Math.floor(800 / n), L = t * n, x0 = (W - L) / 2, y0 = 300;
  await document.fonts.load('700 80px gabarito'); const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  g.fillStyle = '#FFF8EC'; g.fillRect(0, 0, W, H); g.fillStyle = '#24324F'; g.textAlign = 'center'; g.font = '700 84px gabarito, sans-serif'; g.fillText('para ti, ' + (d.apodo || 'cariño').toLowerCase(), W / 2, 150, W - 120);
  g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x0 - t * 4, y0 - t * 4, L + t * 8, L + t * 8, 48); g.fill(); g.fillStyle = '#24324F';
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect(x0 + k * t, y0 + r * t, t, t);
  const s = L * .2, i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 32 32">${window.DIBUJOS.perezoso}</svg>`); await i.decode();
  g.fillStyle = '#fff'; g.beginPath(); g.roundRect((W - s) / 2, y0 + (L - s) / 2, s, s, 24); g.fill(); g.drawImage(i, (W - s * .84) / 2, y0 + (L - s * .84) / 2, s * .84, s * .84);
  g.fillStyle = '#626C82'; g.font = '400 46px gabarito, sans-serif'; g.fillText('escanéame', W / 2, H - 80); return c.toDataURL('image/png');
}
function reglages() {
  const d = reg.data, z = $('#z');
  z.innerHTML = `<div class="bloc pile"><h2>son lien personnel</h2><p>envoie-le-lui le jour j. toute personne qui a ce lien peut ouvrir l’app, donc garde-le pour vous deux.</p><p class="code petit" style="overflow-wrap:anywhere">${esc(lien())}</p><button class="btn" id="cp">copier le lien</button><h3>son qr code</h3><img id="qr" class="photo" style="max-width:320px" alt="qr code qui ouvre l’app de ${esc(d.el)}"><a class="btn clair" id="dl" download="vida-qr.png">télécharger l’image</a><p class="gris petit">sur téléphone, garde le doigt appuyé sur l’image pour l’enregistrer. si tu changes son lien, ce qr code change aussi : reprends le nouveau.</p><button class="btn clair" id="nv">créer un nouveau lien (l’ancien ne marchera plus)</button></div>
  <form class="pile bloc"><h2>réglages</h2><label>son prénom<input name="el" value="${esc(d.el)}"></label><label>le petit nom que tu lui donnes<input name="apodo" value="${esc(d.apodo || 'cariño')}"></label><label>ton prénom<input name="ella" value="${esc(d.ella)}"></label><label>date du départ au panama (pour le compte à rebours)<input type="date" name="panama" value="${esc(d.panama)}"></label><label>message de la toute première ouverture<textarea name="bienvenida" style="min-height:130px">${esc(d.bienvenida)}</textarea></label><button class="btn">enregistrer</button></form>
  <div class="bloc pile"><h2>remettre à zéro</h2><p>efface sa progression. utile si tu as testé son lien avant de le lui offrir.</p><button class="btn clair" id="z0">effacer la progression</button></div>`;
  $('#cp').onclick = async () => { try { await navigator.clipboard.writeText(lien()); toast('lien copié'); } catch { toast('sélectionne le lien et copie-le à la main'); } };
  carteQr(d).then(u => { if ($('#qr')) { $('#qr').src = u; $('#dl').href = u; } }).catch(() => toast('le qr code n’a pas pu être créé, copie le lien'));
  const deux = (b, f) => { const t = b.textContent; b.onclick = () => { if (!b.dataset.s) { b.dataset.s = 1; b.textContent = 'sûre ? touche encore'; setTimeout(() => { if (b.isConnected) { delete b.dataset.s; b.textContent = t; } }, 4000); } else f(); }; };
  const nouveau = () => [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join('');
  deux($('#nv'), () => faire(db.from('vida_reglages').update({ code: nouveau() }).eq('id', 1), 'nouveau lien créé'));
  deux($('#z0'), async () => { const r = await db.from('vida_reglages').update({ code: nouveau() }).eq('id', 1); if (r.error) return toast(r.error.message); faire(db.from('vida_progres').update({ state: {} }).eq('id', 1), 'effacé. son lien a changé : copie le nouveau'); });
  $('form').onsubmit = e => { e.preventDefault(); const f = e.target; const v = { el: f.el.value.trim(), ella: f.ella.value.trim(), apodo: f.apodo.value.trim(), panama: f.panama.value, bienvenida: f.bienvenida.value.trim() }; majReg(x => Object.assign(x, v), 'enregistré'); };
}
demarrer();
})();
