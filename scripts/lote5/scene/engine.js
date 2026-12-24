// Motor genérico: cada vídeo é descrito por videos/<id>/spec.json + tempo.json. Tudo é função de t.
const W = 1080, H = 1920, FPS = 30;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const sm = k => k * k * (3 - 2 * k);
const seg = (t, a, d) => clamp((t - a) / d);
const eo = k => 1 - Math.pow(1 - k, 3);
const back = k => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const norm = s => s.toLowerCase().replace(/[^a-z0-9áàâãéêíóôõúç]/g, '');

const POSE = {
  rest: { s: [0.02, 0, 0.13], e: [-0.14, 0], w: [0, 0, 0], i: 0 },
  belly: { s: [-0.12, -0.5, 0.2], e: [-1.25, 0], w: [0, 0, 0], i: 0 },
  wave: { s: [-0.12, 0, 1.12], e: [0, 1.75], w: [0, 0, 0], i: 0 },
  open: { s: [-0.28, 0.35, 0.3], e: [-1.2, 0], w: [0, 0.5, 0], i: 0 },
  point: { s: [-0.3, 0.1, 0.34], e: [-2.3, 0], w: [0, 0, 0], i: 1 },
  present: { s: [-0.25, 0.0, 0.85], e: [-0.45, 0.25], w: [0, 0.3, 0], i: 0 },
  up: { s: [-0.3, 0.0, 1.25], e: [-0.5, 1.0], w: [0, 0.3, 0], i: 1 },
  stop: { s: [-0.55, 0.15, 0.36], e: [-1.95, 0], w: [0.25, 0, 0], i: 0 },
  cradle: { s: [-0.38, -0.55, 0.16], e: [-1.35, 0], w: [0, 0, 0], i: 0 },
  cradleLow: { s: [-0.22, -0.7, 0.2], e: [-1.5, 0], w: [0, 0, 0], i: 0 },
  hug: { s: [-0.55, -0.1, 0.55], e: [-0.7, -0.2], w: [0, 0, 0], i: 0 },
  hold: { s: [-0.15, 0, 0.3], e: [-0.45, 0], w: [0, 0, 0], i: 0 },
};
function mixPose(a, b, k) { const m = (x, y) => x.map((v, i) => lerp(v, y[i], k)); return { s: m(a.s, b.s), e: m(a.e, b.e), w: m(a.w, b.w), i: k > 0.5 ? b.i : a.i }; }
function applyArm(arm, p) {
  const s = arm.side;
  arm.sh.rotation.set(p.s[0], p.s[1] * s, p.s[2] * s);
  arm.el.rotation.set(p.e[0], 0, p.e[1] * s);
  arm.wr.rotation.set(p.w[0], p.w[1] * s, p.w[2] * s);
  if (arm.index) { arm.index.visible = !!p.i; arm.fingers.scale.set(1, p.i ? 0.55 : 1, p.i ? 1.15 : 1); arm.fingers.position.y = p.i ? -0.056 : -0.066; }
}

let SPEC, T, ENV, VDIR;
let renderer, scene, cam, ov, cx, IMG = {}, SETS = {}, ACT = {}, CHUNKS = [];
function mouthAt(t) { const f = t * FPS, i = Math.floor(f), k = f - i; const v = lerp(ENV[i] || 0, ENV[i + 1] || 0, k); return clamp((v - 0.08) * 1.35); }
const blinkAt = (t, ph) => { const c = (t + ph) % 3.4; return c < 0.12 || (c > 1.9 && c < 1.99 && Math.floor((t + ph) / 3.4) % 3 === 1); };
function nod(t, t0, d = 0.45) { const k = seg(t, t0, d); return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; }

