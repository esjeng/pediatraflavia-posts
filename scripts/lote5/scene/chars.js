// Personagens em estilo cartoon 3D (mesmo estilo dos reels da @raquetada.br): Dra. Flávia, mãe, criança e bebê.
const SKIN = 0xf3c4a2, SKIN_D = 0xe6ab88, NAVY = 0x2d3142, PINK = 0xf5a5c7, AQUA = 0x8edce6, WHITE = 0xfbf7f6, LIP = 0xc4636a;
const V3 = (x, y, z) => new T3.Vector3(x, y, z);

// ---------------- rosto ----------------
function makeHead(o) {
  const rx = o.rx, ry = o.ry, rz = o.rz, g = new T3.Group();
  const chin = y => y < 0 ? 1 - (o.chin ?? 0.27) * (y / ry) ** 2 : 1;
  const geo = new T3.SphereGeometry(1, 48, 36); geo.scale(rx, ry, rz);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), f = chin(y); p.setX(i, p.getX(i) * f); p.setZ(i, p.getZ(i) * (1 - (1 - f) * 0.35)); }
  geo.computeVertexNormals();
  g.add(M(geo, toon(o.skin ?? SKIN), o.ol ?? 0.0033));
  const fz = (x, y) => { const f = chin(y); return rz * (1 - (1 - f) * 0.35) * Math.sqrt(Math.max(1 - (x / (rx * f)) ** 2 - (y / ry) ** 2, 0.02)); };
  const s = rx / 0.118, es = (o.eye ?? 1) * s;
  const onFace = (x, y, lift) => V3(x, y, fz(x, y) + lift);
  // olhos
  const eyes = [];
  for (const sx of [-1, 1]) {
    const ex = sx * (o.eyeX ?? 0.043) * s, ey = (o.eyeY ?? 0.002) * s;
    const eg = new T3.Group(); eg.position.copy(onFace(ex, ey, -0.003 * s)); eg.rotation.y = Math.atan2(ex, fz(ex, ey)) * 0.75; g.add(eg);
    const open = new T3.Group(); eg.add(open);
    open.add(new T3.Mesh(ell(0.0205 * es, 0.0138 * es, 0.006 * es), flat(0xffffff)));
    at(new T3.Mesh(ell(0.0112 * es, 0.0128 * es, 0.0042 * es), flat(0x4a2a1a)), -sx * 0.0015 * es, 0, 0.0047 * es, open);
    at(new T3.Mesh(ell(0.0058 * es, 0.0068 * es, 0.003 * es), flat(0x140b08)), -sx * 0.0015 * es, 0, 0.0078 * es, open);
    at(new T3.Mesh(ell(0.0034 * es, 0.0034 * es, 0.002 * es), flat(0xffffff)), 0.0035 * es, 0.0045 * es, 0.0108 * es, open);
    const lash = new T3.Mesh(tube([[-0.0225 * es, 0.004 * es, 0.003 * es], [0, 0.0158 * es, 0.0085 * es], [0.0225 * es, 0.004 * es, 0.003 * es]], 0.0029 * es, 16, 6), flat(0x33201a)); open.add(lash);
    const closed = new T3.Mesh(tube([[-0.02 * es, -0.001 * es, 0.004 * es], [0, (o.happyClosed ? 0.008 : -0.008) * es, 0.008 * es], [0.02 * es, -0.001 * es, 0.004 * es]], 0.0032 * es, 16, 6), flat(0x33201a));
    closed.visible = false; eg.add(closed);
    eyes.push({ open, closed });
  }
  // sobrancelhas (grupo no centro de cada uma, para inclinar sem deslocar)
  const brows = [];
  for (const sx of [-1, 1]) {
    const bx = sx * 0.045 * s, by = (o.browY ?? 0.033) * s;
    const c = onFace(bx, by + 0.004 * s, 0.002);
    const pts = [onFace(bx - 0.022 * s, by - 0.001 * s, 0.001), onFace(bx, by + 0.006 * s, 0.003), onFace(bx + 0.022 * s, by - 0.001 * s, 0.001)].map(p => p.sub(c));
    const b = new T3.Mesh(tube(pts, (o.browR ?? 0.0036) * s, 16, 6), flat(o.brow ?? 0x5c3b28));
    const bg = new T3.Group(); bg.position.copy(c); bg.add(b); g.add(bg); brows.push({ g: bg, sx, y: c.y });
  }
  // nariz e bochechas
  at(M(ell(0.0105 * s, 0.014 * s, 0.011 * s), toon(o.skin ?? SKIN), 0), 0, -0.03 * s, fz(0, -0.03 * s) - 0.002 * s, g);
  at(new T3.Mesh(tube([[-0.011 * s, 0.002 * s, -0.003 * s], [0, -0.005 * s, 0.006 * s], [0.011 * s, 0.002 * s, -0.003 * s]], 0.0022 * s, 12, 6), flat(SKIN_D)), 0, -0.038 * s, fz(0, -0.038 * s) + 0.002 * s, g);
  for (const sx of [-1, 1]) {
    const cx = sx * 0.064 * s, cy = -0.033 * s;
    const c = new T3.Mesh(new T3.CircleGeometry(0.02 * s, 24), flat(0xf08a8a, { transparent: true, opacity: o.blush ?? 0.3, depthWrite: false }));
    c.position.copy(onFace(cx, cy, 0.0025)); c.lookAt(c.position.x + cx / (rx * rx), c.position.y + cy / (ry * ry), c.position.z + fz(cx, cy) / (rz * rz)); c.scale.y = 0.7; g.add(c);
  }
  // boca
  const my = (o.mouthY ?? -0.064) * s, mg = new T3.Group(); mg.position.copy(onFace(0, my, 0.001)); mg.rotation.x = 0.12; g.add(mg);
  const smile = new T3.Group(); mg.add(smile);
  smile.add(new T3.Mesh(tube([[-0.027 * s, 0.005 * s, -0.004 * s], [-0.012 * s, -0.005 * s, 0.002 * s], [0.012 * s, -0.005 * s, 0.002 * s], [0.027 * s, 0.005 * s, -0.004 * s]], 0.0047 * s, 24, 8), flat(o.lip ?? LIP)));
  smile.add(new T3.Mesh(tube([[-0.021 * s, 0.003 * s, -0.002 * s], [-0.007 * s, 0.0028 * s, 0.003 * s], [0, 0.0005 * s, 0.003 * s], [0.007 * s, 0.0028 * s, 0.003 * s], [0.021 * s, 0.003 * s, -0.002 * s]], 0.0032 * s, 24, 6), flat(o.lip2 ?? 0xb4545e)));
  const open = new T3.Group(); open.visible = false; mg.add(open);
  const dark = new T3.Mesh(new T3.CircleGeometry(1, 28), flat(0x5a1f28)); dark.position.z = 0.001; open.add(dark);
  const ring = new T3.Mesh(new T3.TorusGeometry(1, 0.2, 8, 32), flat(o.lip ?? LIP)); ring.position.z = 0.0015; open.add(ring);
  const teeth = new T3.Mesh(ell(0.012 * s, 0.0028 * s, 0.001 * s), flat(0xffffff)); teeth.position.z = 0.0028; open.add(teeth);
  const tongue = new T3.Mesh(ell(0.01 * s, 0.0035 * s, 0.0008 * s), flat(0xd9707c)); tongue.position.z = 0.0022; open.add(tongue);
  // orelhas
  for (const sx of [-1, 1]) at(M(ell(0.017 * s, 0.027 * s, 0.012 * s), toon(o.skin ?? SKIN), 0.0025), sx * rx * 0.985, -0.006 * s, -0.004 * s, g);
  const api = {
    g, eyes, brows, fz, s,
    blink(closed) { for (const e of eyes) { e.open.visible = !closed; e.closed.visible = closed; } },
    mouth(v) {
      const isOpen = v > 0.1; smile.visible = !isOpen; open.visible = isOpen;
      if (isOpen) {
        const w = (0.0195 - 0.003 * v) * s, h = (0.0028 + 0.0105 * v) * s;
        dark.scale.set(w, h, 1); ring.scale.set(w, h, 0.012 * s);
        teeth.visible = v > 0.3; teeth.position.y = h * 0.66; teeth.scale.set(w / (0.0195 * s), 1, 1);
        tongue.visible = v > 0.45; tongue.position.y = -h * 0.55;
      }
    },
    browPose(worry, raise) { for (const b of brows) { b.g.position.y = b.y + (raise * 0.007 + worry * 0.004) * s; b.g.rotation.z = -b.sx * worry * 0.28; } },
  };
  return api;
}

