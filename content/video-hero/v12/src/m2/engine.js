// Film v12 : moteur. Mêmes courbes et mêmes mots « qui montent » que le film v11.
// Chaque scène déclare ses éléments (DOM), ses bruitages (sfx) et une fonction de mise à jour (SC.push).
const C = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const P = (t, a, d) => C((t - a) / d);
const L = (a, b, x) => a + (b - a) * x;
const eOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
const eIn = (x) => (x <= 0 ? 0 : Math.pow(2, 10 * x - 10));
const eIO = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2);
const cIO = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const qOut = (x) => 1 - Math.pow(1 - x, 4);
const sIO = (x) => x * x * (3 - 2 * x);
const backIn = (x, s = 1.6) => (s + 1) * x * x * x - s * x * x;
const spring = (x, k = 12, z = 0.5) => (x <= 0 ? 0 : 1 - Math.exp(-z * k * x) * Math.cos(k * Math.sqrt(1 - z * z) * x));
const bump = (t, a, d) => (t > a && t < a + d ? Math.sin(Math.PI * (t - a) / d) : 0);
const $ = (id) => document.getElementById(id);
const S = (el, k, v) => { el.style[k] = v; };
const show = (el, on) => S(el, 'display', on ? '' : 'none');
const nb = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const f2 = (v) => v.toFixed(2);
const hash = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const TQ = (t) => Math.floor(t * 30 + 1e-4) / 30;   // les compteurs changent une fois par image (sinon le flou de mouvement mélange les chiffres)
const DOM = (id, html) => { $(id).insertAdjacentHTML('beforeend', html); };
const ico = (name, st) => `<svg class="i"${st ? ` style="${st}"` : ''}><use href="#${name}"/></svg>`;

