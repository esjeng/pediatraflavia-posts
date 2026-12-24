// Linha do tempo: tudo é função de t (determinístico, quadro a quadro).
const W = 1080, H = 1920, FPS = 30;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const sm = k => k * k * (3 - 2 * k);
const seg = (t, a, d) => clamp((t - a) / d);
const eo = k => 1 - Math.pow(1 - k, 3);
const back = k => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };

// ---------------- poses (lado +x; o lado -x é espelhado) ----------------
const POSE = {
  rest:  { s: [0.02, 0, 0.13], e: [-0.14, 0], w: [0, 0, 0], i: 0 },
  belly: { s: [-0.12, -0.5, 0.2], e: [-1.25, 0], w: [0, 0, 0], i: 0 },
  wave:  { s: [-0.12, 0, 1.12], e: [0, 1.75], w: [0, 0, 0], i: 0 },
  open:  { s: [-0.28, 0.35, 0.3], e: [-1.2, 0], w: [0, 0.5, 0], i: 0 },
  point: { s: [-0.3, 0.1, 0.34], e: [-2.3, 0], w: [0, 0, 0], i: 1 },
  present: { s: [-0.25, 0.0, 0.85], e: [-0.45, 0.25], w: [0, 0.3, 0], i: 0 },
  stop:  { s: [-0.55, 0.15, 0.36], e: [-1.95, 0], w: [0.25, 0, 0], i: 0 },
  cradle: { s: [-0.38, -0.55, 0.16], e: [-1.35, 0], w: [0, 0, 0], i: 0 },
  cradleLow: { s: [-0.22, -0.7, 0.2], e: [-1.5, 0], w: [0, 0, 0], i: 0 },
};
function mixPose(a, b, k) { const m = (x, y) => x.map((v, i) => lerp(v, y[i], k)); return { s: m(a.s, b.s), e: m(a.e, b.e), w: m(a.w, b.w), i: k > 0.5 ? b.i : a.i }; }
function poseAt(keys, t, dur = 0.42) {
  let cur = POSE[keys[0][1]];
  for (let i = 1; i < keys.length; i++) { const k = sm(seg(t, keys[i][0], dur)); if (k > 0) cur = mixPose(cur, POSE[keys[i][1]], k); }
  return cur;
}
function applyArm(arm, p) {
  const s = arm.side;
  arm.sh.rotation.set(p.s[0], p.s[1] * s, p.s[2] * s);
  arm.el.rotation.set(p.e[0], 0, p.e[1] * s);
  arm.wr.rotation.set(p.w[0], p.w[1] * s, p.w[2] * s);
  if (arm.index) { arm.index.visible = !!p.i; arm.fingers.scale.set(1, p.i ? 0.55 : 1, p.i ? 1.15 : 1); arm.fingers.position.y = p.i ? -0.056 : -0.066; }
}

// ---------------- dados ----------------
let T, ENV;
const word = (sentIdx, prefix) => { const w = T.sent[sentIdx].words.find(x => x[0].toLowerCase().replace(/[^a-záàâãéêíóôõúç]/g, '').startsWith(prefix)); return w ? w[1] : T.sent[sentIdx].t0; };
function mouthAt(t) { const f = t * FPS, i = Math.floor(f), k = f - i; const v = lerp(ENV[i] || 0, ENV[i + 1] || 0, k); return clamp((v - 0.08) * 1.35); }
const blinkAt = (t, ph) => { const c = (t + ph) % 3.4; return c < 0.12 || (c > 1.9 && c < 1.99 && Math.floor((t + ph) / 3.4) % 3 === 1); };
function nod(t, t0, d = 0.45) { const k = seg(t, t0, d); return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; }