// ---------------- cabelo da Dra. Flávia (longo, ondulado, com mechas) ----------------
function hairCap(rx, ry, rz, color, hl, ol = 0.0028) {
  const geo = new T3.SphereGeometry(1, 56, 40); geo.scale(rx, ry, rz);
  const clip = `{ vec3 n = vObj / vec3(${rx.toFixed(4)}, ${ry.toFixed(4)}, ${rz.toFixed(4)}); if (n.z > 0.14 && n.y < ${hl}) discard; if (n.y < -0.42 && n.z > -0.3) discard; }`;
  const patchMat = (m, key) => {
    m.onBeforeCompile = s => {
      s.vertexShader = 'varying vec3 vObj;\n' + s.vertexShader.replace('#include <begin_vertex>', key === 'o' ? `vObj = position; vec3 transformed = position + normalize(normal) * ${ol};` : '#include <begin_vertex>\n vObj = position;');
      s.fragmentShader = 'varying vec3 vObj;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n' + clip);
    };
    m.customProgramCacheKey = () => 'cap' + key + color + hl + rx;
    return m;
  };
  const g = new T3.Group();
  g.add(new T3.Mesh(geo, patchMat(new T3.MeshToonMaterial({ color, gradientMap: grad, side: T3.DoubleSide }), 'f')));
  g.add(new T3.Mesh(geo, patchMat(new T3.MeshBasicMaterial({ color: 0x2a1812, side: T3.BackSide }), 'o')));
  return g;
}
function flaviaHair() {
  const g = new T3.Group(), rnd = mulberry(7), buf = { pos: [], col: [], idx: [] };
  const dark = [0x4a2d1e, 0x57351f, 0x633d26], light = [0xbd8f5c, 0xa8784a, 0xd0a976, 0x8a5a37];
  const pick = a => a[Math.floor(rnd() * a.length)];
  const group = (base, n, spread, r0, r1, amp, waves, lightChance, cut) => {
    for (let k = 0; k < n; k++) {
      const jx = (rnd() - 0.5) * spread[0], jz = (rnd() - 0.5) * spread[1], jy = (rnd() - 0.5) * spread[2];
      let pts = base.map((p, i) => { const w = i / (base.length - 1); return [p[0] + jx * w, p[1] + jy * w * (i > 1 ? 1 : 0.2), p[2] + jz * w]; });
      if (cut && rnd() < 0.5) pts = pts.slice(0, pts.length - 1);
      const hl = rnd() < lightChance;
      strand(buf, pts, r0 * (0.85 + rnd() * 0.35), r1, amp * (0.8 + rnd() * 0.4), waves * (0.85 + rnd() * 0.3), rnd() * 6.28, pick(dark), hl ? pick(light) : pick(dark));
    }
  };
  // queda principal sobre o ombro (lado esquerdo da tela)
  group([[0.035, 0.148, 0.025], [-0.07, 0.138, 0.05], [-0.128, 0.055, 0.03], [-0.145, -0.08, 0.04], [-0.138, -0.2, 0.092], [-0.12, -0.32, 0.128], [-0.1, -0.425, 0.136]], 22, [0.075, 0.04, 0.07], 0.019, 0.005, 0.017, 2.6, 0.7, true);
  group([[0.01, 0.152, -0.02], [-0.095, 0.115, -0.03], [-0.138, 0.0, -0.06], [-0.155, -0.12, -0.08], [-0.166, -0.24, -0.09], [-0.158, -0.36, -0.09]], 12, [0.05, 0.04, 0.08], 0.021, 0.006, 0.018, 2.4, 0.55, true);
  // lado direito da tela, atrás da orelha
  group([[0.045, 0.15, 0.025], [0.108, 0.108, 0.0], [0.13, 0.03, -0.048], [0.132, -0.08, -0.062], [0.148, -0.2, -0.062], [0.155, -0.3, -0.05], [0.158, -0.4, -0.046]], 14, [0.045, 0.035, 0.07], 0.018, 0.005, 0.015, 2.5, 0.55, true);
  // costas
  for (let k = 0; k < 13; k++) { const x = -0.125 + 0.25 * k / 12; strand(buf, [[x * 0.5, 0.135, -0.07], [x, 0.04, -0.122], [x * 1.05, -0.11, -0.105], [x * 1.15, -0.24, -0.1], [x * 1.12, -0.37 - 0.03 * rnd(), -0.085]], 0.03, 0.01, 0.014, 2.2, rnd() * 6, pick(dark), rnd() < 0.3 ? pick(light) : pick(dark)); }
  // franja lateral a partir da risca
  group([[0.048, 0.146, 0.062], [-0.012, 0.132, 0.106], [-0.086, 0.104, 0.1], [-0.13, 0.034, 0.062], [-0.14, -0.06, 0.055], [-0.148, -0.15, 0.062]], 6, [0.016, 0.014, 0.018], 0.0125, 0.003, 0.006, 1.6, 0.6, true);
  group([[0.05, 0.148, 0.06], [0.092, 0.122, 0.072], [0.121, 0.06, 0.048], [0.126, -0.01, 0.008], [0.128, -0.07, -0.035]], 4, [0.014, 0.016, 0.02], 0.0115, 0.003, 0.004, 1.2, 0.4, false);
  const geo = strandGeo(buf);
  g.add(new T3.Mesh(geo, new T3.MeshToonMaterial({ vertexColors: true, gradientMap: grad })));
  g.add(new T3.Mesh(geo, outlineMat(0.0021, 0x2a1812)));
  at(hairCap(0.131, 0.158, 0.133, 0x57351f, '0.70 - 0.42*n.x*n.x + 0.05*n.x'), 0, 0.008, -0.006, g);
  return g;
}