// ---------------- repères : début de chaque phrase de la voix ----------------
// Sans la voix, les durées sont estimées (mots par seconde du film v11). Avec la voix : window.__CUES = { s1: …, s2: … }.
const K = 0.82;
const F = K / 0.95, F2 = K / 0.88;   // les décalages à l'intérieur d'une phrase suivent le rythme
const DUR = [2.9, 1.5, 2.2, 1.6, 5.2, 2.4, 1.6, 3.6, 3.6, 2.8, 3.5, 1.1, 4.8, 1.5, 1.5, 2.3, 3.2, 3.0, 3.3, 2.0, 2.3, 1.3, 1.5, 2.4, 3.2, 2.2, 2.6];
const PAUSE = { 3: 0.3, 10: 0.35, 15: 0.35, 18: 0.35, 21: 0.35 };
const Q = {};
{ let t = 0.25; DUR.forEach((d, i) => { Q['s' + (i + 1)] = +t.toFixed(3); t += d * K + (PAUSE[i + 1] || 0); }); Q.end = +(t + 1.9).toFixed(3); }
Object.assign(Q, window.__CUES || {});
// ---------------- la voix : chaque phrase et chaque mot avec son heure ----------------
// window.__VOIX = { s: {1: début}, e: {1: fin}, mots: {1: [[mot, début, fin], …]}, fin } (voix/cues-v12.json). Sans elle : durées estimées ci-dessus.
const VOIX = window.__VOIX || null;
if (VOIX) { for (let i = 1; i <= 27; i++) Q['s' + i] = VOIX.s[i]; Q.end = +(VOIX.fin + 2.3).toFixed(3); }
// ANCRES[phrase] = [[x, cible, rang]] : le décalage x (celui écrit dans les scènes, pensé pour le rythme estimé) tombe
// sur le mot « cible » de la phrase (rang = 2e, 3e fois que ce mot est dit), ou à `cible` secondes du début de la phrase.
const ANCRES = {
  1: [[0.8, 'c'], [1.05, 'tu', 1], [1.2, 'as'], [1.4, 'une'], [1.6, 'idée'], [1.85, 'd']],
  2: [[0.2, 'pour'], [0.45, 'toi'], [0.8, 'la'], [0.9, 'suite']],
  3: [[0.3, 'trouver'], [0.7, 'un'], [0.95, 'bon'], [1.2, 'développeur']],
  4: [[0.3, 'te'], [0.55, 'dit'], [0.75, 'pas']],
  5: [[0.9, 'deux'], [1.15, 'un'], [2.6, 'génère'], [3.2, 'moins']],
  6: [[0.3, 'quasiment'], [0.5, 'toutes'], [0.62, 'sont'], [0.75, 'bien'], [1.25, 'développées']],
  7: [[0.75, 0.5]],
  8: [[0.8, 'c'], [1.2, 'code'], [2.2, 'et'], [2.6, 'même'], [3.1, 'idée']],
  9: [[0.05, 0.22], [1.05, 'ouvrent'], [1.3, 'une'], [2.0, 'fois', 0, 0.28], [2.2, 'et']],
  10: [[0.95, 'ne', 1], [1.45, 'paiera', 0, 0.06], [1.75, 'jamais', 0, 0.04]],
  11: [[0.55, 'tu'], [1.0, 'application'], [2.1, 'code'], [2.75, 'code', 0, 0.42]],
  13: [[0.02, 0.45], [0.15, 0.6], [0.8, 'chaque'], [1.1, 'jour'], [1.2, 'jour', 0, 0.07], [1.85, 'et'], [2.0, 'qui', 1], [2.4, 'chaque', 1], [2.6, 'mois'], [2.75, 'mois', 0, 0.1], [3.0, 'pendant']],
  15: [[0.7, 'noé']],
  16: [[0.1, 0.06], [0.35, 0.3], [0.6, 0.36]],
  17: [[0.55, 'million', 0, -0.14], [1.25, 'de']],
  18: [[0.35, 'plus'], [1.05, 'euros']],
  19: [[0.1, 0.04], [0.55, 'vient'], [1.05, 'métier', 0, 0.22], [1.3, 'métier', 0, 0.39]],
  20: [[0.4, 0.08], [0.5, 0.12]],
  21: [[0.95, 'l']],
  23: [[0.7, '30']],
  24: [[0.55, 'idée', 0, 0.12], [0.85, 'avec']],
  25: [[0.75, 'ses'], [1.6, 'une']],
  26: [[0.5, 'qu'], [0.72, 'un'], [0.95, 'un', 0, 0.07], [1.1, 'projet', 0, 0.07]],
  27: [[0.3, 'ton'], [0.45, 'appel'], [0.85, 'gratuit'], [1.45, 'juste']],
};
const AVANCE = 0.05;   // l'image arrive un souffle avant le mot
function heureMot(n, m, k = 0) {
  const tous = VOIX.mots[n]; let l = tous.filter((a) => a[0] === m); if (!l.length) l = tous.filter((a) => a[0].startsWith(m));
  if (!l[k]) throw new Error(`mot « ${m} » (${k}) introuvable dans la phrase ${n}`);
  return l[k][1];
}
const _pts = {};
// vx(n, x) : l'heure réelle du décalage x dans la phrase n. Sans la voix : n + x au rythme estimé.
function vx(n, x, ech = 0.95) {
  const s0 = Q['s' + n];
  if (!VOIX) return s0 + (K / ech) * x;
  const key = n + '/' + ech; let p = _pts[key];
  if (!p) {
    const xE = DUR[n - 1] * ech, tE = n < 27 ? Q['s' + (n + 1)] - (PAUSE[n] ? 0.3 : 0) : VOIX.e[27] + 0.3;
    p = [[0, s0]];
    (ANCRES[n] || []).forEach(([ax, c, k, dec]) => p.push([ax, typeof c === 'number' ? s0 + c : heureMot(n, c, k || 0) - AVANCE + (dec || 0)]));
    p.sort((a, b) => a[0] - b[0]);
    if (p[p.length - 1][0] < xE - 0.05) p.push([xE, Math.max(tE, p[p.length - 1][1] + 0.05)]);
    for (let i = 1; i < p.length; i++) if (p[i][1] <= p[i - 1][1]) console.warn('ancres non croissantes, phrase ' + n + ' : ' + JSON.stringify(p));
    _pts[key] = p;
  }
  let i = 1; while (i < p.length - 1 && x > p[i][0]) i++;
  const [x0, t0] = p[i - 1], [x1, t1] = p[i];
  return t0 + (x - x0) * (t1 - t0) / (x1 - x0);
}
const vx2 = (n, x) => vx(n, x, 0.88);
// les quatre changements de monde
Q.tA = Q.s5 - 0.5;    // blanc -> violet : l'idée grandit et remplit l'écran
Q.tB = Q.s11 - 0.5;   // violet -> bleu nuit : l'écran s'éteint
Q.tC = Q.s16 - 0.5;   // bleu nuit -> blanc : la lumière s'ouvre depuis la photo
Q.tD = Q.s22 - 0.5;   // blanc -> violet : l'application grandit et remplit l'écran