// ---------------- gatilhos por palavra ----------------
const MISSING = [];
function when(spec, sc, dflt = 0) {
  if (spec === undefined || spec === null) return sc.t0 + dflt;
  if (typeof spec === 'number') return sc.t0 + spec;
  const m = String(spec).match(/^([^+#\-]+)(?:#(\d+))?([+-][\d.]+)?$/);
  const key = norm(m[1]), nth = +(m[2] || 1), off = parseFloat(m[3] || 0);
  const sents = T.sent.filter(s => s.sc === sc.i);
  const f = key.match(/^fala(\d+)$/);
  if (f) return (sents[+f[1] - 1] ? sents[+f[1] - 1].t0 : sc.t0) + off;
  let n = 0;
  for (const s of sents) for (const w of s.words) if (norm(w[0]).startsWith(key)) { if (++n === nth) return w[1] + off; }
  MISSING.push(sc.i + ':' + spec);
  return sc.t0 + dflt;
}

// ---------------- atores ----------------
function makeNet() {
  const g = new T3.Group();
  const mat = flat(0x2d3142);
  for (let i = 0; i <= 8; i++) { const v = new T3.Mesh(new T3.BoxGeometry(0.005, 0.7, 0.005), mat); v.position.set(-0.28 + i * 0.07, 0, 0); g.add(v); }
  for (let i = 0; i <= 10; i++) { const h = new T3.Mesh(new T3.BoxGeometry(0.56, 0.005, 0.005), mat); h.position.set(0, -0.35 + i * 0.07, 0); g.add(h); }
  return g;
}
function makeWindow() {
  const g = new T3.Group();
  g.add(new T3.Mesh(new T3.PlaneGeometry(0.56, 0.7), flat(0x8fd3ef)));
  for (const [x, y, r] of [[-0.12, 0.14, 0.05], [-0.06, 0.17, 0.06], [0.01, 0.14, 0.045], [0.13, -0.05, 0.05], [0.18, -0.03, 0.04]]) at(new T3.Mesh(new T3.CircleGeometry(r, 24), flat(0xffffff)), x, y, 0.002, g);
  for (const [w, h, x, y] of [[0.64, 0.04, 0, 0.37], [0.66, 0.06, 0, -0.37], [0.04, 0.76, -0.3, 0], [0.04, 0.76, 0.3, 0]]) at(box(w, h, 0.045, 0xffffff, 0.003), x, y, 0.02, g);
  const net = makeNet(); net.position.z = 0.05; g.add(net); g.userData.net = net;
  return g;
}
function makeTablet() {
  const g = new T3.Group();
  at(box(0.17, 0.12, 0.012, 0x2d3142, 0.0022), 0, 0, 0, g);
  const scr = new T3.Mesh(new T3.PlaneGeometry(0.15, 0.1), flat(0x8edce6)); scr.position.z = 0.0075; g.add(scr);
  const tri = new T3.Mesh(new T3.CircleGeometry(0.022, 3), flat(0xffffff)); tri.position.z = 0.009; g.add(tri);
  return g;
}
function makeCup() {
  const cup = new T3.Group();
  const glass = new T3.Mesh(new T3.CylinderGeometry(0.038, 0.031, 0.095, 28, 1, true), new T3.MeshToonMaterial({ color: 0xd8f6fb, gradientMap: grad, transparent: true, opacity: 0.5, side: T3.DoubleSide, depthWrite: false })); cup.add(glass);
  const water = new T3.Mesh(new T3.CylinderGeometry(0.034, 0.029, 0.062, 28), flat(0x4cc3e0)); water.position.y = -0.014; cup.add(water);
  for (const [y, r] of [[0.047, 0.038], [-0.047, 0.031]]) { const t = new T3.Mesh(new T3.TorusGeometry(r, 0.0038, 8, 32), flat(0x2d3142)); t.rotation.x = Math.PI / 2; t.position.y = y; cup.add(t); }
  return cup;
}
function makeTable(color = 0xc98f62) {
  const g = new T3.Group();
  at(box(0.66, 0.04, 0.34, color), 0, 0.42, 0, g);
  for (const sx of [-1, 1]) at(box(0.04, 0.42, 0.28, 0xffffff), sx * 0.28, 0.21, 0, g);
  // tigela, frutas, pão e copo
  at(cyl(0.07, 0.045, 0.045, 0x8edce6), -0.16, 0.463, 0.04, g);
  at(M(ell(0.033, 0.033, 0.033), toon(0xf0677a), 0.0025), 0.02, 0.475, 0.06, g);
  at(M(ell(0.06, 0.028, 0.035), toon(0xe0a45a), 0.0025), 0.17, 0.468, 0.03, g);
  const c = makeCup(); c.position.set(0.26, 0.49, 0.05); g.add(c);
  return g;
}
const BUILD = {
  flavia: () => makeFlavia(),
  mae: o => makeParent(Object.assign({ role: 'mom' }, o)),
  pai: o => makeParent(Object.assign({ role: 'dad' }, o)),
  crianca: o => { const k = makeKid(o || {}); if (o && o.olhosVermelhos) for (const e of k.head.eyes) e.open.children[0].material.color.set(0xffa3a3); if (o && o.marca) for (const [ang, y, r] of [[0.3, -0.028, 0.013], [1.4, -0.05, 0.011], [2.6, -0.035, 0.012], [3.8, -0.062, 0.01], [5.0, -0.045, 0.012], [0.9, -0.075, 0.009], [4.4, -0.02, 0.009], [2.0, -0.08, 0.009]]) { const m = new T3.Mesh(ell(r, r * 1.25, r), flat(0xd9483b)); m.position.set(Math.cos(ang) * 0.022, y, Math.sin(ang) * 0.022); k.arms[1].el.add(m); } for (const a of (o && o.acc) || []) ({ helmet: addHelmet, cap: addCap, glasses: addGlasses, backpack: addBackpack })[a](k, o && o.accColor); if (o && o.wristband) { const b = new T3.Mesh(new T3.TorusGeometry(0.027, 0.011, 10, 28), flat(0xf0677a)); b.rotation.x = Math.PI / 2; b.position.y = -0.004; k.arms[1].wr.add(b); } return k; },
  bebe: () => makeBabySit(),
  bebe_colo: () => makeBabyHeld(),
  cadeira: () => ({ root: makeChair() }),
  banco: () => ({ root: makeStool() }),
  mesa: () => ({ root: makeTable() }),
  cao: o => makeDog(o && o.color),
  carro: o => ({ root: makeCar(o && o.color) }),
  bike: o => makeBike(o && o.color),
  escorpiao: () => ({ root: makeScorpion() }),
  tenis: o => ({ root: makeSneaker(o && o.color) }),
  agua_viva: () => makeJelly(),
  bola: o => ({ root: makeBall(o && o.r) }),
  balde: () => ({ root: makeBucket() }),
  boia: () => ({ root: makeFloat() }),
  cama: o => makeBed(o && o.color),
  janela: () => ({ root: makeWindow() }),
  tablet: () => ({ root: makeTablet() }),
  copo: () => ({ root: makeCup() }),
  mochila: o => { const g = new T3.Group(); addBackpack({ tall: 0.1, torso: g, acc: {} }, o && o.color); return { root: g }; },
};

function gestures(sc, list, t, dur = 0.42) {
  // list: [[quando, poseDir, poseEsq], ...]
  let d = POSE[(list[0] && list[0][1]) || 'rest'], e = POSE[(list[0] && list[0][2]) || 'rest'], waveT = list[0] && list[0][1] === 'wave' ? 1 : 0;
  for (let i = 1; i < list.length; i++) {
    const k = sm(seg(t, when(list[i][0], sc), dur));
    if (k > 0) { d = mixPose(d, POSE[list[i][1] || 'rest'], k); e = mixPose(e, POSE[list[i][2] || 'rest'], k); waveT = list[i][1] === 'wave' ? k : waveT * (1 - k); }
  }
  return { d, e, waveT };
}
function adultAct(a, A, t, sc, talks) {
  const br = Math.sin(t * 2.1 + (talks ? 0 : 1.3));
  const nods = (a.nods || []).reduce((s, w) => s + nod(t, when(w, sc)), 0);
  A.torso.rotation.set(0.006 * br, (a.yaw || 0) + 0.035 * Math.sin(t * 0.9), 0.012 * Math.sin(t * 0.7));
  A.torso.scale.set(1, 1 + 0.004 * br, 1 + 0.008 * br);
  const talk = talks ? mouthAt(t) : 0;
  A.neck.rotation.set(0.025 * Math.sin(t * 1.7) + 0.018 * talk + nods * 0.14 - 0.01 + (a.lookDown || 0), 0.06 * Math.sin(t * 1.15) + (a.turn || 0), 0.038 * Math.sin(t * 0.83 + 1) + (a.tilt || 0));
  A.head.mouth(talk); A.head.blink(blinkAt(t, talks ? 0.7 : 1.9));
  A.head.browPose(a.worry || 0, (a.raise || 0) + talk * 0.25);
  const g = gestures(sc, a.gestos || [[0, 'belly', 'belly']], t);
  const wob = (p, ph) => ({ s: p.s.slice(), e: [p.e[0] + 0.04 * Math.sin(t * 3.1 + ph) * (p === POSE.rest ? 0 : 1), p.e[1]], w: p.w.slice(), i: p.i });
  const d = wob(g.d, 0), e = wob(g.e, 2);
  if (g.waveT) d.e[1] += Math.sin(t * 9) * 0.3 * g.waveT;
  applyArm(A.px, d); applyArm(A.nx, e);
  for (const l of A.legs) { l.hip.rotation.x = a.sentado ? -1.5 : 0; l.knee.rotation.x = a.sentado ? 1.45 : 0; }
}
function kidAct(a, K, t, sc) {
  const u = t - sc.t0, act = a.acao || 'parado';
  const [nx, px] = K.arms; // nx = lado -x, px = lado +x
  const set = (arm, sx, sy, sz, ex, ez = 0) => { arm.sh.rotation.set(sx, sy, sz * arm.side); arm.el.rotation.set(ex, 0, ez * arm.side); arm.wr.rotation.set(0, 0, 0); };
  let mouth = 0, eyes = blinkAt(t, a.fase ?? 0.2), worry = a.worry || 0;
  set(nx, 0.05, 0, 0.2, -0.15); set(px, 0.05, 0, 0.2 + 0.04 * Math.sin(t * 2.3), -0.15);
  for (const l of K.legs) l.rotation.set(a.sentado ? -1.5 : 0, 0, 0);
  K.neck.rotation.set(0.03 * Math.sin(t * 1.3), 0.06 * Math.sin(t * 0.9) + (a.turn || 0), 0.05 * Math.sin(t * 1.4) + (a.tilt || 0));
  K.torso.rotation.set(0, 0, 0.018 * Math.sin(t * 2));
  let dy = 0;
  if (act === 'acena') { set(px, -0.1, 0, 2.3, -0.3, 0.5 + 0.35 * Math.sin(t * 9)); mouth = 0.25; }
  if (act === 'feliz') { dy = Math.abs(Math.sin(t * 3.2)) * 0.012; mouth = 0.25 + 0.1 * Math.sin(t * 3); set(nx, -0.2, 0, 0.55, -0.5); set(px, -0.2, 0, 0.55, -0.5); }
  if (act === 'calor') { mouth = 0.3 + 0.2 * Math.abs(Math.sin(t * 4)); worry = 0.7; K.neck.rotation.x += 0.12; set(px, -0.6, -0.4, 0.55, -2.1); }
  if (act === 'chora') { mouth = 0.6 + 0.25 * Math.abs(Math.sin(t * 6)); eyes = true; worry = 1; set(nx, -1.0, 0.3, 0.3, -2.0); set(px, -1.0, -0.3, 0.3, -2.0); K.torso.rotation.z = 0.04 * Math.sin(t * 7); }
  if (act === 'tosse') { const c = Math.max(0, Math.sin(u * 4.2)) ** 6; mouth = c * 0.7; K.neck.rotation.x += 0.22 * c; K.torso.rotation.x = 0.1 * c; set(px, -0.9, -0.5, 0.25, -2.1); eyes = c > 0.4 || eyes; worry = 0.5; }
  if (act === 'coca') { worry = 0.4; set(px, -0.5, -0.7, 0.2, -1.6 + 0.3 * Math.sin(t * 13)); K.neck.rotation.z += 0.08; }
  if (act === 'coca_cabeca') { worry = 0.4; set(px, -0.35, 0, 2.55, -1.2 + 0.25 * Math.sin(t * 13), 0.9); }
  if (act === 'coca_olho') { worry = 0.6; set(px, -1.25, -0.55, 0.2, -2.25 + 0.12 * Math.sin(t * 12)); mouth = 0; }
  if (act === 'dor') { worry = 1; mouth = 0.22; set(px, -0.35, 0, 0.8, -1.0); set(nx, -0.15, 0.2, 0.18, -0.5); K.neck.rotation.x += 0.14; K.neck.rotation.z -= 0.08; }
  if (act === 'pula') { dy = Math.abs(Math.sin(t * 4.2)) * 0.09; set(nx, -0.2, 0, 2.2, -0.3); set(px, -0.2, 0, 2.2, -0.3); mouth = 0.4; }
  if (act === 'bravo') { const s = Math.sin(t * 8); set(nx, -0.3, 0, 0.9 + 0.3 * s, -1.6); set(px, -0.3, 0, 0.9 - 0.3 * s, -1.6); K.legs[0].rotation.x = -0.35 * Math.max(0, s); K.legs[1].rotation.x = -0.35 * Math.max(0, -s); worry = -1.1; mouth = 0.55 + 0.2 * s; K.neck.rotation.z += 0.07 * Math.sin(t * 4); }
  if (act === 'calmo') { set(nx, -0.25, 0.5, 0.15, -1.3); set(px, -0.25, -0.5, 0.15, -1.3); mouth = 0; }
  if (act === 'anda') { const s = Math.sin(t * 6); K.legs[0].rotation.x = 0.35 * s; K.legs[1].rotation.x = -0.35 * s; set(nx, -0.35 * s, 0, 0.2, -0.3); set(px, 0.35 * s, 0, 0.2, -0.3); dy = Math.abs(s) * 0.012; }
  if (act === 'lava') { const s = Math.sin(t * 10) * 0.09; set(nx, -0.8 + s, 0.55, 0.12, -1.0); set(px, -0.8 - s, -0.55, 0.12, -1.0); K.neck.rotation.x += 0.12; }
  if (act === 'bebe') { const k = 0.5 + 0.5 * Math.sin(u * 1.8); const d = sm(clamp(k * 1.6 - 0.3)); set(px, lerp(-0.45, -1.02, d), lerp(-0.1, -0.55, d), 0.16, lerp(-1.15, -1.95, d), lerp(0.05, 0.25, d)); K.neck.rotation.x -= 0.16 * d; if (d > 0.8) eyes = true; }
  if (act === 'dorme') { eyes = true; mouth = 0; K.neck.rotation.set(0, 0, 0.06); set(nx, 0, 0, 0.12, 0); set(px, -0.3, 0, 0.12, -0.3); }
  if (act === 'triste') { worry = 0.9; K.neck.rotation.x += 0.2; set(nx, -0.15, 0.3, 0.12, -0.9); set(px, -0.15, -0.3, 0.12, -0.9); }
  if (act === 'pare') { set(px, -1.3, 0, 0.3, -0.7); mouth = 0.15; worry = 0.4; }
  if (act === 'pulso') { set(px, -0.95, -0.25, 0.5, -0.9 - 0.05 * Math.sin(t * 2)); mouth = 0.2; }
  if (act === 'maos') { set(px, -0.2, 0, 1.3, -0.4); mouth = 0.2; }
  K.root.position.y += dy;
  K.head.mouth(mouth); K.head.blink(eyes); K.head.browPose(worry, mouth > 0.2 && worry === 0 ? 0.5 : 0);
}
function babyAct(a, B, t, sc) {
  const u = t - sc.t0, act = a.acao || 'parado';
  let mouth = 0, eyes = blinkAt(t, 0.4), worry = 0, cry = 0;
  B.neck.rotation.set(0.05 + 0.02 * Math.sin(t * 1.6), 0.07 * Math.sin(t * 1.1), 0.04 * Math.sin(t * 0.9));
  if (act === 'chora') { cry = 1; eyes = true; mouth = 0.55 + 0.2 * Math.abs(Math.sin(t * 5)); worry = 1; }
  if (act === 'feliz') { mouth = 0.3; }
  if (act === 'sono') { B.neck.rotation.x += 0.2; B.neck.rotation.z += 0.14; eyes = true; }
  if (act === 'alerta') { worry = 0.6; mouth = 0.18; }
  B.head.mouth(mouth); B.head.blink(eyes); B.head.browPose(worry, 0);
  const w = act === 'feliz' ? 0.4 * Math.sin(t * 6) : 0;
  B.arms[0].rotation.set(-0.35 - 0.7 * cry - w, 0, -0.55 - 0.2 * cry); B.arms[1].rotation.set(-0.35 - 0.7 * cry + w, 0, 0.55 + 0.2 * cry);
}
function actOne(a, inst, t, sc) {
  const o = inst.o, r = o.root;
  const base = a.pos || [0, 0, 0];
  r.position.set(base[0], base[1], base[2]);
  r.rotation.set((a.rot || [0, 0, 0])[0], (a.rot || [0, 0, 0])[1], (a.rot || [0, 0, 0])[2]);
  r.scale.setScalar(a.escala || 1);
  if (a.entra) { const [dx, dur] = a.entra; const k = 1 - eo(seg(t, sc.t0 + 0.1, dur || 0.6)); r.position.x += dx * k; }
  if (a.tipo === 'flavia') adultAct(a, o, t, sc, true);
  else if (a.tipo === 'mae' || a.tipo === 'pai') { adultAct(a, o, t, sc, false); if (a.sentado) r.position.y += -0.385; }
  else if (a.tipo === 'crianca') kidAct(a, o, t, sc);
  else if (a.tipo === 'bebe') babyAct(a, o, t, sc);
  else if (a.tipo === 'bebe_colo') { const rock = Math.sin(t * 1.9) * 0.035; r.position.x += rock * 0.2; r.position.y += 0.006 * Math.sin(t * 3.8); r.rotation.z += rock; o.head.blink(a.acordado ? blinkAt(t, 0.3) : true); o.head.mouth(a.acordado ? 0.2 : 0); }
  else if (a.tipo === 'cao') { o.tail.rotation.z = Math.sin(t * (a.acao === 'bravo' ? 4 : 9)) * 0.4; o.head.rotation.set(a.acao === 'bravo' ? 0.18 : 0.04 * Math.sin(t * 2), a.turn || 0.05 * Math.sin(t * 1.3), 0.1 * Math.sin(t * 0.8)); o.tongue.scale.y = 1 + 0.2 * Math.sin(t * 7); }
  else if (a.tipo === 'agua_viva') o.update(t);
  else if (a.tipo === 'bike') o.wheels.forEach(w => w.rotation.z = a.gira ? -t * 4 : 0);
  if (a.semPernas && o.legs) o.legs.forEach(l => l.visible = false);
  if (a.balanca) { r.position.y += a.balanca * Math.sin(t * 2.4); r.rotation.z += a.balanca * 2 * Math.sin(t * 1.7); }
  if (a.treme) r.position.x += a.treme * Math.sin(t * 17);
}

// ---------------- câmeras ----------------
const CAMS = {
  doutora: { a: [0.05, 1.4, 3.05], b: [-0.02, 1.4, 2.8], look: [0, 1.385, 0] },
  doutora_perto: { a: [-0.04, 1.4, 2.7], b: [0.02, 1.4, 2.55], look: [0, 1.37, 0] },
  final: { a: [0, 1.38, 3.45], b: [0, 1.38, 3.25], look: [0, 1.33, 0] },
  colo: { a: [-0.22, 1.16, 2.85], b: [-0.06, 1.16, 2.6], look: [0, 0.965, 0] },
  dupla: { a: [0.03, 1.4, 4.05], b: [0.02, 1.4, 3.8], look: [0.01, 1.27, 0] },
  familia: { a: [-0.05, 1.2, 4.3], b: [0.03, 1.2, 4.05], look: [0, 1.08, 0] },
  crianca: { a: [-0.08, 0.82, 3.15], b: [0.04, 0.8, 2.92], look: [0, 0.66, 0] },
  escolar: { a: [0.08, 0.95, 3.55], b: [-0.03, 0.93, 3.3], look: [0, 0.76, 0] },
  rosto: { a: [0, 0.82, 1.95], b: [0, 0.82, 1.78], look: [0, 0.75, 0] },
  bebe: { a: [-0.1, 0.55, 2.5], b: [0.1, 0.55, 2.32], look: [0, 0.225, 0.1] },
  chao: { a: [0.12, 0.85, 1.75], b: [-0.05, 0.8, 1.55], look: [0, 0.06, 0] },
  cama: { a: [0.1, 1.05, 3.3], b: [-0.05, 1.0, 3.05], look: [0, 0.55, 0] },
  carro: { a: [0.15, 0.95, 4.6], b: [-0.05, 0.95, 4.3], look: [0, 0.62, 0] },
  lista: { a: [0, 1.75, 3.75], b: [0, 1.74, 3.6], look: [0, 1.75, 0] },
  lista_crianca: { a: [0, 1.25, 3.6], b: [0, 1.24, 3.45], look: [0, 1.24, 0] },
  crianca_inteira: { a: [0, 0.78, 3.65], b: [0.02, 0.74, 3.4], look: [0, 0.46, 0] },
  colo_pe: { a: [-0.2, 1.3, 2.75], b: [-0.05, 1.3, 2.55], look: [0, 1.2, 0] },
  cao: { a: [-0.08, 0.5, 2.45], b: [0.05, 0.48, 2.25], look: [0, 0.34, 0] },
  mar: { a: [0, 0.95, 2.7], b: [0, 0.92, 2.5], look: [0, 0.82, 0] },
};
function camAt(pos, look, fov = 30) { cam.fov = fov; cam.position.set(...pos); cam.lookAt(...look); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function proj(v) { const p = v.clone().project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; }
const CUR = {}; // ator da cena atual, por id
function partPos(ref) {
  // ref: "ator.parte" ou [x, y] na tela
  if (Array.isArray(ref)) return ref;
  const [id, part] = ref.split('.'); const inst = CUR[id]; if (!inst) { MISSING.push('ator ' + ref); return [540, 960]; }
  const o = inst.o; o.root.updateMatrixWorld(true);
  const local = (obj, x, y, z) => proj(obj.localToWorld(new T3.Vector3(x, y, z)));
  const h = o.head && o.head.g;
  const map = { topo: [0, 0.11, 0.03], testa: [0, 0.07, 0.11], olho: [0.045, -0.006, 0.115], nariz: [0, -0.03, 0.125], boca: [-0.01, -0.062, 0.115], bochecha: [0.07, -0.035, 0.1], orelha: [0.125, -0.006, 0], cabeca: [0, 0.03, 0.12], cabelo: [-0.05, 0.12, 0.06], olho_e: [-0.045, -0.006, 0.115], bochecha_e: [-0.07, -0.035, 0.1], orelha_e: [-0.125, -0.006, 0], testa_e: [-0.03, 0.07, 0.11] };
  if (map[part] && h) return local(h, ...map[part]);
  if (part === 'barriga') return local(o.torso || o.body, 0, 0.08, 0.09);
  if (part === 'fralda') return proj(o.root.localToWorld(new T3.Vector3(-0.03, 0.06, 0.12)));
  if (part === 'costas') return local(o.torso, -0.09, 0.15, -0.12);
  if (part === 'mao') return local(o.arms ? o.arms[1].wr || o.arms[1] : o.px.wr, 0, -0.03, 0.02);
  if (part === 'mao_e') return local(o.arms ? o.arms[0].wr || o.arms[0] : o.nx.wr, 0, -0.03, 0.02);
  if (part === 'braco') return local(o.arms ? (o.arms[1].el || o.arms[1]) : o.px.el, 0, -0.03, 0.02);
  if (part === 'perna') return local(o.legs ? o.legs[1] : o.root, 0, -0.18, 0.05);
  if (part === 'pe') return local(o.legs ? o.legs[1] : o.root, 0, -0.32 - (o.tall || 0), 0.07);
  return proj(o.root.getWorldPosition(new T3.Vector3()));
}

// ---------------- camadas 2D ----------------
const NAVY_C = '#2d3142', AQUA_C = '#8edce6', PINK_C = '#f5a5c7', PINK_D = '#e8689f', YEL = '#ffd166';
const font = (w, s) => `${w} ${s}px Poppins`;
function rr(x, y, w, h, r) { cx.beginPath(); cx.roundRect(x, y, w, h, r); }
function card(x, y, w, h, r, fill, stroke, lw = 0, shadow = true) {
  cx.save(); if (shadow) { cx.shadowColor = 'rgba(45,30,50,.22)'; cx.shadowBlur = 24; cx.shadowOffsetY = 10; }
  rr(x, y, w, h, r); cx.fillStyle = fill; cx.fill(); cx.restore();
  if (lw) { rr(x, y, w, h, r); cx.lineWidth = lw; cx.strokeStyle = stroke; cx.stroke(); }
}
function popped(t, t0, x, y, fn, d = 0.42) {
  if (t < t0) return; const k = t0 <= 0 ? 1 : seg(t, t0, d), s = 0.55 + 0.45 * back(k);
  cx.save(); cx.globalAlpha *= clamp(k * 2.5); cx.translate(x, y); cx.scale(s, s); fn(); cx.restore();
}
const STYLES = { branca: ['#ffffff', AQUA_C, NAVY_C], rosa: [PINK_D, '#ffffff', '#ffffff'], contorno: ['#ffffff', PINK_C, NAVY_C], navy: [NAVY_C, YEL, '#ffffff'], amarela: [YEL, '#ffffff', NAVY_C], vermelha: ['#d9483b', '#ffffff', '#ffffff'], verde: ['#3e9b6b', '#ffffff', '#ffffff'] };
function plate(t, t0, x, y, lines, o = {}) {
  popped(t, t0, x, y, () => {
    let pad = o.pad ?? 40, is = o.iconSize ?? 88, scale = 1;
    const icon = o.icon ? IMG[o.icon] : null;
    const measure = () => { let tw = 0; for (const l of lines) { cx.font = font(l[1], l[2] * scale); tw = Math.max(tw, cx.measureText(l[0]).width); } return tw; };
    let tw = measure(); const extra = pad * 2 + (icon ? is + 22 : 0); const max = o.maxW ?? 1000;
    if (tw + extra > max) { scale = (max - extra) / tw; tw = measure(); }
    const th = lines.reduce((a, l) => a + l[2] * scale * 1.22, 0);
    const w = tw + extra, h = Math.max(th, icon ? is : 0) + (o.vpad ?? 26) * 2;
    const st = STYLES[o.style || 'branca'];
    card(-w / 2, -h / 2, w, h, o.r ?? 34, st[0], st[1], o.lw ?? 6);
    let tx = -w / 2 + pad; if (icon) { cx.drawImage(icon, tx, -is / 2, is, is); tx += is + 22; }
    let yy = -th / 2; cx.textBaseline = 'middle'; cx.textAlign = icon ? 'left' : 'center';
    for (const l of lines) { const sz = l[2] * scale; cx.font = font(l[1], sz); cx.fillStyle = l[3] || st[2]; cx.fillText(l[0], icon ? tx : 0, yy + sz * 0.63); yy += sz * 1.22; }
  });
}
function bigTitle(t, t0, y, text, size, color, stroke = NAVY_C) {
  popped(t, t0, W / 2, y, () => {
    cx.font = font(800, size); let w = cx.measureText(text).width; const s = w > 960 ? size * 960 / w : size;
    cx.font = font(800, s); cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineJoin = 'round'; cx.lineWidth = s * 0.2; cx.strokeStyle = stroke; cx.strokeText(text, 0, 0); cx.fillStyle = color; cx.fillText(text, 0, 0);
  });
}
function leader(t, t0, from, to) {
  if (t < t0) return; const k = eo(seg(t, t0, 0.3));
  cx.save(); cx.strokeStyle = NAVY_C; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(to[0], to[1]); cx.lineTo(lerp(to[0], from[0], k), lerp(to[1], from[1], k)); cx.stroke();
  cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(to[0], to[1], 13, 0, 7); cx.fill(); cx.stroke();
  cx.fillStyle = PINK_D; cx.beginPath(); cx.arc(to[0], to[1], 6, 0, 7); cx.fill(); cx.restore();
}
function badge(x, y, r, kind) {
  cx.save(); cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fillStyle = kind === 'no' ? '#d9483b' : kind === 'att' ? '#e39b1b' : '#3e9b6b'; cx.fill(); cx.lineWidth = 6; cx.strokeStyle = '#fff'; cx.stroke();
  cx.strokeStyle = '#fff'; cx.lineWidth = r * 0.28; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.beginPath();
  if (kind === 'no') { cx.moveTo(x - r * 0.36, y - r * 0.36); cx.lineTo(x + r * 0.36, y + r * 0.36); cx.moveTo(x + r * 0.36, y - r * 0.36); cx.lineTo(x - r * 0.36, y + r * 0.36); }
  else if (kind === 'att') { cx.moveTo(x, y - r * 0.45); cx.lineTo(x, y + r * 0.1); cx.moveTo(x, y + r * 0.42); cx.lineTo(x, y + r * 0.43); }
  else { cx.moveTo(x - r * 0.42, y + r * 0.02); cx.lineTo(x - r * 0.1, y + r * 0.34); cx.lineTo(x + r * 0.44, y - r * 0.3); }
  cx.stroke(); cx.restore();
}
// lista de cartões: itens [quando, icone, [linha1, linha2], tipo]
function listCards(t, sc, e) {
  const n = e.itens.length, h = e.h ?? (n >= 4 ? 158 : 176), gap = e.gap ?? 22; let y = e.y ?? 330;
  for (let i = 0; i < n; i++) {
    const [w, icon, lines, kind] = e.itens[i]; const t0 = when(w, sc, 0.2 + i * 0.9);
    const cy = y + h / 2; y += h + gap;
    if (t < t0) continue;
    const k = eo(seg(t, t0, 0.35)), dx = (1 - back(seg(t, t0, 0.4))) * (i % 2 ? 260 : -260);
    cx.save(); cx.globalAlpha = clamp(k * 2); cx.translate(W / 2 + dx, cy);
    card(-490, -h / 2, 980, h, 40, '#ffffff', kind === 'no' ? '#f0b1aa' : kind === 'att' ? '#f5d08a' : AQUA_C, 7);
    cx.beginPath(); cx.arc(-490 + 96, 0, h * 0.37, 0, 7); cx.fillStyle = kind === 'no' ? '#fde5e3' : '#e3f6f9'; cx.fill();
    if (IMG[icon]) cx.drawImage(IMG[icon], -490 + 96 - h * 0.27, -h * 0.27, h * 0.54, h * 0.54);
    cx.textAlign = 'left'; cx.textBaseline = 'middle'; cx.fillStyle = NAVY_C;
    const max = 980 - 190 - (kind ? 140 : 40);
    let sz = lines.length > 1 ? 45 : 52; for (const l of lines) { cx.font = font(800, sz); const wd = cx.measureText(l).width; if (wd > max) sz *= max / wd; }
    lines.forEach((l, li) => { cx.font = font(li === 0 ? 800 : 600, li === 0 ? sz : sz * 0.86); cx.fillText(l, -490 + 190, (li - (lines.length - 1) / 2) * sz * 1.18 + 3); });
    if (kind) badge(490 - 76, 0, 40, kind);
    cx.restore();
  }
}
function floatIcons(t, t0, e) {
  if (t < t0) return; const [x, y] = partPos(e.alvo || [e.x, e.y]);
  const n = e.n || 5, a = seg(t, t0, 0.4);
  for (let i = 0; i < n; i++) {
    const p = ((t * (e.vel || 0.45) + i / n) % 1), sz = (e.size || 52) * (0.75 + (i % 3) * 0.2);
    cx.save(); cx.globalAlpha = Math.sin(p * Math.PI) * a;
    const dx = (e.dx || 0) + (i % 2 ? 1 : -1) * (e.raio || 120) * (0.45 + 0.55 * ((i * 0.37) % 1)) + Math.sin(p * 6 + i) * 14;
    const dy = e.cai ? p * (e.alt || 180) - 40 : -p * (e.alt || 220);
    cx.drawImage(IMG[e.nome], x + dx - sz / 2, y + (e.dy || 0) + dy - sz / 2, sz, sz); cx.restore();
  }
}
function overlayItem(e, t, sc) {
  const t0 = e.t === 0 && sc.i === 0 ? 0 : when(e.t, sc, 0.2);
  const t1 = e.ate !== undefined ? when(e.ate, sc) : Infinity; if (t >= t1) return;
  if (e.tipo === 'titulo') return bigTitle(t, t0, e.y ?? 395, e.txt, e.size ?? 118, e.cor ?? YEL, e.borda ?? NAVY_C);
  if (e.tipo === 'grande') return bigTitle(t, t0, e.y ?? 1100, e.txt, e.size ?? 118, '#fff', PINK_D);
  if (e.tipo === 'placa') { const lines = e.txt.map((l, i) => [l, e.peso ?? 800, e.size ?? (i ? 44 : 52)]); return plate(t, t0, e.x ?? W / 2, e.y ?? 515, lines, { style: e.estilo, icon: e.icone, iconSize: e.iconSize ?? 90 }); }
  if (e.tipo === 'rotulo') { const pos = e.pos; if (e.alvo) leader(t, t0, pos, partPos(e.alvo)); return plate(t, t0, pos[0], pos[1], e.txt.map(l => [l, 800, e.size ?? 40]), { style: e.estilo || 'contorno', icon: e.icone, iconSize: 72, pad: 24, vpad: 18, maxW: 520 }); }
  if (e.tipo === 'icone') return popped(t, t0, e.x, e.y + (e.flutua ? Math.sin(t * 2.4) * 12 : 0), () => cx.drawImage(IMG[e.nome], -e.size / 2, -e.size / 2, e.size, e.size));
  if (e.tipo === 'flutua') return floatIcons(t, t0, e);
  if (e.tipo === 'lista') return listCards(t, sc, e);
  if (e.tipo === 'termometro') return popped(t, t0, e.x, e.y, () => {
    const k = sm(seg(t, t0 + 0.2, e.dur || 4)), hh = 420;
    card(-52, -hh / 2 - 30, 104, hh + 130, 52, '#fff', '#f0b1aa', 7);
    card(-18, -hh / 2, 36, hh, 18, '#e7ebf0', null, 0, false);
    cx.beginPath(); cx.arc(0, hh / 2 + 30, 40, 0, 7); cx.fillStyle = '#e94f5b'; cx.fill();
    const fh = 70 + (hh - 80) * k; card(-12, hh / 2 - fh + 20, 24, fh, 12, '#e94f5b', null, 0, false);
    cx.strokeStyle = NAVY_C; cx.lineWidth = 4; for (let i = 0; i < 7; i++) { cx.beginPath(); cx.moveTo(24, -hh / 2 + 40 + i * 52); cx.lineTo(40, -hh / 2 + 40 + i * 52); cx.stroke(); }
  });
  if (e.tipo === 'trilha') return popped(t, t0, e.x, e.y, () => {
    card(-360, -330, 720, 660, 56, '#fff4d9', '#fff', 9);
    cx.fillStyle = '#e9b492'; cx.strokeStyle = '#c98a68'; cx.lineWidth = 7;
    cx.beginPath(); cx.moveTo(-110, -120); cx.bezierCurveTo(-60, -200, 150, -190, 165, -70); cx.bezierCurveTo(178, 40, 80, 80, 85, 160); cx.bezierCurveTo(95, 300, -115, 300, -115, 165); cx.bezierCurveTo(-115, 60, -175, -30, -110, -120); cx.closePath(); cx.fill(); cx.stroke();
    for (const [x, y, r] of [[-110, -210, 48], [-25, -240, 37], [45, -232, 33], [108, -212, 30], [160, -176, 27]]) { cx.beginPath(); cx.ellipse(x, y, r * 0.86, r, 0, 0, 7); cx.fill(); cx.stroke(); }
    const P = []; for (let i = 0; i <= 160; i++) { const u = i / 160; P.push([-55 + 120 * Math.sin(u * 7.2) * (0.35 + 0.65 * u) + 10 * Math.sin(u * 31), 215 - 330 * u + 22 * Math.sin(u * 17)]); }
    const k = seg(t, t0 + 0.2, e.dur || 3.5), n = Math.max(2, Math.round(k * 160));
    cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.beginPath(); cx.moveTo(...P[0]); for (let i = 1; i < n; i++) cx.lineTo(...P[i]); cx.strokeStyle = '#d9483b'; cx.lineWidth = 17; cx.stroke(); cx.strokeStyle = '#ff8a7f'; cx.lineWidth = 6; cx.stroke();
    const h = P[Math.min(n - 1, 160)]; cx.beginPath(); cx.arc(h[0], h[1], 17 + 3 * Math.sin(t * 8), 0, 7); cx.fillStyle = '#b3261e'; cx.fill();
  });
  if (e.tipo === 'mancha') return popped(t, t0, e.x ?? 540, e.y ?? 640, () => {
    card(-330, -170, 660, 340, 60, '#e9b492', '#fff', 9);
    cx.save(); cx.beginPath(); cx.roundRect(-330, -170, 660, 340, 60); cx.clip();
    for (const [x, y, rx, ry, c] of [[-90, -10, 120, 84, '#f6d9c3'], [150, 62, 56, 40, '#d98f7e']]) { cx.beginPath(); cx.ellipse(x, y, rx, ry, -0.3, 0, 7); cx.fillStyle = c; cx.fill(); cx.setLineDash([10, 12]); cx.lineWidth = 5; cx.strokeStyle = 'rgba(45,49,66,.55)'; cx.stroke(); cx.setLineDash([]); }
    cx.restore(); cx.drawImage(IMG['magnifying-glass-tilted-left'], 110, -150, 190, 190);
  });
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
function buildChunks() {
  CHUNKS = [];
  for (const s of T.sent) {
    let cur = [];
    const flush = () => { if (cur.length) CHUNKS.push({ words: cur, t0: cur[0][1] }); cur = []; };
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
function finalOverlay(t, sc) {
  popped(t, sc.t0 + 0.12, W / 2, 300, () => {
    const lw = 600, ih = lw * IMG.logo.height / IMG.logo.width;
    card(-lw / 2 - 40, -ih / 2 - 34, lw + 80, ih + 110, 40, '#fff', AQUA_C, 7);
    cx.drawImage(IMG.logo, -lw / 2, -ih / 2 - 10, lw, ih);
    cx.font = font(700, 36); cx.fillStyle = NAVY_C; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('CRM-MG 62325 · RQE 37384', 0, ih / 2 + 40);
  });
  const c = when('curta', sc, 0.1), co = when('compartilhe', sc, 0.7), si = when('siga', sc, 1.4);
  [[c, 'red-heart', 'Curta', 260], [co, 'plane', 'Compartilhe', 540], [si, 'plus', 'Siga', 820]].forEach(([t0, ic, label, x]) => popped(t, t0, x, 1215, () => {
    cx.save(); cx.shadowColor = 'rgba(45,30,50,.25)'; cx.shadowBlur = 20; cx.shadowOffsetY = 8; cx.beginPath(); cx.arc(0, 0, 70, 0, 7); cx.fillStyle = '#fff'; cx.fill(); cx.restore();
    cx.lineWidth = 7; cx.strokeStyle = PINK_C; cx.beginPath(); cx.arc(0, 0, 70, 0, 7); cx.stroke();
    if (ic === 'plane') { cx.lineJoin = 'round'; cx.lineWidth = 8; cx.strokeStyle = NAVY_C; cx.fillStyle = AQUA_C; cx.beginPath(); cx.moveTo(-36, -26); cx.lineTo(38, -30); cx.lineTo(2, 36); cx.lineTo(-8, 4); cx.closePath(); cx.fill(); cx.stroke(); cx.beginPath(); cx.moveTo(-8, 4); cx.lineTo(38, -30); cx.stroke(); }
    else cx.drawImage(IMG[ic], -40, -40, 80, 80);
    cx.font = font(800, 36); cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineJoin = 'round'; cx.lineWidth = 9; cx.strokeStyle = NAVY_C; cx.strokeText(label, 0, 112); cx.fillStyle = '#fff'; cx.fillText(label, 0, 112);
  }));
  plate(t, c, W / 2, 1668, [['Curta, compartilhe e siga', 800, 44, '#fff'], ['@pediatraflavia para mais dicas', 800, 44, '#fff']], { style: 'rosa' });
}
const FINAL_SCENE = { cam: 'final', bg: 'room', atores: [{ tipo: 'flavia', rot: [0, 0.05, 0], gestos: [[0, 'belly', 'belly'], ['siga-0.2', 'wave', 'belly']], nods: ['curta', 'compartilhe'], raise: 0.5 }] };

function scenesList() { return SPEC.cenas.map(c => c.tipo === 'final' ? Object.assign({}, FINAL_SCENE, c) : c); }
let SCENES;
function renderScene(t, sc) {
  const S = SCENES[sc.i];
  for (const k in SETS) SETS[k].g.visible = false;
  const set = SETS[S.bg || 'room']; set.g.visible = true; scene.background.setHex(set.sky);
  set.update(t, S.calor ?? (SPEC.calor || 0.25));
  for (const k in ACT) ACT[k].o.root.visible = false;
  for (const k in CUR) delete CUR[k];
  const c = typeof S.cam === 'object' && !Array.isArray(S.cam) ? S.cam : CAMS[S.cam || 'doutora'];
  const k = sm(seg(t, sc.t0, sc.t1 - sc.t0));
  camAt([0, 1, 2].map(i => lerp(c.a[i], c.b[i], k)), c.look, c.fov || 30);
  for (const a of S.atores || []) { const inst = ACT[a._k]; CUR[a.id || a.tipo] = inst; inst.o.root.visible = !(a.de !== undefined && t < when(a.de, sc)) && !(a.ate !== undefined && t >= when(a.ate, sc)); actOne(a, inst, t, sc); }
  renderer.render(scene, cam);
  cx.clearRect(0, 0, W, H); cx.drawImage(renderer.domElement, 0, 0, W, H);
}
function sceneAt(t) { return T.scenes.find(s => t >= s.t0 && t < s.t1) || T.scenes[T.scenes.length - 1]; }
function drawOverlay(t, sc) {
  const S = SCENES[sc.i];
  if (S.tipo === 'final') finalOverlay(t, sc);
  else for (const e of S.overlay || []) overlayItem(e, t, sc);
}
function renderAt(t, opt = {}) {
  const sc = sceneAt(t), S = SCENES[sc.i];
  renderScene(t, sc);
  drawOverlay(t, sc);
  if (S.tipo !== 'final') header(t);
  if (!opt.clean) {
    progress(t);
    captions(t, S.capY ?? 1500);
    if (S.tipo !== 'final' && S.handle !== false) handle((S.capY ?? 1500) + 165);
  }
  for (let i = 1; i < T.scenes.length; i++) wipe(t, T.scenes[i].t0);
  return ov.toDataURL('image/jpeg', opt.q ?? 0.93).slice(23);
}
// capa (sem legenda/progresso) e story de chamada
function renderCover() { const t = Math.min(1.6, T.scenes[0].t1 - 0.4); return renderAt(t, { clean: true, q: 0.92 }); }
function renderStory() {
  const t = Math.min(1.6, T.scenes[0].t1 - 0.4); renderAt(t, { clean: true });
  plate(t, 0, W / 2, 1500, [['Reels novo no feed!', 800, 66, '#fff'], ['Corre lá para assistir', 600, 44, '#fff']], { style: 'rosa', icon: 'sparkles', iconSize: 100 });
  handle(1680);
  return ov.toDataURL('image/jpeg', 0.92).slice(23);
}

async function boot() {
  VDIR = 'videos/' + new URLSearchParams(location.search).get('v') + '/';
  SPEC = await (await fetch(VDIR + 'spec.json')).json();
  T = await (await fetch(VDIR + 'tempo.json')).json(); ENV = T.env;
  T.scenes.forEach((s, i) => s.i = i);
  SCENES = scenesList();
  for (const w of [500, 600, 700, 800]) { const f = new FontFace('Poppins', `url(f/poppins-latin-${w}-normal.woff2)`, { weight: String(w) }); await f.load(); document.fonts.add(f); }
  const names = new Set(['logo', 'red-heart', 'plus', 'sparkles', 'magnifying-glass-tilted-left']);
  for (const S of SCENES) for (const e of S.overlay || []) { if (e.icone) names.add(e.icone); if (e.nome) names.add(e.nome); if (e.tipo === 'lista') for (const it of e.itens) names.add(it[1]); }
  const load = k => new Promise(res => { const i = new Image(); i.onload = () => { IMG[k] = i; res(); }; i.onerror = () => { MISSING.push('icone ' + k); res(); }; i.src = k === 'logo' ? 'logo.png' : 'ic/' + k + '.svg'; });
  await Promise.all([...names].map(load));
  ov = document.createElement('canvas'); ov.width = W; ov.height = H; cx = ov.getContext('2d');
  const Q = new URLSearchParams(location.search);
  renderer = new T3.WebGLRenderer({ antialias: Q.get('aa') !== '0', preserveDrawingBuffer: true }); renderer.setPixelRatio(+(Q.get('pr') || 0.8)); renderer.setSize(W, H);
  scene = new T3.Scene(); scene.background = new T3.Color(0xf7ece1);
  scene.add(new T3.AmbientLight(0xffffff, 0.56));
  const d = new T3.DirectionalLight(0xfff0e2, 0.53); d.position.set(0.8, 1.1, 1.0); scene.add(d);
  cam = new T3.PerspectiveCamera(30, W / H, 0.1, 30);
  for (const S of SCENES) {
    const bg = S.bg || 'room'; if (!SETS[bg]) { SETS[bg] = makeSet(bg); scene.add(SETS[bg].g); }
    for (const a of S.atores || []) { a._k = (a.id || a.tipo) + '|' + a.tipo + '|' + JSON.stringify(a.opts || {}); if (!ACT[a._k]) { const o = BUILD[a.tipo](a.opts); ACT[a._k] = { o }; scene.add(o.root); } }
  }
  buildChunks();
  for (const S of SCENES) if (typeof S.cam === 'string' && !CAMS[S.cam]) MISSING.push('camera ' + S.cam);
  // confere todos os gatilhos de palavra
  cam.position.set(0, 1.4, 3); cam.updateMatrixWorld();
  for (const sc of T.scenes) { const S = SCENES[sc.i]; for (const e of S.overlay || []) { if (e.t !== undefined) when(e.t, sc); if (e.itens) for (const it of e.itens) when(it[0], sc); } for (const a of S.atores || []) { for (const g of (a.gestos || []).slice(1)) when(g[0], sc); for (const n of a.nods || []) when(n, sc); } }
  window.MISSING = MISSING; window.renderAt = renderAt; window.renderCover = renderCover; window.renderStory = renderStory; window.DUR = T.dur; window.ready = true;
}
boot().catch(e => { console.error(e.stack || e); window.bootError = String(e.stack || e); });