// ---------------- corpo adulto ----------------
function makeArm(o, side) {
  const sh = new T3.Group(); sh.position.set(side * o.shx, o.shy, -0.004);
  sh.add(M(ell(0.05, 0.05, 0.047), toon(o.sleeve), 0.003));
  sh.add(M(limb(0.05, 0.039, 0.245), toon(o.sleeve), 0.0033));
  const el = new T3.Group(); el.position.y = -0.245; sh.add(el);
  el.add(M(limb(0.041, 0.031, 0.215), toon(o.foreSleeve ?? o.sleeve), 0.0033));
  if (o.cuff) { const c = new T3.Mesh(new T3.TorusGeometry(0.0315, 0.0045, 8, 28), flat(o.cuff)); c.rotation.x = Math.PI / 2; c.position.y = -0.205; el.add(c); }
  const wr = new T3.Group(); wr.position.y = -0.225; el.add(wr);
  const skin = toon(SKIN);
  at(M(ell(0.028, 0.037, 0.017), skin, 0.0024), 0, -0.036, 0, wr);
  const fingers = at(M(ell(0.025, 0.031, 0.014), skin, 0.0022), side * 0.001, -0.066, 0.001, wr);
  const th = M(limb(0.0115, 0.0095, 0.033), skin, 0.0022); th.position.set(-side * 0.022, -0.025, 0.006); th.rotation.z = -side * 0.65; wr.add(th);
  const index = M(limb(0.0105, 0.0092, 0.052), skin, 0.0022); index.position.set(-side * 0.012, -0.056, 0.004); index.visible = false; wr.add(index);
  return { sh, el, wr, fingers, index, side };
}
function makeAdult(o) {
  const root = new T3.Group();
  // pernas
  const legs = new T3.Group(); root.add(legs);
  const legL = [];
  for (const sx of [-1, 1]) {
    const hip = new T3.Group(); hip.position.set(sx * 0.058, o.hipY - 0.01, 0); legs.add(hip);
    hip.add(M(limb(0.054, 0.048, 0.42), toon(o.pants), 0.0033));
    const knee = new T3.Group(); knee.position.y = -0.42; hip.add(knee);
    knee.add(M(limb(0.05, 0.036, 0.40), toon(o.pants), 0.0033));
    at(M(ell(0.048, 0.033, 0.088), toon(o.shoes), 0.0033), 0, -0.43, 0.034, knee);
    legL.push({ hip, knee });
  }
  const torso = new T3.Group(); torso.position.y = o.hipY; root.add(torso);
  const body = new T3.Group(); body.position.y = -o.hipY; torso.add(body);   // coordenadas absolutas
  const prof = o.prof, sz = 0.66;
  body.add(M(lathe(prof, sz), toon(o.top), 0.0036));
  at(M(new T3.CylinderGeometry(0.040, 0.046, 0.11, 24), toon(SKIN), 0.003), 0, 1.345, -0.004, body);
  if (o.coat) {
    const w = y => Math.max(0.001, 0.056 * (y - 1.04) / 0.27);
    body.add(new T3.Mesh(patch(prof, sz, 1.04, 1.322, y => -w(y), w, 0.0042), toon(0x97d6da, { side: T3.DoubleSide })));
    at(new T3.Mesh(new T3.TorusGeometry(0.047, 0.006, 8, 32, Math.PI * 1.2), flat(0x86c6cb)), 0, 1.322, -0.002, body).rotation.set(Math.PI / 2, 0, -0.1 * Math.PI);
    const lw = y => Math.max(0.001, 0.047 * Math.min(1, (y - 0.99) / 0.2));
    for (const sx of [-1, 1]) {
      body.add(new T3.Mesh(patch(prof, sz, 0.99, 1.315, y => sx > 0 ? w(y) : -w(y) - lw(y), y => sx > 0 ? w(y) + lw(y) : -w(y), 0.0095), toon(0xffffff, { side: T3.DoubleSide })));
      for (const edge of [0, 1]) {
        const pts = []; for (let i = 0; i <= 10; i++) { const y = 0.99 + 0.325 * i / 10; pts.push(surf(prof, sz, sx * (w(y) + edge * lw(y)), y, 0.0115)); }
        body.add(new T3.Mesh(tube(pts, 0.0042, 40, 6), flat(PINK)));
      }
    }
    const open = []; for (let i = 0; i <= 10; i++) open.push(surf(prof, sz, 0.002, 0.63 + 0.36 * i / 10, 0.003));
    body.add(new T3.Mesh(tube(open, 0.0022, 30, 5), flat(0xc9bfc6)));
    const btn = M(ell(0.014, 0.014, 0.008), toon(0xf2e9e2), 0.0022); btn.position.copy(surf(prof, sz, 0.014, 0.965, 0.006)); body.add(btn);
    body.add(new T3.Mesh(tube([surf(prof, sz, 0.055, 1.08, 0.006), surf(prof, sz, 0.085, 1.083, 0.006), surf(prof, sz, 0.115, 1.08, 0.006)], 0.0048, 20, 6), flat(PINK)));
  }
  if (o.stetho) {
    const navy = toon(NAVY), silver = toon(0xc3c8d2);
    const S = (x, y, e = 0.015) => surf(prof, sz, x, y, e);
    body.add(M(tube([[0.048, 1.345, -0.02], [0.074, 1.315, 0.045], S(0.088, 1.255), S(0.104, 1.2), S(0.107, 1.14), S(0.103, 1.115)], 0.0105, 48, 10), navy, 0.0022));
    const disc = M(new T3.CylinderGeometry(0.031, 0.031, 0.017, 32), silver, 0.0026); disc.rotation.x = Math.PI / 2; disc.position.copy(S(0.103, 1.095, 0.02)); body.add(disc);
    const dia = new T3.Mesh(new T3.TorusGeometry(0.02, 0.0042, 8, 32), flat(NAVY)); dia.position.copy(S(0.103, 1.095, 0.031)); body.add(dia);
    body.add(M(tube([[-0.048, 1.345, -0.02], [-0.076, 1.315, 0.05], S(-0.098, 1.245, 0.052), S(-0.1, 1.19, 0.06), S(-0.095, 1.15, 0.062)], 0.0105, 48, 10), navy, 0.0022));
    for (const dx of [-0.03, 0.028]) {
      body.add(M(tube([S(-0.095, 1.15, 0.062), S(-0.095 + dx, 1.11, 0.066), S(-0.095 + dx * 1.15, 1.065, 0.066), S(-0.095 + dx * 0.2, 1.035, 0.066)], 0.0062, 30, 8), silver, 0.0018));
      const tip = M(ell(0.012, 0.01, 0.01), navy, 0.0018); tip.position.copy(S(-0.095 + dx * 0.2, 1.035, 0.068)); body.add(tip);
    }
  }
  const neck = new T3.Group(); neck.position.set(0, 1.365, 0); body.add(neck);
  const head = makeHead(o.head || { rx: 0.116, ry: 0.14, rz: 0.116 });
  head.g.position.set(0, 0.118, 0.004); neck.add(head.g);
  if (o.hair) head.g.add(o.hair());
  if (o.earrings) for (const sx of [-1, 1]) { const e = new T3.Mesh(new T3.TorusGeometry(0.0095, 0.0034, 10, 24), toon(0xe6b450)); e.position.set(sx * 0.121, -0.037, 0.006); e.rotation.y = 0.7 * sx; head.g.add(e); }
  const px = makeArm(o, 1), nx = makeArm(o, -1); body.add(px.sh); body.add(nx.sh);
  return { root, torso, body, neck, head, px, nx, legs: legL };
}
function makeFlavia() {
  const c = makeAdult({
    hipY: 0.86, shx: 0.168, shy: 1.228, sleeve: WHITE, cuff: PINK, top: WHITE, pants: NAVY, shoes: 0xffffff, coat: true, stetho: true, earrings: true, hair: flaviaHair,
    prof: [[0.001, 0.6], [0.152, 0.601], [0.156, 0.64], [0.143, 0.8], [0.12, 0.97], [0.128, 1.08], [0.148, 1.18], [0.162, 1.235], [0.152, 1.28], [0.105, 1.315], [0.05, 1.335], [0.001, 1.34]],
  });
  c.root.add(blob(0.23, 0.14));
  return c;
}