// ---------------- bruitages (lus par le script de son) ----------------
const SFX = [];
const sfx = (k, t, o = {}) => { SFX.push(Object.assign({ k, t: +(+t).toFixed(3) }, o)); };
const SC = [];   // fonctions de mise à jour des scènes

// ---------------- des textes un cran plus petits (retour de Noé, 02/12 15 h 22 : « plus premium ») ----------------
// Tout texte de 56 px et plus est réduit autour de son centre ; data-k sur un élément pour une autre réduction.
const ALLEGE = 0.88;
function allege() {
  document.querySelectorAll('#stage [style*="font-size"]').forEach((el) => {
    const fs = parseFloat(el.style.fontSize); if (!(fs >= 56)) return;
    const k = el.dataset.k ? +el.dataset.k : ALLEGE;
    el.style.fontSize = (fs * k).toFixed(1) + 'px';
    if (el.classList.contains('t') && /px$/.test(el.style.top)) el.style.top = (parseFloat(el.style.top) + fs * (1 - k) * 0.5).toFixed(1) + 'px';
  });
}

// ---------------- mots dans leurs masques ----------------
const W = {}, HL = {};
function splitWords() {
  document.querySelectorAll('[data-w]').forEach((el) => {
    const words = [];
    const walk = (node, cls, idv) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/( )/).forEach((p) => {
            if (!p) return;
            if (p === ' ') { const s = document.createElement('span'); s.className = 'sp'; frag.appendChild(s); return; }
            const m = document.createElement('span'); m.className = 'wm';
            const w = document.createElement('span'); w.className = 'wi' + (cls ? ' ' + cls : ''); w.textContent = p;
            if (idv) w.id = idv;
            m.appendChild(w); frag.appendChild(m); words.push(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) {
          const c = n.className; const idv2 = n.id; const st = n.getAttribute('style'); const kids = Array.from(n.childNodes);
          const frag = document.createDocumentFragment(); kids.forEach((k) => frag.appendChild(k));
          const holder = document.createElement('span'); holder.appendChild(frag);
          const before = words.length;
          walk(holder, c, idv2);
          if (st) words.slice(before).forEach((w) => w.setAttribute('style', st));
          n.replaceWith(...Array.from(holder.childNodes));
        }
      });
    };
    walk(el, '', '');
    words.forEach((w) => { w.style.transform = 'translate3d(0,0,0)'; });
    W[el.id] = words;
  });
}
function fixGradients() {
  Object.values(W).forEach((ws) => {
    const groups = {};
    ws.forEach((w) => { if (w.classList.contains('grad') || w.classList.contains('gradl')) { const k = w.className; (groups[k] = groups[k] || []).push(w); } });
    Object.values(groups).forEach((g) => {
      const r0 = g[0].getBoundingClientRect().left, r1 = g[g.length - 1].getBoundingClientRect().right;
      g.forEach((w) => { const off = w.getBoundingClientRect().left - r0; w.style.backgroundSize = (r1 - r0) + 'px 100%'; w.style.backgroundPosition = -off + 'px 0'; });
    });
  });
}
function buildHighlight(id) {               // le trait de surligneur sous les mots de classe « hl »
  const el = $(id), ws = W[id].filter((w) => w.classList.contains('hl'));
  if (!ws.length) return;
  const fs = parseFloat(getComputedStyle(el).fontSize);
  const ms = ws.map((w) => w.parentElement);
  const l = Math.min(...ms.map((m) => m.offsetLeft)) + 0.05 * fs, r = Math.max(...ms.map((m) => m.offsetLeft + m.offsetWidth)) - 0.05 * fs;
  const top = ms[0].offsetTop + 0.16 * fs;
  const u = document.createElement('div'); u.className = 'ul';
  u.style.left = (l - 0.08 * fs) + 'px'; u.style.top = (top + 0.86 * fs) + 'px'; u.style.width = (r - l + 0.16 * fs) + 'px'; u.style.height = (0.40 * fs) + 'px';
  el.insertBefore(u, el.firstChild);
  HL[id] = { u };
}
function highlight(id, t, a, out) {
  const H = HL[id]; if (!H) return;
  const p = eOut(P(t, a, 0.45)), r = out == null ? 0 : Math.min(p, eIn(P(t, out, 0.16)));
  S(H.u, 'clip-path', `inset(-10% ${((1 - p) * 100).toFixed(3)}% -10% ${(r * 100).toFixed(3)}%)`);
}
function words(id, t, tin, tout, o = {}) {
  const el = $(id), ws = W[id];
  const st = o.st ?? 0.07, k = o.k ?? 14, z = o.z ?? 0.6, sto = o.sto ?? 0.02, dout = o.dout ?? 0.18, rot = o.rot ?? 4;
  const last = o.at ? o.at[o.at.length - 1] : tin;
  const on = t >= tin - 0.02 && (tout == null || t <= tout + sto * ws.length + dout + 0.02);
  show(el, on); if (!on) return;
  ws.forEach((w, i) => {
    const s = spring(t - (o.at ? o.at[Math.min(i, o.at.length - 1)] : tin + i * st), k, z);
    const q = tout == null ? 0 : eIn(P(t, tout + i * sto, dout));
    w.style.transform = `translate3d(0, ${f2((1 - s) * 135 - q * 135)}%, 0) rotate(${f2((1 - s) * rot)}deg)`;
  });
}
// une ligne de texte : entrée mot à mot, surligneur, sortie. Déclare aussi ses bruitages.
const LN = []; window.__LN = LN;
function line(id, tin, tout, o = {}) {
  LN.push({ id, tin, tout, o });
  const pan = o.pan ?? 0;
  (o.at ? [...new Set(o.at.map((x) => +x.toFixed(1)))] : [tin]).forEach((x) => sfx('wrd', x, { pan }));
  if (tout != null && !o.quiet) sfx('wout', tout, { pan });
  if (o.hl != null) sfx('marker', o.hl, { pan });
}
function runLines(t) {
  LN.forEach(({ id, tin, tout, o }) => { words(id, t, tin, tout, o); if (HL[id]) highlight(id, t, o.hl ?? tin + 0.35, tout); });
}
// un bloc qui « claque » : zoom arrière + net, puis léger recul en sortie
function slam(el, t, tin, tout, o = {}) {
  const d = o.d ?? 0.3;
  const on = t >= tin - 0.02 && (tout == null || t <= tout + 0.3);
  show(el, on); if (!on) return 0;
  const p = eOut(P(t, tin, d)), q = tout == null ? 0 : eIn(P(t, tout, 0.22));
  const sc = L(o.from ?? 1.35, 1, p) * L(1, 0.92, q);
  S(el, 'transform', `${o.pre ?? ''} scale(${sc.toFixed(4)})`); S(el, 'transformOrigin', o.origin ?? '50% 50%');
  S(el, 'opacity', (C(p * 2.5) * (1 - q)).toFixed(3));
  const b = (1 - p) * (o.blur ?? 16) + q * 10;
  S(el, 'filter', b > 0.3 ? `blur(${f2(b)}px)` : 'none');
  return p * (1 - q);
}
// ressort d'entrée, sortie en « back in »
function pop(t, a, out, o = {}) {
  const s = Math.max(0, spring(t - a, o.k ?? 12, o.z ?? 0.5));
  const q = out == null ? 0 : backIn(P(t, out, o.dout ?? 0.26), 1.5);
  return Math.max(0, s - q);
}
// place un élément centré (tuile, rond, photo…) : x, y = centre
function at(el, x, y, sc = 1, rot = 0, op = 1) {
  const on = sc > 0.001 && op > 0.004;
  show(el, on); if (!on) return;
  S(el, 'transform', `translate3d(${f2(x)}px, ${f2(y)}px, 0) rotate(${f2(rot)}deg) scale(${sc.toFixed(4)})`);
  S(el, 'opacity', op >= 0.999 ? '' : op.toFixed(3));
}
function tile(parent, id, faces) {   // faces : [[classe, icône], …] ; la première est dessous
  DOM(parent, `<div class="tile" id="${id}">${faces.map(([c, i], k) => `<div class="f ${c}" id="${id}f${k}">${i ? ico(i) : ''}</div>`).join('')}</div>`);
  return $(id);
}
// téléphone du film v11 : écran d'accueil, application « juste codée », écran éteint
function phone(parent, id) {
  let icons = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const k = r * 4 + c, x = 22 + c * 66, y = 70 + r * 92;
    icons += k === 5
      ? `<div class="hicon" id="${id}app" style="left:${x}px;top:${y}px;background:#fffefc"><div style="position:absolute;left:15px;top:15px;width:24px;height:24px;border-radius:7px;background:#665dff"></div><div id="${id}grey" style="position:absolute;inset:0;border-radius:15px;background:#5b6187;opacity:0"></div></div><div class="hlabel" style="left:${x - 8}px;top:${y + 58}px">Appli</div>`
      : `<div class="hicon" style="left:${x}px;top:${y}px;background:rgba(255,255,255,${(0.13 + 0.09 * hash(k)).toFixed(2)})"></div>`;
  }
  DOM(parent, `<div class="phone" id="${id}"><div class="scr">
    <div class="layer home" id="${id}home">${icons}</div>
    <div class="layer bland" id="${id}bland"><div class="hdr"><b>Accueil</b></div>
      <div class="rw" style="top:116px"><i></i><s></s><u></u></div><div class="rw" style="top:180px"><i></i><s style="width:120px"></s><u></u></div>
      <div class="rw" style="top:244px"><i></i><s style="width:170px"></s><u style="width:70px"></u></div><div class="rw" style="top:308px"><i></i><s style="width:104px"></s><u></u></div>
      <div class="btn">Valider</div></div>
    <div class="sweep" id="${id}sweep"></div><div class="touch" id="${id}touch"></div><div class="dark" id="${id}dark"></div>
    <div class="clock">9:41</div><div class="island"></div></div></div>`);
  return $(id);
}

