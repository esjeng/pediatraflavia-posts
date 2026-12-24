// Variações de personagens e objetos para a série de janeiro (mesmo estilo toon).
const lathePts = a => a.map(p => p.slice());
function hairShort(color) { return () => { const g = new T3.Group(); at(hairCap(0.124, 0.149, 0.126, color, '0.70 - 0.22*n.x*n.x + 0.06*n.x'), 0, 0.01, -0.005, g); return g; }; }
function hairLong(color) { return () => { const g = new T3.Group(); at(hairCap(0.129, 0.154, 0.131, color, '0.66 - 0.46*n.x*n.x - 0.08*n.x'), 0, 0.009, -0.006, g); at(M(ell(0.128, 0.2, 0.055), toon(color), 0.0028), 0, -0.085, -0.085, g); for (const sx of [-1, 1]) at(M(ell(0.028, 0.13, 0.035), toon(color), 0.0026), sx * 0.115, -0.09, -0.02, g); return g; }; }
function hairCurly(color) { return () => { const g = new T3.Group(); at(hairCap(0.128, 0.153, 0.13, color, '0.68 - 0.4*n.x*n.x'), 0, 0.01, -0.006, g); const r = mulberry(11); for (let i = 0; i < 46; i++) { const a = r() * 6.28, y = -0.1 + r() * 0.27; const rad = 0.125 * (y > 0.1 ? 0.7 : 1); const z = Math.sin(a) * rad * 0.8 - 0.03, x = Math.cos(a) * rad; if (z > 0.02 && y < 0.1) continue; at(M(ell(0.034, 0.034, 0.034), toon(color), 0.0024), x, y, z, g); } return g; }; }
function hairBun(color) { return () => { const g = new T3.Group(); at(hairCap(0.127, 0.152, 0.129, color, '0.66 - 0.5*n.x*n.x - 0.1*n.x'), 0, 0.01, -0.006, g); at(M(ell(0.062, 0.058, 0.055), toon(color), 0.0028), 0, 0.12, -0.092, g); return g; }; }
const HAIR = { short: hairShort, long: hairLong, curly: hairCurly, bun: hairBun };
function makeParent(o = {}) {
  const dad = o.role === 'dad';
  const top = o.top ?? (dad ? 0x5aa9e6 : 0xf2a0c2), skin = o.skin ?? (dad ? 0xd99a74 : 0xe9b18c);
  const c = makeAdult({
    hipY: 0.86, shx: dad ? 0.19 : 0.163, shy: 1.228, sleeve: top, foreSleeve: SKIN, top, pants: o.pants ?? (dad ? 0x4a5568 : 0x3f4a6b), shoes: dad ? 0x5b4636 : 0xf6f1ee,
    hair: HAIR[o.hair ?? (dad ? 'short' : 'bun')](o.hairColor ?? (dad ? 0x241812 : 0x2f1d16)),
    head: { rx: dad ? 0.117 : 0.113, ry: dad ? 0.14 : 0.137, rz: 0.115, skin, lip: dad ? 0xa65c56 : 0xb85661, blush: dad ? 0.15 : 0.3, browR: dad ? 0.0046 : 0.0036 },
    prof: dad ? [[0.001, 0.82], [0.135, 0.83], [0.135, 0.9], [0.13, 1.0], [0.15, 1.1], [0.17, 1.19], [0.182, 1.235], [0.168, 1.28], [0.11, 1.315], [0.052, 1.335], [0.001, 1.34]]
      : [[0.001, 0.82], [0.13, 0.83], [0.12, 0.9], [0.108, 1.0], [0.125, 1.1], [0.148, 1.19], [0.155, 1.235], [0.145, 1.28], [0.1, 1.315], [0.05, 1.335], [0.001, 1.34]],
  });
  return c;
}
// criança (pequena ou em idade escolar, com escala)
function makeKid(o = {}) {
  const root = new T3.Group(), skinC = o.skin ?? 0xedb894, skin = toon(skinC), shirt = o.shirt ?? 0xffd166, short = o.shorts ?? NAVY;
  const tall = o.school ? 0.1 : 0, legs = [];
  for (const sx of [-1, 1]) {
    const hip = new T3.Group(); hip.position.set(sx * 0.055, 0.36 + tall, 0); root.add(hip);
    hip.add(M(limb(0.052, 0.04, 0.14 + tall * 0.5), toon(short), 0.0033));
    at(M(limb(0.037, 0.03, 0.17 + tall * 0.5), skin, 0.003), 0, -0.14 - tall * 0.5, 0, hip);
    at(M(ell(0.042, 0.03, 0.068), toon(o.shoes ?? 0xf5a5c7), 0.0033), 0, -0.325 - tall, 0.025, hip);
    legs.push(hip);
  }
  const torso = new T3.Group(); torso.position.y = 0.36 + tall; root.add(torso);
  const h0 = o.school ? 1.25 : 1;
  torso.add(M(lathe([[0.001, -0.02], [0.108, -0.01], [0.102, 0.07 * h0], [0.1, 0.16 * h0], [0.106, 0.22 * h0], [0.075, 0.26 * h0], [0.001, 0.275 * h0]], 0.76), toon(shirt), 0.0036));
  if (o.emblem) { const s = new T3.Mesh(new T3.CircleGeometry(0.03, 24), flat(0xffffff)); s.position.set(0, 0.13 * h0, 0.081); torso.add(s); }
  const arms = [];
  for (const sx of [-1, 1]) {
    const sh = new T3.Group(); sh.position.set(sx * 0.108, 0.215 * h0, 0); torso.add(sh);
    sh.add(M(ell(0.036, 0.034, 0.034), toon(shirt), 0.003));
    sh.add(M(limb(0.034, 0.028, 0.115 + tall * 0.3), skin, 0.003));
    const el = new T3.Group(); el.position.y = -0.115 - tall * 0.3; sh.add(el);
    el.add(M(limb(0.028, 0.022, 0.105 + tall * 0.3), skin, 0.003));
    const wr = new T3.Group(); wr.position.y = -0.115 - tall * 0.3; el.add(wr);
    at(M(ell(0.026, 0.03, 0.021), skin, 0.0026), 0, -0.02, 0, wr);
    sh.rotation.set(0.05, 0, sx * 0.2); arms.push({ sh, el, wr, side: sx });
  }
  const neck = new T3.Group(); neck.position.set(0, 0.265 * h0, 0); torso.add(neck);
  at(M(new T3.CylinderGeometry(0.035, 0.04, 0.05, 20), skin, 0.0026), 0, 0.01, 0, neck);
  const h = makeHead({ rx: o.school ? 0.122 : 0.13, ry: 0.128, rz: o.school ? 0.116 : 0.122, chin: 0.14, eye: 1.18, eyeX: 0.045, eyeY: -0.006, browY: 0.026, mouthY: -0.062, blush: 0.4, skin: skinC, lip: 0xc0605f });
  h.g.position.set(0, 0.142, 0.004); neck.add(h.g);
  const hc = o.hairColor ?? 0x3b2418, style = o.hair ?? 'short';
  const hg = new T3.Group(); at(hairCap(0.137, 0.137, 0.131, hc, style === 'short' ? '0.60 - 0.34*n.x*n.x + 0.14*n.x' : '0.62 - 0.6*n.x*n.x'), 0, 0.007, -0.006, hg);
  if (style === 'pig') for (const sx of [-1, 1]) { at(M(ell(0.045, 0.06, 0.045), toon(hc), 0.0026), sx * 0.15, 0.02, -0.02, hg); const b = new T3.Mesh(new T3.TorusGeometry(0.024, 0.008, 8, 20), flat(o.ribbon ?? PINK)); b.position.set(sx * 0.128, 0.055, -0.01); b.rotation.y = 1.4; hg.add(b); }
  if (style === 'curly') { const r = mulberry(5); for (let i = 0; i < 40; i++) { const a = r() * 6.28, y = 0.0 + r() * 0.13, rad = 0.13 * (y > 0.08 ? 0.62 : 1); const x = Math.cos(a) * rad, z = Math.sin(a) * rad * 0.85 - 0.02; if (z > 0.04 && y < 0.095) continue; at(M(ell(0.032, 0.032, 0.032), toon(hc), 0.0022), x, y, z, hg); } }
  h.g.add(hg);
  const acc = {};
  root.add(blob(0.17, 0.11));
  return { root, torso, neck, head: h, arms, legs, acc, tall };
}
// ---------------- acessórios ----------------
function addHelmet(c, color = 0xf5a5c7) {
  const g = new T3.Group(), geo = new T3.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.46); geo.scale(0.15, 0.135, 0.15);
  g.add(M(geo, toon(color, { side: T3.DoubleSide }), 0.0035)); const rim = new T3.Mesh(new T3.TorusGeometry(0.148, 0.01, 8, 48), toon(NAVY)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.019; g.add(rim);
  const st = new T3.Mesh(tube([[0, 0.02, 0.152], [0, 0.11, 0.1], [0, 0.138, 0], [0, 0.11, -0.1], [0, 0.02, -0.152]], 0.012, 30, 8), flat(0xffffff)); g.add(st);
  g.position.set(0, 0.04, -0.004); g.rotation.x = -0.08; c.head.g.add(g); c.acc.helmet = g; return g;
}
function addCap(c, color = 0x5aa9e6) {
  const g = new T3.Group(), geo = new T3.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.42); geo.scale(0.145, 0.13, 0.142);
  g.add(M(geo, toon(color, { side: T3.DoubleSide }), 0.0032)); const brim = M(ell(0.082, 0.008, 0.075), toon(color), 0.0028); brim.position.set(0, 0.045, 0.13); brim.rotation.x = 0.12; g.add(brim);
  g.position.set(0, 0.035, -0.004); c.head.g.add(g); c.acc.cap = g; return g;
}
function addGlasses(c) {
  const g = new T3.Group(), s = c.head.s;
  for (const sx of [-1, 1]) { const r = new T3.Mesh(new T3.TorusGeometry(0.03 * s, 0.0045 * s, 10, 32), flat(0x5b3fa0)); r.position.set(sx * 0.045 * s, -0.006 * s, c.head.fz(sx * 0.045 * s, -0.006 * s) + 0.016); r.rotation.y = sx * 0.22; g.add(r); }
  g.add(new T3.Mesh(tube([[-0.016 * s, 0.002 * s, c.head.fz(0, 0) + 0.014], [0, 0.009 * s, c.head.fz(0, 0) + 0.02], [0.016 * s, 0.002 * s, c.head.fz(0, 0) + 0.014]], 0.0035 * s, 8, 6), flat(0x5b3fa0)));
  c.head.g.add(g); c.acc.glasses = g; return g;
}
function addBackpack(c, color = 0x5aa9e6) {
  const g = new T3.Group(), k = c.tall ? 1.15 : 1;
  const bag = M(ell(0.125 * k, 0.15 * k, 0.085 * k), toon(color), 0.0036); bag.position.set(0, 0.13 * k, -0.11); g.add(bag);
  at(M(ell(0.085 * k, 0.07 * k, 0.04), toon(0xffd166), 0.003), 0, 0.08 * k, -0.19, g);
  for (const sx of [-1, 1]) g.add(M(tube([[sx * 0.06, 0.23 * k, -0.07], [sx * 0.068, 0.265 * k, 0.02], [sx * 0.066, 0.17 * k, 0.083], [sx * 0.085, 0.06 * k, 0.07], [sx * 0.11, 0.05 * k, -0.04]], 0.012, 30, 8), toon(NAVY), 0.002));
  c.torso.add(g); c.acc.backpack = g; return g;
}
// ---------------- cachorro ----------------
function makeDog(color = 0xd9a066) {
  const root = new T3.Group(), f = toon(color), d = toon(0x8a5a37);
  at(M(ell(0.13, 0.11, 0.19), f, 0.0036), 0, 0.2, -0.02, root);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { at(M(limb(0.038, 0.03, 0.14), f, 0.003), sx * 0.075, 0.16, sz * 0.11 - 0.02, root); at(M(ell(0.038, 0.025, 0.048), toon(0xfbe3c4), 0.0028), sx * 0.075, 0.015, sz * 0.11, root); }
  const head = new T3.Group(); head.position.set(0, 0.34, 0.15); root.add(head);
  head.add(M(ell(0.11, 0.1, 0.095), f, 0.0036));
  at(M(ell(0.058, 0.045, 0.05), toon(0xfbe3c4), 0.003), 0, -0.028, 0.085, head);
  at(M(ell(0.022, 0.017, 0.016), toon(0x2a1a12), 0), 0, -0.008, 0.135, head);
  for (const sx of [-1, 1]) { at(new T3.Mesh(ell(0.014, 0.017, 0.008), flat(0x2a1a12)), sx * 0.042, 0.022, 0.09, head); at(new T3.Mesh(ell(0.005, 0.005, 0.003), flat(0xffffff)), sx * 0.038, 0.028, 0.098, head);
    const ear = M(ell(0.035, 0.075, 0.022), d, 0.0028); ear.position.set(sx * 0.11, 0.015, 0); ear.rotation.z = sx * 0.55; head.add(ear); }
  const tongue = M(ell(0.018, 0.028, 0.006), toon(0xe77f8c), 0.002); tongue.position.set(0, -0.078, 0.105); head.add(tongue);
  const tail = new T3.Group(); tail.position.set(0, 0.25, -0.19); root.add(tail);
  tail.add(M(tube([[0, 0, 0], [0, 0.06, -0.05], [0, 0.13, -0.055], [0, 0.17, -0.03]], 0.022, 20, 8), f, 0.0028));
  root.add(blob(0.2, 0.22));
  return { root, head, tail, tongue };
}
// ---------------- escorpião e tênis ----------------
function makeScorpion() {
  const g = new T3.Group(), c = toon(0xf0b93a), c2 = toon(0xd39a1f);
  at(M(ell(0.05, 0.026, 0.065), c, 0.0028), 0, 0.035, 0, g); for (let i = 1; i <= 3; i++) at(M(ell(0.04 - i * 0.006, 0.02, 0.025), c2, 0.0025), 0, 0.035, -0.055 - i * 0.026, g);
  g.add(M(tube([[0, 0.035, -0.13], [0, 0.075, -0.17], [0, 0.135, -0.16], [0, 0.165, -0.11], [0, 0.155, -0.075]], 0.013, 30, 8), c, 0.0025));
  at(M(ell(0.015, 0.015, 0.02), toon(0x3a2414), 0.002), 0, 0.15, -0.058, g);
  for (const sx of [-1, 1]) { g.add(M(tube([[sx * 0.03, 0.035, 0.04], [sx * 0.09, 0.045, 0.08], [sx * 0.085, 0.035, 0.125]], 0.011, 20, 7), c, 0.0022)); at(M(ell(0.028, 0.018, 0.036), c2, 0.0025), sx * 0.078, 0.035, 0.155, g);
    for (let i = 0; i < 4; i++) g.add(M(tube([[sx * 0.035, 0.03, 0.03 - i * 0.032], [sx * 0.085, 0.045, 0.02 - i * 0.04], [sx * 0.11, 0.004, 0.0 - i * 0.045]], 0.0055, 16, 6), c2, 0.0018));
    at(new T3.Mesh(ell(0.007, 0.007, 0.007), flat(0x2a1a12)), sx * 0.014, 0.06, 0.05, g); }
  g.add(blob(0.11, 0.13));
  return g;
}
function makeSneaker(color = 0x5aa9e6) {
  const g = new T3.Group();
  at(M(ell(0.11, 0.035, 0.22), toon(0xffffff), 0.0036), 0, 0.035, 0, g);
  at(M(ell(0.098, 0.075, 0.16), toon(color), 0.0036), 0, 0.085, -0.045, g);
  at(M(ell(0.085, 0.052, 0.1), toon(color), 0.0032), 0, 0.068, 0.09, g);
  at(M(new T3.TorusGeometry(0.052, 0.017, 10, 28), toon(NAVY), 0.0024), 0, 0.155, -0.085, g).rotation.x = Math.PI / 2 - 0.15;
  for (let i = 0; i < 3; i++) g.add(new T3.Mesh(tube([[-0.038, 0.135 - i * 0.012, -0.005 + i * 0.045], [0, 0.152 - i * 0.012, 0.0 + i * 0.045], [0.038, 0.135 - i * 0.012, -0.005 + i * 0.045]], 0.006, 12, 6), flat(0xffffff)));
  g.add(blob(0.15, 0.25));
  return g;
}
// ---------------- água-viva ----------------
function makeJelly() {
  const root = new T3.Group(), body = new T3.Group(); root.add(body);
  const geo = new T3.SphereGeometry(0.16, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.55); geo.scale(1, 0.85, 1);
  body.add(M(geo, toon(0xd9a6ee, { side: T3.DoubleSide, transparent: true, opacity: 0.9 }), 0.0036));
  for (const sx of [-1, 1]) { at(new T3.Mesh(ell(0.017, 0.021, 0.008), flat(0x3a2450)), sx * 0.052, 0.04, 0.148, body); }
  body.add(new T3.Mesh(tube([[-0.03, 0.0, 0.158], [0, -0.014, 0.162], [0.03, 0.0, 0.158]], 0.0055, 16, 6), flat(0x3a2450)));
  const tent = [];
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2; const chain = []; let parent = new T3.Group(); parent.position.set(Math.cos(a) * 0.11, -0.02, Math.sin(a) * 0.09); body.add(parent);
    for (let j = 0; j < 6; j++) { const s = new T3.Group(); s.position.y = j ? -0.052 : 0; parent.add(s); s.add(M(limb(0.013 - j * 0.0017, 0.012 - j * 0.0017, 0.056, 8), toon(i % 2 ? 0xc98be6 : 0xf0b6f2), 0.0018)); parent = s; chain.push(s); }
    tent.push(chain);
  }
  return { root, update(t) { body.position.y = 0.035 * Math.sin(t * 2.2); body.scale.set(1 + 0.05 * Math.sin(t * 4.4), 1 - 0.05 * Math.sin(t * 4.4), 1); tent.forEach((c, i) => c.forEach((s, j) => { s.rotation.z = 0.16 * Math.sin(t * 3 - j * 0.8 + i); s.rotation.x = 0.1 * Math.cos(t * 2.4 - j * 0.7 + i * 2); })); } };
}
// ---------------- carro, bicicleta, boia, bola, balde ----------------
function makeCar(color = 0xf0677a) {
  const g = new T3.Group();
  const bx = (w, h, d, c, x, y, z, th = 0.004) => at(M(new T3.BoxGeometry(w, h, d), toon(c), th), x, y, z, g);
  bx(1.18, 0.3, 0.42, color, 0, 0.3, 0);
  bx(0.13, 0.3, 0.4, color, -0.02, 0.6, -0.02); bx(0.07, 0.3, 0.4, color, -0.4, 0.6, -0.02); bx(0.07, 0.3, 0.4, color, 0.38, 0.6, -0.02);
  bx(0.86, 0.07, 0.42, color, -0.01, 0.77, -0.02);
  bx(0.85, 0.3, 0.02, 0x7fb8cf, -0.01, 0.6, -0.2, 0);
  const glass = new T3.Mesh(new T3.PlaneGeometry(0.82, 0.3), flat(0xbfe8f5, { transparent: true, opacity: 0.28, depthWrite: false })); glass.position.set(-0.01, 0.6, 0.2); g.add(glass);
  for (const x of [-0.36, 0.36]) { const w = M(new T3.CylinderGeometry(0.135, 0.135, 0.1, 32), toon(NAVY), 0.004); w.rotation.x = Math.PI / 2; w.position.set(x, 0.135, 0.19); g.add(w); const h = new T3.Mesh(new T3.CircleGeometry(0.06, 24), flat(0xdfe4ea)); h.position.set(x, 0.135, 0.245); g.add(h); }
  bx(0.06, 0.06, 0.03, 0xffd166, 0.56, 0.34, 0.2); bx(0.05, 0.06, 0.03, 0xffffff, -0.56, 0.34, 0.2);
  bx(0.09, 0.025, 0.02, NAVY, 0.1, 0.4, 0.22, 0.002);
  g.add(blob(0.72, 0.28));
  return g;
}
function makeBike(color = 0x5aa9e6) {
  const g = new T3.Group(), wheels = [];
  for (const x of [-0.24, 0.24]) { const w = new T3.Group(); w.position.set(x, 0.17, 0); g.add(w); w.add(M(new T3.TorusGeometry(0.15, 0.022, 10, 44), toon(NAVY), 0.003)); for (let i = 0; i < 6; i++) { const s = new T3.Mesh(new T3.BoxGeometry(0.29, 0.006, 0.006), flat(0x9aa3b5)); s.rotation.z = i * Math.PI / 6; w.add(s); } wheels.push(w); }
  const tb = (pts) => g.add(M(tube(pts, 0.016, 24, 8), toon(color), 0.0026));
  tb([[-0.24, 0.17, 0], [-0.07, 0.37, 0]]); tb([[-0.07, 0.37, 0], [0.17, 0.4, 0]]); tb([[-0.07, 0.37, 0], [0.02, 0.19, 0]]); tb([[0.02, 0.19, 0], [-0.24, 0.17, 0]]); tb([[0.02, 0.19, 0], [0.17, 0.4, 0]]); tb([[0.17, 0.4, 0], [0.24, 0.17, 0]]); tb([[0.17, 0.4, 0], [0.155, 0.5, 0]]); tb([[-0.07, 0.37, 0], [-0.085, 0.44, 0]]);
  at(M(ell(0.055, 0.018, 0.03), toon(NAVY), 0.0024), -0.09, 0.455, 0, g);
  g.add(M(tube([[0.12, 0.52, 0.06], [0.155, 0.505, 0], [0.12, 0.52, -0.06]], 0.012, 16, 8), toon(NAVY), 0.002));
  g.add(blob(0.42, 0.1));
  return { root: g, wheels };
}
function makeFloat() { const g = new T3.Group(); const t = M(new T3.TorusGeometry(0.15, 0.052, 14, 48), toon(0xf5a5c7), 0.0036); t.rotation.x = Math.PI / 2; g.add(t); for (let i = 0; i < 4; i++) { const b = new T3.Mesh(new T3.TorusGeometry(0.15, 0.0535, 14, 10, 0.5), toon(0xffffff)); b.rotation.x = Math.PI / 2; b.rotation.z = i * Math.PI / 2; g.add(b); } return g; }
function makeBall(r = 0.09) { const tex = canvasTex(256, 128, (c, w, h) => { ['#f0677a', '#ffffff', '#5aa9e6', '#ffffff', '#ffd166', '#ffffff'].forEach((col, i) => { c.fillStyle = col; c.fillRect(i * w / 6, 0, w / 6 + 1, h); }); }); return M(ell(r, r, r), new T3.MeshToonMaterial({ map: tex, gradientMap: grad }), 0.0035); }
function makeBucket() { const g = new T3.Group(); at(M(new T3.CylinderGeometry(0.07, 0.05, 0.11, 28), toon(0xffd166), 0.0035), 0, 0.055, 0, g); const h = new T3.Mesh(new T3.TorusGeometry(0.068, 0.008, 8, 32, Math.PI), flat(0xf0677a)); h.position.y = 0.11; g.add(h); at(M(new T3.CylinderGeometry(0.008, 0.008, 0.13, 10), toon(0xf0677a), 0.002), 0.11, 0.075, 0.02, g).rotation.z = -0.6; at(M(ell(0.028, 0.038, 0.01), toon(0xf0677a), 0.002), 0.15, 0.015, 0.02, g); return g; }
// ---------------- cama ----------------
function makeBed(color = 0x8edce6) {
  const g = new T3.Group();
  at(M(new T3.BoxGeometry(1.0, 0.14, 0.56), toon(0xc98f62), 0.004), 0, 0.14, 0, g);
  at(M(new T3.BoxGeometry(0.96, 0.1, 0.52), toon(0xffffff), 0.004), 0, 0.26, 0, g);
  at(M(new T3.BoxGeometry(0.07, 0.56, 0.6), toon(0xc98f62), 0.004), -0.53, 0.3, 0, g);
  at(M(new T3.BoxGeometry(0.06, 0.36, 0.6), toon(0xc98f62), 0.004), 0.52, 0.2, 0, g);
  at(M(ell(0.15, 0.06, 0.2), toon(0xfff3f7), 0.0036), -0.33, 0.345, 0, g);
  const blanket = M(new T3.BoxGeometry(0.62, 0.11, 0.545), toon(color), 0.004); blanket.position.set(0.17, 0.31, 0); g.add(blanket);
  at(M(new T3.BoxGeometry(0.07, 0.125, 0.55), toon(0xffffff), 0.003), -0.13, 0.31, 0, g);
  return { root: g, blanket };
}