// ---------------- mãe (blusa rosa, coque) ----------------
function momHair() {
  const g = new T3.Group();
  at(hairCap(0.127, 0.152, 0.129, 0x2f1d16, '0.66 - 0.5*n.x*n.x - 0.1*n.x'), 0, 0.01, -0.006, g);
  at(M(ell(0.062, 0.058, 0.055), toon(0x2f1d16), 0.0028), 0, 0.12, -0.092, g);
  const t = new T3.Mesh(new T3.TorusGeometry(0.045, 0.008, 8, 28), flat(AQUA)); t.position.set(0, 0.11, -0.078); t.rotation.x = -0.75; g.add(t);
  return g;
}
function makeMom() {
  return makeAdult({
    hipY: 0.86, shx: 0.163, shy: 1.228, sleeve: 0xf2a0c2, foreSleeve: SKIN, top: 0xf2a0c2, pants: 0x3f4a6b, shoes: 0xf6f1ee, hair: momHair,
    head: { rx: 0.113, ry: 0.137, rz: 0.114, skin: 0xe9b18c, lip: 0xb85661 },
    prof: [[0.001, 0.82], [0.13, 0.83], [0.12, 0.9], [0.108, 1.0], [0.125, 1.1], [0.148, 1.19], [0.155, 1.235], [0.145, 1.28], [0.1, 1.315], [0.05, 1.335], [0.001, 1.34]],
  });
}