// ====================== Montage 2 : la matière ======================
// 1. Le fond « soie » : un champ fluide calculé en petit (320 x 180) puis agrandi. Trois palettes (blanc, violet, bleu nuit),
//    et un masque pour passer de l'une à l'autre (vague, fermeture ou ouverture en cercle).
const SW = 320, SH = 180;
const PAL = {
  paper:  { c0: [255, 254, 252], c1: [240, 238, 255], c2: [196, 190, 255], hl: [255, 255, 255], k: 0.78, fold: 0.0, pw: 1 },
  violet: { c0: [92, 82, 244],   c1: [128, 121, 255], c2: [62, 50, 214],   hl: [190, 186, 255], k: 0.6,  fold: 0.38 },
  night:  { c0: [7, 10, 40],     c1: [22, 32, 122],   c2: [58, 60, 204],   hl: [120, 116, 255], k: 0.5,  fold: 0.3 },
};
let silkCtx = null, silkImg = null, silkKey = '';
function silkInit(canvas) { silkCtx = canvas.getContext('2d'); silkImg = silkCtx.createImageData(SW, SH); }
function silkPix(p, s, g, fo, out) {
  const { c0, c1, c2, hl, k, fold } = p, a = (p.pw ? g * g * s : g) * k, h = fo * fold;
  for (let i = 0; i < 3; i++) { const b = c0[i] + (c1[i] - c0[i]) * s; out[i] = b + (c2[i] - b) * a + (hl[i] - b) * h; }
}
// mask(u, v) -> 0..1 : part de la palette B (u de 0 à 1,778, v de 0 à 1). mask = null : palette A seule.
function silk(t, palA, palB, mask) {
  const key = t.toFixed(4) + palA + (palB || '');
  if (key === silkKey) return; silkKey = key;
  const A = PAL[palA], B = palB ? PAL[palB] : null, d = silkImg.data, ca = [0, 0, 0], cb = [0, 0, 0];
  const t1 = t * 0.16, t2 = t * 0.11;
  for (let j = 0, o = 0; j < SH; j++) {
    const v = j / (SH - 1);
    for (let i = 0; i < SW; i++, o += 4) {
      const u = (i / (SW - 1)) * 1.7778;
      const x1 = u + 0.34 * Math.sin(1.9 * v + t1 * 2.0) + 0.16 * Math.sin(3.7 * v - t2 * 3.0 + 1.3);
      const y1 = v + 0.30 * Math.sin(1.6 * u + t2 * 2.2 + 2.0) + 0.13 * Math.cos(4.1 * u + t1 * 2.6);
      const x2 = x1 + 0.22 * Math.sin(2.8 * y1 + t1 * 1.5 + 4.0), y2 = y1 + 0.22 * Math.sin(2.3 * x1 - t2 * 2.0 + 1.0);
      const f = 0.5 + 0.5 * Math.sin(2.4 * x2 + 1.1 * y2 + t1), g = 0.5 + 0.5 * Math.sin(1.3 * x2 - 2.9 * y2 + 2.0 - t2);
      const s = f * f * (3 - 2 * f), fo = Math.pow(Math.max(0, Math.sin(3.2 * x2 + 2.2 * y2 + t1 * 1.4)), 5) * g;
      silkPix(A, s, g, fo, ca);
      if (B) { const m = mask(u, v, s); if (m > 0.001) { silkPix(B, s, g, fo, cb); ca[0] += (cb[0] - ca[0]) * m; ca[1] += (cb[1] - ca[1]) * m; ca[2] += (cb[2] - ca[2]) * m; } }
      d[o] = ca[0]; d[o + 1] = ca[1]; d[o + 2] = ca[2]; d[o + 3] = 255;
    }
  }
  silkCtx.putImageData(silkImg, 0, 0);
}
const sstep = (a, b, x) => { const k = C((x - a) / (b - a)); return k * k * (3 - 2 * k); };