// ---------------- cena 3D ----------------
let renderer, scene, cam, room, FL, MOM, CHAIR, TOD, BABY, HELD, STOOL, HANDLE = true;
let ov, cx, IMG = {};
function init3D() {
  renderer = new T3.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); renderer.setSize(W, H);
  scene = new T3.Scene(); scene.background = new T3.Color(0xf7ece1);
  scene.add(new T3.AmbientLight(0xffffff, 0.56));
  const d = new T3.DirectionalLight(0xfff0e2, 0.53); d.position.set(0.8, 1.1, 1.0); scene.add(d);
  cam = new T3.PerspectiveCamera(30, W / H, 0.1, 30);
  room = makeRoom(); scene.add(room.g);
  FL = makeFlavia(); scene.add(FL.root);
  CHAIR = makeChair(); scene.add(CHAIR);
  MOM = makeMom(); scene.add(MOM.root);
  // mãe sentada
  MOM.root.position.set(0, -0.385, 0.0);
  for (const l of MOM.legs) { l.hip.rotation.x = -1.5; l.knee.rotation.x = 1.45; }
  HELD = makeBabyHeld(); scene.add(HELD.root);
  TOD = makeToddler(); scene.add(TOD.root);
  BABY = makeBabySit(); scene.add(BABY.root);
  STOOL = makeStool(); scene.add(STOOL);
}
function show(...objs) { for (const o of [FL.root, CHAIR, MOM.root, HELD.root, TOD.root, BABY.root, STOOL]) o.visible = objs.includes(o); }
function camAt(pos, look, fov = 30) { cam.fov = fov; cam.position.set(...pos); cam.lookAt(...look); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function proj(x, y, z) { const v = new T3.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }
function projObj(obj, x = 0, y = 0, z = 0) { obj.updateWorldMatrix(true, false); const v = obj.localToWorld(new T3.Vector3(x, y, z)); return proj(v.x, v.y, v.z); }

function flaviaIdle(t, keysPx, keysNx, o = {}) {
  const br = Math.sin(t * 2.1);
  FL.torso.rotation.set(0.006 * br, (o.yaw || 0) + 0.035 * Math.sin(t * 0.9), 0.012 * Math.sin(t * 0.7));
  FL.torso.scale.set(1, 1 + 0.004 * br, 1 + 0.008 * br);
  const talk = mouthAt(t);
  FL.neck.rotation.set(0.025 * Math.sin(t * 1.7) + 0.018 * talk + (o.nod || 0) * 0.14 - 0.01, 0.06 * Math.sin(t * 1.15) + (o.turn || 0), 0.038 * Math.sin(t * 0.83 + 1) + (o.tilt || 0));
  FL.head.mouth(talk); FL.head.blink(blinkAt(t, 0.7));
  FL.head.browPose(o.worry || 0, (o.raise || 0) + talk * 0.25);
  const px = poseAt(keysPx, t), nx = poseAt(keysNx, t);
  const wob = (p, ph) => { const q = { s: p.s.slice(), e: p.e.slice(), w: p.w.slice(), i: p.i }; q.e[0] += 0.04 * Math.sin(t * 3.1 + ph) * (p === POSE.rest ? 0 : 1); return q; };
  const a = wob(px, 0), b = wob(nx, 2);
  if (o.waveK) a.e[1] += Math.sin(t * 9) * 0.3 * o.waveK;
  applyArm(FL.px, a); applyArm(FL.nx, b);
}

// ---------------- camadas 2D ----------------
const NAVY_C = '#2d3142', AQUA_C = '#8edce6', PINK_C = '#f5a5c7', PINK_D = '#e8689f';
const font = (w, s) => `${w} ${s}px Poppins`;
function rr(x, y, w, h, r) { cx.beginPath(); cx.roundRect(x, y, w, h, r); }
function card(x, y, w, h, r, fill, stroke, lw = 0, shadow = true) {
  cx.save(); if (shadow) { cx.shadowColor = 'rgba(45,30,50,.22)'; cx.shadowBlur = 24; cx.shadowOffsetY = 10; }
  rr(x, y, w, h, r); cx.fillStyle = fill; cx.fill(); cx.restore();
  if (lw) { rr(x, y, w, h, r); cx.lineWidth = lw; cx.strokeStyle = stroke; cx.stroke(); }
}
function popped(t, t0, x, y, fn, d = 0.42) {
  if (t < t0) return; const k = t0 === 0 ? 1 : seg(t, t0, d), s = 0.55 + 0.45 * back(k);
  cx.save(); cx.globalAlpha = clamp(k * 2.5); cx.translate(x, y); cx.scale(s, s); fn(); cx.restore();
}
// pílula/placa centralizada em (x,y); lines: [texto, peso, tamanho, cor]
function plate(t, t0, x, y, lines, o = {}) {
  popped(t, t0, x, y, () => {
    const pad = o.pad ?? 40, icon = o.icon ? IMG[o.icon] : null, is = o.iconSize ?? 88;
    let tw = 0; for (const l of lines) { cx.font = font(l[1], l[2]); tw = Math.max(tw, cx.measureText(l[0]).width); }
    const th = lines.reduce((a, l) => a + l[2] * 1.22, 0);
    const w = tw + pad * 2 + (icon ? is + 22 : 0), h = Math.max(th, icon ? is : 0) + (o.vpad ?? 26) * 2;
    card(-w / 2, -h / 2, w, h, o.r ?? 34, o.fill ?? '#ffffff', o.stroke ?? AQUA_C, o.lw ?? 6);
    let tx = -w / 2 + pad; if (icon) { cx.drawImage(icon, tx, -is / 2, is, is); tx += is + 22; }
    let yy = -th / 2; cx.textBaseline = 'middle'; cx.textAlign = icon ? 'left' : 'center';
    for (const l of lines) { cx.font = font(l[1], l[2]); cx.fillStyle = l[3]; cx.fillText(l[0], icon ? tx : 0, yy + l[2] * 0.63); yy += l[2] * 1.22; }
  });
}
function bigTitle(t, t0, y, text, size, color, stroke = NAVY_C) {
  popped(t, t0, W / 2, y, () => { cx.font = font(800, size); cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineJoin = 'round'; cx.lineWidth = size * 0.2; cx.strokeStyle = stroke; cx.strokeText(text, 0, 0); cx.fillStyle = color; cx.fillText(text, 0, 0); });
}
function leader(t, t0, from, to) {
  if (t < t0) return; const k = eo(seg(t, t0, 0.3));
  cx.save(); cx.strokeStyle = NAVY_C; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(to[0], to[1]); cx.lineTo(lerp(to[0], from[0], k), lerp(to[1], from[1], k)); cx.stroke();
  cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(to[0] + 0, to[1], 13, 0, 7); cx.fill(); cx.stroke();
  cx.fillStyle = PINK_D; cx.beginPath(); cx.arc(to[0], to[1], 6, 0, 7); cx.fill(); cx.restore();
}
function header(t) {
  const x = 36, y = 92, w = 300, lh = w - 36, ih = lh * IMG.logo.height / IMG.logo.width;
  card(x, y, w, ih + 62, 26, 'rgba(255,255,255,.96)');
  cx.drawImage(IMG.logo, x + 18, y + 14, lh, ih);
  cx.font = font(700, 19); cx.fillStyle = NAVY_C; cx.textAlign = 'center'; cx.textBaseline = 'middle';
  cx.fillText('CRM-MG 62325 · RQE 37384', x + w / 2, y + ih + 38);
}
function progress(t) {
  card(36, 40, W - 72, 12, 6, 'rgba(45,49,66,.28)', null, 0, false);
  card(36, 40, Math.max(12, (W - 72) * t / T.dur), 12, 6, PINK_D, null, 0, false);
}
let CHUNKS = [];
function buildChunks() {
  for (const s of T.sent) {
    let cur = [];
    const flush = () => { if (cur.length) CHUNKS.push({ words: cur, t0: cur[0][1], send: s.t1 }); cur = []; };
    for (const w of s.words) {
      const len = cur.reduce((a, x) => a + x[0].length + 1, 0) + w[0].length;
      if (cur.length && (len > 27 || cur.length >= 5)) flush();
      cur.push(w);
      if (/[.!?:]$/.test(w[0]) || (/,$/.test(w[0]) && cur.length >= 3)) flush();
    }
    flush();
  }
  CHUNKS.forEach((c, i) => { const n = CHUNKS[i + 1]; const last = c.words[c.words.length - 1][2]; c.t1 = n && n.t0 < last + 0.5 ? n.t0 : last + 0.35; });
}
function captions(t, y) {
  const c = CHUNKS.find(c => t >= c.t0 - 0.06 && t < c.t1 - 0.06); if (!c) return;
  cx.font = font(700, 52); cx.textBaseline = 'middle'; cx.textAlign = 'left';
  const sp = 16, widths = c.words.map(w => cx.measureText(w[0]).width);
  const lines = [[]]; let lw = 0;
  c.words.forEach((w, i) => { if (lw + widths[i] > 880 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(i); lw += widths[i] + sp; });
  const lineW = l => l.reduce((a, i) => a + widths[i] + sp, -sp), bw = Math.max(...lines.map(lineW)) + 60, bh = lines.length * 74 + 30;
  const k = eo(seg(t, c.t0 - 0.06, 0.16));
  cx.save(); cx.translate(W / 2, y); cx.scale(0.94 + 0.06 * k, 0.94 + 0.06 * k);
  card(-bw / 2, -bh / 2, bw, bh, 30, 'rgba(45,49,66,.95)');
  let act = 0; c.words.forEach((w, i) => { if (t >= w[1] - 0.03) act = i; });
  lines.forEach((l, li) => {
    let x = -lineW(l) / 2; const yy = -bh / 2 + 15 + 37 + li * 74;
    for (const i of l) {
      if (i === act) { card(x - 9, yy - 34, widths[i] + 18, 68, 14, AQUA_C, null, 0, false); cx.fillStyle = NAVY_C; } else cx.fillStyle = '#fff';
      cx.fillText(c.words[i][0], x, yy + 3); x += widths[i] + sp;
    }
  });
  cx.restore();
}
function handle(y) { cx.font = font(700, 34); const w = cx.measureText('@pediatraflavia').width + 56; card((W - w) / 2, y - 33, w, 66, 33, 'rgba(255,255,255,.95)', PINK_C, 5); cx.fillStyle = NAVY_C; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('@pediatraflavia', W / 2, y + 2); }
function wipe(t, tb) {
  const d = 0.5, k = (t - (tb - d / 2)) / d; if (k <= 0 || k >= 1) return;
  const sweep = x => { cx.beginPath(); cx.moveTo(x, 0); cx.lineTo(x + W + 500, 0); cx.lineTo(x + W + 100, H); cx.lineTo(x - 400, H); cx.closePath(); };
  const e = sm(k), x = lerp(W + 420, -W - 560, e);
  cx.save(); sweep(x - 150); cx.fillStyle = PINK_C; cx.fill(); sweep(x); cx.fillStyle = AQUA_C; cx.fill(); cx.restore();
}

// ---------------- cenas ----------------
let SC, S3B, CAPY = 1500;
const SHOTS = {
  intro(t, s) {
    const k = seg(t, s.t0, s.t1 - s.t0);
    show(FL.root); FL.root.position.set(0, 0, 0); FL.root.rotation.y = 0;
    camAt([lerp(0.05, -0.02, k), 1.4, lerp(3.05, 2.8, sm(k))], [0, 1.385, 0]);
    const w = word(0, 'com'), d = word(0, 'desidrata'), v = word(0, 'voc');
    flaviaIdle(t, [[0, 'rest'], [0.05, 'wave'], [w - 0.25, 'open'], [d - 0.15, 'point'], [s.t1 - 0.6, 'belly']], [[0, 'rest'], [w - 0.2, 'open'], [d - 0.1, 'belly']],
      { waveK: t < w - 0.2 ? 1 : 0, nod: nod(t, v) + nod(t, d + 0.25), raise: t > v ? 0.6 : 0 });
    room.update(t, sm(seg(t, w, 1.4)));
    return () => {
      bigTitle(t, 0, 395, 'CALORÃO!', 118, '#ffd166');
      plate(t, 0.25, W / 2, 515, [['Sinais de desidratação', 800, 50, NAVY_C]], { stroke: PINK_C });
      popped(t, 0.1, 930, 330, () => cx.drawImage(IMG.sun, -70, -70, 140, 140));
    };
  },
  peito(t, s) {
    const s1 = T.sent[1], s2 = T.sent[2];
    if (t < S3B) {
      const k = seg(t, s.t0, S3B - s.t0);
      show(CHAIR, MOM.root, HELD.root);
      CHAIR.position.set(0, 0, 0);
      const rock = Math.sin(t * 1.9) * 0.035;
      MOM.torso.rotation.set(0.04, rock * 0.5, rock * 0.6);
      MOM.neck.rotation.set(0.24 + 0.02 * Math.sin(t * 1.3), 0.18, 0.1 + rock);
      MOM.head.mouth(0); MOM.head.blink(blinkAt(t, 1.9)); MOM.head.browPose(0, 0);
      applyArm(MOM.px, POSE.cradle); applyArm(MOM.nx, POSE.cradleLow);
      HELD.root.scale.setScalar(0.92); HELD.root.position.set(0.0 + rock * 0.2, 0.715 + 0.006 * Math.sin(t * 3.8), 0.3); HELD.root.rotation.set(0.25, 0, -0.16 + rock);
      camAt([lerp(-0.22, -0.06, sm(k)), 1.16, lerp(2.85, 2.6, sm(k))], [0, 0.965, 0]);
      room.update(t, 1);
      return () => {
        CAPY = 1545; HANDLE = false;
        plate(t, word(1, 'seis') - 0.2, W / 2, 350, [['Até os 6 meses', 800, 62, '#fff']], { fill: PINK_D, stroke: '#fff' });
        plate(t, word(1, 'mama'), W / 2, 475, [['Só no peito:', 600, 40, NAVY_C], ['não precisa de água', 800, 50, NAVY_C]], { icon: 'droplet', iconSize: 92 });
        for (let i = 0; i < 4; i++) { const p = ((t * 0.4 + i * 0.27) % 1); const [hx, hy] = proj(0.02, 0.8, 0.3); cx.save(); cx.globalAlpha = Math.sin(p * Math.PI) * 0.9; const sz = 34 + i * 6; cx.drawImage(IMG['red-heart'], hx + 190 + (i % 2) * 70 + Math.sin(p * 6 + i) * 16 - sz / 2, hy - p * 250, sz, sz); cx.restore(); }
      };
    }
    const k = seg(t, S3B, s.t1 - S3B);
    show(FL.root); FL.root.position.set(0, 0, 0); FL.root.rotation.y = 0;
    camAt([-0.04, 1.4, lerp(2.7, 2.55, sm(k))], [0, 1.37, 0]);
    flaviaIdle(t, [[0, 'belly'], [S3B + 0.1, 'open'], [word(2, 'convers'), 'point']], [[0, 'belly'], [S3B + 0.15, 'open'], [word(2, 'convers'), 'belly']], { nod: nod(t, word(2, 'pediatra')), tilt: 0.05 });
    room.update(t, 1);
    return () => {
      plate(t, S3B + 0.1, W / 2, 390, [['Usa fórmula?', 800, 66, NAVY_C]], { icon: 'baby-bottle', iconSize: 100 });
      plate(t, word(2, 'convers'), W / 2, 525, [['Converse com o pediatra', 800, 44, '#fff']], { fill: PINK_D, stroke: '#fff' });
    };
  },
  agua(t, s) {
    const k = seg(t, s.t0, s.t1 - s.t0);
    show(FL.root, TOD.root, STOOL);
    FL.root.position.set(-0.25, 0, -0.12); FL.root.rotation.y = 0.2;
    TOD.root.position.set(0.27, 0.26, 0.2); TOD.root.rotation.y = -0.18; STOOL.position.set(0.27, 0, 0.2); STOOL.rotation.y = -0.18;
    camAt([0.03, 1.4, lerp(4.05, 3.8, sm(k))], [0.01, 1.29, 0]);
    const a = word(3, 'água'), pedir = word(3, 'pedir');
    flaviaIdle(t, [[0, 'belly'], [s.t0 + 0.3, 'present'], [word(3, 'mesmo'), 'point']], [[0, 'belly'], [word(3, 'mesmo') - 0.1, 'belly']], { turn: 0.12, tilt: -0.05, nod: nod(t, pedir) });
    // criança bebendo
    const drink = sm(seg(t, a - 0.15, 0.6)) * (1 - 0.75 * sm(seg(t, pedir + 0.15, 0.5)));
    const nxA = TOD.arms[0], pxA = TOD.arms[1];
    nxA.sh.rotation.set(lerp(-0.45, -1.02, drink), lerp(0.1, 0.55, drink), -0.16); nxA.el.rotation.set(lerp(-1.15, -1.95, drink), 0, lerp(0.05, 0.25, drink));
    pxA.sh.rotation.set(0.05, 0, 0.2 + 0.05 * Math.sin(t * 3)); pxA.el.rotation.set(-0.2, 0, 0);
    TOD.neck.rotation.set(-0.16 * drink, 0.05 * Math.sin(t), 0.04 * Math.sin(t * 1.4));
    TOD.head.mouth(0); TOD.head.blink(drink > 0.8 ? true : blinkAt(t, 0.2));
    TOD.torso.rotation.z = 0.015 * Math.sin(t * 2);
    TOD.root.updateMatrixWorld(true);
    const hand = new T3.Vector3(0.004, -0.028, 0.03); nxA.wr.localToWorld(hand); TOD.root.worldToLocal(hand);
    TOD.cup.position.copy(hand); TOD.cup.rotation.set(-0.75 * drink, 0, 0);
    room.update(t, 1);
    return () => {
      CAPY = 1545;
      plate(t, word(3, 'seis') - 0.2, W / 2, 335, [['Depois dos 6 meses', 800, 62, '#fff']], { fill: PINK_D, stroke: '#fff' });
      plate(t, a, W / 2, 458, [['Água várias vezes ao dia', 800, 52, NAVY_C]], { icon: 'droplet', iconSize: 90 });
      plate(t, word(3, 'mesmo'), W / 2, 572, [['mesmo sem ele pedir', 700, 40, NAVY_C]], { stroke: PINK_C });
    };
  },
  sinais(t, s) {
    const k = seg(t, s.t0, s.t1 - s.t0);
    show(BABY.root);
    BABY.root.position.set(0, 0, 0.1);
    const tX = word(4, 'pouco'), tB = word(5, 'boca'), tC = word(5, 'choro'), tM = word(6, 'moleira'), tS = word(6, 'muito');
    const cry = nod(t, tC, 1.5), sleepy = sm(seg(t, tS, 0.5));
    BABY.neck.rotation.set(0.05 + 0.02 * Math.sin(t * 1.6) + 0.2 * sleepy, 0.05 * Math.sin(t * 1.1), 0.03 * Math.sin(t * 0.9) + 0.16 * sleepy);
    BABY.head.mouth(cry > 0.15 ? 0.55 : (t > tB ? 0.22 : 0.0));
    BABY.head.blink(cry > 0.2 || sleepy > 0.6 || blinkAt(t, 0.4));
    BABY.head.browPose(Math.max(0.55, cry), 0);
    BABY.arms[0].rotation.set(-0.35 - 0.7 * cry, 0, -0.55 - 0.2 * cry); BABY.arms[1].rotation.set(-0.35 - 0.7 * cry, 0, 0.55 + 0.2 * cry);
    camAt([lerp(-0.1, 0.1, k), 0.55, lerp(2.5, 2.32, sm(k))], [0, 0.225, 0.1]);
    room.update(t, 1);
    return () => {
      CAPY = 1575; HANDLE = false;
      bigTitle(t, s.t0 + 0.2, 370, 'SINAIS DE ALERTA', 84, '#ffd166');
      popped(t, s.t0 + 0.35, 955, 270, () => cx.drawImage(IMG.warning, -55, -55, 110, 110));
      const head = projObj(BABY.head.g, 0, 0.105, 0.03), eye = projObj(BABY.head.g, 0.045, -0.006, 0.11), mouth = projObj(BABY.head.g, -0.01, -0.062, 0.11), diaper = proj(-0.03, 0.06, 0.22);
      const items = [
        [tM, [830, 530], head, [['Moleira', 800, 40, NAVY_C], ['afundada', 800, 40, NAVY_C]], 'baby'],
        [tB, [180, 945], mouth, [['Boca', 800, 40, NAVY_C], ['seca', 800, 40, NAVY_C]], 'mouth'],
        [tC, [885, 700], eye, [['Choro sem', 800, 40, NAVY_C], ['lágrimas', 800, 40, NAVY_C]], 'crying-face'],
        [tX, [262, 1418], diaper, [['Pouco xixi ou', 800, 38, NAVY_C], ['xixi escuro', 800, 38, NAVY_C]], 'droplet'],
        [tS, [815, 1418], null, [['Muito sono', 800, 38, NAVY_C], ['ou irritação', 800, 38, NAVY_C]], 'sleeping-face'],
      ];
      for (const [t0, pos, anchor, lines, icon] of items) {
        if (anchor) leader(t, t0, pos, anchor);
        plate(t, t0, pos[0], pos[1], lines, { icon, iconSize: 76, pad: 26, vpad: 20, stroke: PINK_C });
      }
    };
  },
  alerta(t, s) {
    const k = seg(t, s.t0, s.t1 - s.t0);
    show(FL.root); FL.root.position.set(0, 0, 0); FL.root.rotation.y = 0;
    camAt([0.03, 1.4, lerp(2.6, 2.38, sm(k))], [0, 1.35, 0]);
    const p = word(7, 'procure'), n = word(7, 'não');
    flaviaIdle(t, [[0, 'belly'], [s.t0 + 0.25, 'open'], [p - 0.15, 'point']], [[0, 'belly'], [s.t0 + 0.3, 'open'], [p - 0.1, 'belly'], [n - 0.15, 'stop']], { worry: 0.35, nod: nod(t, p + 0.1) + nod(t, n + 0.1), tilt: -0.04 });
    room.update(t, 1);
    return () => {
      plate(t, s.t0 + 0.2, W / 2, 355, [['Percebeu algum desses sinais?', 700, 42, NAVY_C]], {});
      bigTitle(t, p, 1085, 'PROCURE', 122, '#fff', PINK_D);
      bigTitle(t, p + 0.18, 1210, 'ATENDIMENTO', 106, '#fff', PINK_D);
      plate(t, n, W / 2, 1345, [['Não espere!', 800, 56, '#fff']], { fill: NAVY_C, stroke: '#ffd166', icon: 'warning', iconSize: 66 });
    };
  },
  final(t, s) {
    const k = seg(t, s.t0, s.t1 - s.t0);
    show(FL.root); FL.root.position.set(0, 0, 0); FL.root.rotation.y = 0.05;
    camAt([0, 1.38, lerp(3.45, 3.25, sm(k))], [0.0, 1.33, 0]);
    const c = word(8, 'curta'), co = word(8, 'compartilhe'), si = word(8, 'siga');
    flaviaIdle(t, [[0, 'belly'], [si - 0.2, 'wave']], [[0, 'belly']], { waveK: t > si ? 1 : 0, nod: nod(t, c) + nod(t, co), raise: 0.5 });
    room.update(t, 1);
    return () => {
      popped(t, s.t0 + 0.12, W / 2, 300, () => {
        const lw = 600, ih = lw * IMG.logo.height / IMG.logo.width;
        card(-lw / 2 - 40, -ih / 2 - 34, lw + 80, ih + 110, 40, '#fff', AQUA_C, 7);
        cx.drawImage(IMG.logo, -lw / 2, -ih / 2 - 10, lw, ih);
        cx.font = font(700, 36); cx.fillStyle = NAVY_C; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('CRM-MG 62325 · RQE 37384', 0, ih / 2 + 40);
      });
      [[c, 'red-heart', 'Curta', 260], [co, 'plane', 'Compartilhe', 540], [si, 'plus', 'Siga', 820]].forEach(([t0, ic, label, x]) => popped(t, t0, x, 1215, () => {
        cx.save(); cx.shadowColor = 'rgba(45,30,50,.25)'; cx.shadowBlur = 20; cx.shadowOffsetY = 8; cx.beginPath(); cx.arc(0, 0, 70, 0, 7); cx.fillStyle = '#fff'; cx.fill(); cx.restore();
        cx.lineWidth = 7; cx.strokeStyle = PINK_C; cx.beginPath(); cx.arc(0, 0, 70, 0, 7); cx.stroke();
        if (ic === 'plane') { cx.lineJoin = 'round'; cx.lineWidth = 8; cx.strokeStyle = NAVY_C; cx.fillStyle = AQUA_C; cx.beginPath(); cx.moveTo(-36, -26); cx.lineTo(38, -30); cx.lineTo(2, 36); cx.lineTo(-8, 4); cx.closePath(); cx.fill(); cx.stroke(); cx.beginPath(); cx.moveTo(-8, 4); cx.lineTo(38, -30); cx.stroke(); }
        else cx.drawImage(IMG[ic], -40, -40, 80, 80);
        cx.font = font(800, 36); cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineJoin = 'round'; cx.lineWidth = 9; cx.strokeStyle = NAVY_C; cx.strokeText(label, 0, 112); cx.fillStyle = '#fff'; cx.fillText(label, 0, 112);
      }));
      plate(t, c, W / 2, 1668, [['Curta, compartilhe e siga', 800, 44, '#fff'], ['@pediatraflavia para mais dicas', 800, 44, '#fff']], { fill: PINK_D, stroke: '#fff' });
    };
  },
};

function renderAt(t) {
  const s = T.scenes.find(s => t >= s.t0 && t < s.t1) || T.scenes[T.scenes.length - 1];
  CAPY = 1500; HANDLE = true;
  const overlay = SHOTS[s.id](t, s);
  renderer.render(scene, cam);
  cx.clearRect(0, 0, W, H); cx.drawImage(renderer.domElement, 0, 0);
  overlay();
  if (s.id !== 'final') header(t);
  progress(t);
  captions(t, CAPY);
  if (s.id !== 'final' && HANDLE) { cx.globalAlpha = 0.95; handle(CAPY + 165); cx.globalAlpha = 1; }
  for (let i = 1; i < T.scenes.length; i++) wipe(t, T.scenes[i].t0);
  wipe(t, S3B);
  return ov.toDataURL('image/jpeg', 0.93).slice(23);
}

async function boot() {
  T = await (await fetch('tempo.json')).json(); ENV = T.env;
  S3B = T.sent[2].t0 - 0.09;
  for (const w of [500, 600, 700, 800]) { const f = new FontFace('Poppins', `url(f/poppins-latin-${w}-normal.woff2)`, { weight: String(w) }); await f.load(); document.fonts.add(f); }
  const load = (k, src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => { IMG[k] = i; res(); }; i.onerror = () => rej(new Error(src)); i.src = src; });
  await load('logo', 'logo.png');
  await Promise.all(['droplet', 'mouth', 'crying-face', 'baby', 'sleeping-face', 'warning', 'red-heart', 'sun', 'plus', 'outbox-tray', 'baby-bottle'].map(n => load(n, 'ic/' + n + '.svg')));
  ov = document.createElement('canvas'); ov.width = W; ov.height = H; cx = ov.getContext('2d');
  buildChunks(); init3D();
  window.renderAt = renderAt; window.ready = true;
}
boot().catch(e => console.error(e.stack || e));