// ---------------- bebê ----------------
function curl(g, y, color = 0x6a4128) {
  g.add(M(tube([[0, y - 0.004, 0.02], [0.006, y + 0.028, 0.03], [0.03, y + 0.038, 0.034], [0.04, y + 0.018, 0.04], [0.024, y + 0.008, 0.044], [0.018, y + 0.022, 0.046]], 0.0058, 40, 8), toon(color), 0.0016));
}
function babyHead(closed) {
  const h = makeHead({ rx: 0.112, ry: 0.108, rz: 0.106, chin: 0.1, eye: 1.22, eyeX: 0.046, eyeY: -0.006, browY: 0.025, brow: 0x9a7458, browR: 0.0024, mouthY: -0.062, blush: 0.42, happyClosed: closed, skin: 0xf6c8a8, lip: 0xd9737a, lip2: 0xcc656e });
  curl(h.g, 0.104);
  at(hairCap(0.1135, 0.11, 0.108, 0xa5754f, '0.80 - 0.3*n.x*n.x', 0.0012), 0, 0.002, -0.002, h.g);
  return h;
}
function makeBabyHeld() {
  const root = new T3.Group();
  const wrap = M(ell(0.082, 0.165, 0.074), toon(0x8edce6), 0.0033); wrap.rotation.z = Math.PI / 2 - 0.0; wrap.position.set(0.055, 0, 0); root.add(wrap);
  const fold = new T3.Mesh(tube([[-0.06, 0.07, 0.035], [0.02, 0.02, 0.078], [0.1, -0.05, 0.05]], 0.011, 24, 8), flat(0xffffff)); root.add(fold);
  const h = babyHead(true); h.g.position.set(-0.155, 0.028, 0.012); h.g.rotation.set(0.0, 0.2, 0.3); h.g.scale.setScalar(0.82); root.add(h.g);
  h.blink(true);
  return { root, head: h };
}
function makeBabySit() {
  const root = new T3.Group(), skin = toon(0xf6c8a8);
  const body = new T3.Group(); root.add(body);
  at(M(lathe([[0.001, 0.02], [0.09, 0.03], [0.112, 0.09], [0.098, 0.17], [0.092, 0.23], [0.075, 0.275], [0.001, 0.29]], 0.82), toon(0xfff3f7), 0.0036), 0, 0, 0, body);
  // fralda
  at(M(ell(0.122, 0.072, 0.108), toon(0xffffff), 0.0036), 0, 0.068, 0.004, body);
  at(new T3.Mesh(tube([[-0.115, 0.11, 0.03], [-0.06, 0.108, 0.098], [0, 0.107, 0.112], [0.06, 0.108, 0.098], [0.115, 0.11, 0.03]], 0.0065, 30, 8), flat(0x8edce6)), 0, 0, 0, body);
  for (const sx of [-1, 1]) {
    const leg = new T3.Group(); leg.position.set(sx * 0.07, 0.062, 0.05); leg.rotation.set(-1.52, 0, sx * 0.5); root.add(leg);
    leg.add(M(limb(0.052, 0.033, 0.17), skin, 0.0033));
    at(M(ell(0.031, 0.04, 0.042), skin, 0.003), 0, -0.19, 0.012, leg);
  }
  const arms = [];
  for (const sx of [-1, 1]) {
    const sh = new T3.Group(); sh.position.set(sx * 0.082, 0.232, 0.01); sh.rotation.set(-0.35, 0, sx * 0.55); body.add(sh);
    sh.add(M(ell(0.038, 0.036, 0.036), toon(0xfff3f7), 0.003));
    sh.add(M(limb(0.033, 0.024, 0.125), skin, 0.003));
    at(M(ell(0.025, 0.028, 0.022), skin, 0.0026), 0, -0.145, 0, sh);
    arms.push(sh);
  }
  const neck = new T3.Group(); neck.position.set(0, 0.27, 0.005); body.add(neck);
  const h = babyHead(false); h.g.position.set(0, 0.098, 0.006); neck.add(h.g);
  root.add(blob(0.2, 0.17, 0.2));
  return { root, body, neck, head: h, arms };
}