// 2. Objets en relief. La tranche est une ombre nette décalée selon l'angle : un seul calque par objet (rendu rapide).
function tile3(parent, id, faces) {
  DOM(parent, `<div class="tile3" id="${id}" data-d="13">${faces.map(([c, i], k) => `<div class="t3f ${c}" id="${id}f${k}">${i ? ico(i) : ''}<b class="gloss"></b></div>`).join('')}</div>`);
  return $(id);
}
// place un objet : centre (x, y), profondeur z, rotations, échelle, opacité, flou de profondeur
function at3(el, x, y, z = 0, rx = 0, ry = 0, rz = 0, sc = 1, op = 1, blur = 0) {
  const on = sc > 0.001 && op > 0.004;
  show(el, on); if (!on) return;
  S(el, 'transform', `translate3d(${f2(x)}px, ${f2(y)}px, ${f2(z)}px) rotateX(${f2(rx)}deg) rotateY(${f2(ry)}deg) rotateZ(${f2(rz)}deg) scale(${sc.toFixed(4)})`);
  S(el, 'opacity', op >= 0.999 ? '' : op.toFixed(3));
  S(el, 'filter', blur > 0.25 ? `blur(${f2(blur)}px)` : '');
  const d = +el.dataset.d || 0;
  if (d) { el.style.setProperty('--ex', f2(-d * Math.tan((ry * Math.PI) / 180)) + 'px'); el.style.setProperty('--ey', f2(d * Math.tan((rx * Math.PI) / 180)) + 'px'); }
}
// 3. Le téléphone : boîtier, écran (calques « scr3 »), encoche, reflet, voile d'extinction.
function phone3(parent, id, screens) {
  DOM(parent, `<div class="phone3" id="${id}" data-d="22"><div class="p3b"><div class="p3s" id="${id}s">${screens}<div class="p3dark" id="${id}dark"></div>
    <div class="p3isl"></div><div class="p3gl"></div></div></div></div>`);
  return $(id);
}
const stBar = (c) => `<div class="stb" style="color:${c}"><b>9:41</b><i class="sg"></i><i class="bt"></i></div>`;
// l'application « bien développée » : propre, complète, agréable
const appScreen = (id) => `<div class="scr3 appS" id="${id}">${stBar('#033475')}<div class="aTi">Accueil</div>
  <div class="aSe">${ico('search', 'width:24px;height:24px;stroke-width:2.4')}<span>Rechercher</span></div>
  <div class="aHe"><s></s><u></u><b></b></div>
  ${[0, 1, 2].map((k) => `<div class="aR" style="top:${404 + k * 100}px"><i>${ico(['cal', 'chat', 'heart'][k], 'width:28px;height:28px;stroke-width:2.2')}</i><s style="width:${[170, 140, 190][k]}px"></s><u style="width:${[110, 150, 96][k]}px"></u></div>`).join('')}
  <div class="aT">${['home', 'search', 'cal', 'user'].map((n, k) => `<i class="${k ? '' : 'on'}">${ico(n, 'width:30px;height:30px;stroke-width:2.2')}</i>`).join('')}</div></div>`;
// l'écran d'accueil du téléphone, avec l'icône de l'application
const homeScreen = (id) => { let ic = ''; for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const k = r * 4 + c, x = 28 + c * 83, y = 110 + r * 108;
  ic += k === 5 ? `<div class="hI app" id="${id}app" style="left:${x}px;top:${y}px">${ico('apps', 'width:36px;height:36px;stroke-width:2.2')}<div id="${id}grey"></div></div><div class="hL" style="left:${x - 8}px;top:${y + 74}px">Appli</div>` : `<div class="hI" style="left:${x}px;top:${y}px;opacity:${(0.55 + 0.45 * hash(k)).toFixed(2)}"></div>`; }
  return `<div class="scr3 homeS" id="${id}">${stBar('#fff')}${ic}<div class="hDock"><i></i><i></i><i></i><i></i></div></div>`; };