// ---------------- criança pequena ----------------
function toddlerHair() {
  const g = new T3.Group();
  at(hairCap(0.137, 0.137, 0.131, 0x3b2418, '0.60 - 0.34*n.x*n.x + 0.14*n.x'), 0, 0.007, -0.006, g);
  const buf = { pos: [], col: [], idx: [] };
  for (let k = 0; k < 7; k++) { const x = -0.07 + 0.022 * k; strand(buf, [[x * 0.5 + 0.02, 0.137, 0.02], [x * 0.9, 0.125, 0.082], [x - 0.02, 0.085, 0.112]], 0.022, 0.004, 0, 1, 0, 0x3b2418, 0x4a2e1f, 20, 7); }
  const geo = strandGeo(buf); g.add(new T3.Mesh(geo, new T3.MeshToonMaterial({ vertexColors: true, gradientMap: grad }))); g.add(new T3.Mesh(geo, outlineMat(0.0022, 0x1f120c)));
  return g;
}
function makeToddler() {
  const root = new T3.Group(), skin = toon(0xedb894);
  for (const sx of [-1, 1]) {
    const hip = new T3.Group(); hip.position.set(sx * 0.055, 0.36, 0); root.add(hip);
    hip.add(M(limb(0.052, 0.04, 0.14), toon(NAVY), 0.0033));
    at(M(limb(0.037, 0.03, 0.17), skin, 0.003), 0, -0.14, 0, hip);
    at(M(ell(0.042, 0.03, 0.068), toon(0xf5a5c7), 0.0033), 0, -0.325, 0.025, hip);
  }
  const torso = new T3.Group(); torso.position.y = 0.36; root.add(torso);
  torso.add(M(lathe([[0.001, -0.02], [0.108, -0.01], [0.102, 0.07], [0.1, 0.16], [0.106, 0.22], [0.075, 0.26], [0.001, 0.275]], 0.76), toon(0xffd166), 0.0036));
  const sun = new T3.Mesh(new T3.CircleGeometry(0.03, 24), flat(0xffffff)); sun.position.set(0, 0.13, 0.081); torso.add(sun);
  const arms = [];
  for (const sx of [-1, 1]) {
    const sh = new T3.Group(); sh.position.set(sx * 0.108, 0.215, 0); torso.add(sh);
    sh.add(M(ell(0.036, 0.034, 0.034), toon(0xffd166), 0.003));
    sh.add(M(limb(0.034, 0.028, 0.115), skin, 0.003));
    const el = new T3.Group(); el.position.y = -0.115; sh.add(el);
    el.add(M(limb(0.028, 0.022, 0.105), skin, 0.003));
    const wr = new T3.Group(); wr.position.y = -0.115; el.add(wr);
    at(M(ell(0.026, 0.03, 0.021), skin, 0.0026), 0, -0.02, 0, wr);
    arms.push({ sh, el, wr });
  }
  const neck = new T3.Group(); neck.position.set(0, 0.265, 0); torso.add(neck);
  at(M(new T3.CylinderGeometry(0.035, 0.04, 0.05, 20), skin, 0.0026), 0, 0.01, 0, neck);
  const h = makeHead({ rx: 0.13, ry: 0.128, rz: 0.122, chin: 0.14, eye: 1.18, eyeX: 0.045, eyeY: -0.006, browY: 0.026, mouthY: -0.062, blush: 0.4, skin: 0xedb894, lip: 0xc0605f });
  h.g.position.set(0, 0.142, 0.004); neck.add(h.g); h.g.add(toddlerHair());
  // copo com água (na mão do lado esquerdo da tela)
  const cup = new T3.Group();
  const glass = new T3.Mesh(new T3.CylinderGeometry(0.038, 0.031, 0.095, 28, 1, true), new T3.MeshToonMaterial({ color: 0xd8f6fb, gradientMap: grad, transparent: true, opacity: 0.5, side: T3.DoubleSide, depthWrite: false })); cup.add(glass);
  const water = new T3.Mesh(new T3.CylinderGeometry(0.034, 0.029, 0.062, 28), flat(0x4cc3e0)); water.position.y = -0.014; cup.add(water);
  for (const [y, r] of [[0.047, 0.038], [-0.047, 0.031]]) { const t = new T3.Mesh(new T3.TorusGeometry(r, 0.0038, 8, 32), flat(NAVY)); t.rotation.x = Math.PI / 2; t.position.y = y; cup.add(t); }
  root.add(cup);
  root.add(blob(0.17, 0.11));
  return { root, torso, neck, head: h, arms, cup };
}
