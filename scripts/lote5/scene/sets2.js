// Cenários da série de janeiro. Cada um: { g, sky, update(t) }.
function gradPlane(w, h, top, bottom, x, y, z, parent) {
  const tex = canvasTex(16, 256, (c, W2, H2) => { const gr = c.createLinearGradient(0, 0, 0, H2); gr.addColorStop(0, top); gr.addColorStop(1, bottom); c.fillStyle = gr; c.fillRect(0, 0, W2, H2); });
  return at(new T3.Mesh(new T3.PlaneGeometry(w, h), flat(0xffffff, { map: tex })), x, y, z, parent);
}
function tile(w, h, draw, rx, ry) { const t = canvasTex(w, h, draw); t.wrapS = t.wrapT = T3.RepeatWrapping; t.repeat.set(rx, ry); return t; }
function ground(tex, parent, z = 0.6, d = 6, w = 8) { const m = new T3.Mesh(new T3.PlaneGeometry(w, d), flat(0xffffff, { map: tex })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0, z - d / 2 + 0.4); parent.add(m); return m; }
function disc(r, color, x, y, z, parent, seg = 48) { return at(new T3.Mesh(new T3.CircleGeometry(r, seg), flat(color)), x, y, z, parent); }
function rect(w, h, color, x, y, z, parent, extra) { return at(new T3.Mesh(new T3.PlaneGeometry(w, h), flat(color, extra)), x, y, z, parent); }
function skySun(g, x, y, z, r = 0.14) {
  const sun = new T3.Group(); sun.position.set(x, y, z); g.add(sun); disc(r, 0xffd23f, 0, 0, 0, sun);
  const rays = new T3.Group(); sun.add(rays);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const p = rect(r * 0.2, r * 0.55, 0xffc21f, Math.cos(a) * r * 1.5, Math.sin(a) * r * 1.5, 0, rays); p.rotation.z = a - Math.PI / 2; }
  return { sun, rays };
}
function cloud(g, x, y, z, s = 1) { const c = new T3.Group(); c.position.set(x, y, z); g.add(c); for (const [dx, dy, r] of [[-0.12, 0, 0.09], [0, 0.04, 0.12], [0.13, 0, 0.085], [0.02, -0.02, 0.1]]) disc(r * s, 0xffffff, dx * s, dy * s, 0, c, 32); return c; }
function tree(g, x, z, s = 1) { const t = new T3.Group(); t.position.set(x, 0, z); t.scale.setScalar(s); g.add(t); at(cyl(0.05, 0.07, 0.6, 0x9a6a45), 0, 0.3, 0, t); for (const [dx, dy, r, c] of [[0, 0.8, 0.26, 0x6fbf74], [-0.17, 0.68, 0.18, 0x5fae68], [0.18, 0.7, 0.19, 0x7fca80], [0.02, 1.0, 0.18, 0x7fca80]]) at(M(ell(r, r, r * 0.7), toon(c), 0.004), dx, dy, 0, t); return t; }
function makeOutdoor(kind) {
  const g = new T3.Group(), Z = -2.2;
  gradPlane(9, 5.2, '#59c3ef', '#e4f7fc', 0, 2.2, Z - 0.3, g);
  const S = skySun(g, 0.55, 2.45, Z - 0.25, 0.15);
  const clouds = [cloud(g, -0.6, 2.35, Z - 0.2, 1.3), cloud(g, 0.35, 1.95, Z - 0.22, 0.9), cloud(g, -1.3, 1.85, Z - 0.21, 1)];
  const anim = { waves: [] };
  if (kind === 'beach') {
    gradPlane(9, 0.85, '#2b8fc4', '#63c3dd', 0, 0.78, Z - 0.12, g);
    for (let i = 0; i < 4; i++) { const w = new T3.Group(); w.position.set(0, 0.45 + i * 0.17, Z - 0.1 + i * 0.001); g.add(w); for (let k = -8; k <= 8; k++) rect(0.16 - i * 0.02, 0.014, 0xffffff, k * 0.34 + (i % 2) * 0.17, 0, 0, w, { transparent: true, opacity: 0.8 }); anim.waves.push(w); }
    const sand = tile(256, 256, (c, w, h) => { c.fillStyle = '#f6dca6'; c.fillRect(0, 0, w, h); const r = mulberry(9); for (let i = 0; i < 260; i++) { c.fillStyle = r() < 0.5 ? '#eacb8c' : '#fce9c2'; c.fillRect(r() * w, r() * h, 3, 3); } }, 8, 6);
    ground(sand, g, 0.6, 3.2);
    const um = new T3.Group(); um.position.set(-0.68, 0, -0.85); um.rotation.z = 0.12; g.add(um);
    at(cyl(0.016, 0.016, 1.25, 0xffffff), 0, 0.62, 0, um);
    for (let i = 0; i < 8; i++) { const c = new T3.Mesh(new T3.ConeGeometry(0.46, 0.22, 6, 1, true, i * Math.PI / 4, Math.PI / 4), toon(i % 2 ? 0xffffff : 0xf0677a, { side: T3.DoubleSide })); c.position.y = 1.3; um.add(c); }
    at(cyl(0.025, 0.025, 0.05, 0xf0677a), 0, 1.43, 0, um);
    const b = makeBall(0.085); b.position.set(0.66, 0.085, -0.45); g.add(b);
    const bk = makeBucket(); bk.position.set(0.5, 0, -0.95); g.add(bk);
  } else {
    for (const [x, y, r, c] of [[-1.3, -0.55, 1.35, 0x9bd68f], [1.2, -0.75, 1.55, 0x86cc7f], [0.0, -1.15, 1.6, 0xa9dd97]]) disc(r, c, x, y, Z - 0.05 + r * 0.01, g);
    const grass = tile(256, 256, (c, w, h) => { c.fillStyle = '#8fd07f'; c.fillRect(0, 0, w, h); const r = mulberry(4); for (let i = 0; i < 220; i++) { c.strokeStyle = r() < 0.5 ? '#74bc6b' : '#aadf96'; c.lineWidth = 2; const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r() * 6 - 3, y - 8); c.stroke(); } }, 9, 7);
    ground(grass, g, 0.6, 3.4);
    tree(g, -0.85, -1.45, 1.15); tree(g, 0.92, -1.7, 1.0);
    const r = mulberry(12); for (let i = 0; i < 22; i++) { const x = (r() - 0.5) * 2.4, z = -1.5 + r() * 1.0; if (Math.abs(x) < 0.45 && z > -0.6) continue; disc(0.022, [0xf5a5c7, 0xffd166, 0xffffff][i % 3], x, 0.05 + r() * 0.02, z, g, 12); }
    if (kind === 'park') { const bn = new T3.Group(); bn.position.set(0.62, 0, -1.0); g.add(bn); for (const y of [0.25, 0.42, 0.52]) at(box(0.56, 0.06, 0.05, 0xc98f62), 0, y, y > 0.3 ? -0.1 : 0.02, bn); for (const sx of [-1, 1]) at(box(0.04, 0.26, 0.2, NAVY), sx * 0.23, 0.12, -0.03, bn); }
  }
  return { g, sky: 0x9fdcf4, update(t) { S.rays.rotation.z = t * 0.5; clouds.forEach((c, i) => c.position.x += 0, 0); clouds[0].position.x = -0.6 + Math.sin(t * 0.12) * 0.2; clouds[1].position.x = 0.35 + Math.sin(t * 0.1 + 2) * 0.18; anim.waves.forEach((w, i) => w.position.x = Math.sin(t * (1.1 + i * 0.2) + i * 1.7) * 0.09); } };
}
function wall(g, base, dots, Z, rx = 4, ry = 2.4) {
  const t = tile(512, 512, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); if (dots) { c.fillStyle = dots; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.beginPath(); c.arc(x * 64 + (y % 2) * 32 + 16, y * 64 + 24, 5, 0, 7); c.fill(); } } }, rx, ry);
  at(new T3.Mesh(new T3.PlaneGeometry(6, 3.8), flat(0xffffff, { map: t })), 0, 1.9, Z, g);
}
function planks(cols) { return tile(512, 512, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = cols[i % cols.length]; c.fillRect(i * 64, 0, 64, h); c.fillStyle = 'rgba(110,65,35,.35)'; c.fillRect(i * 64, 0, 2, h); c.fillRect(i * 64, (i * 197) % 512, 64, 2); } }, 3, 2); }
function tiles(c1, c2) { return tile(256, 256, (c, w, h) => { c.fillStyle = c1; c.fillRect(0, 0, w, h); c.strokeStyle = c2; c.lineWidth = 6; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, h); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke(); } }, 8, 5); }
function makeKitchen() {
  const g = new T3.Group(), Z = -1.15;
  wall(g, '#fdf0d5', null, Z);
  at(new T3.Mesh(new T3.PlaneGeometry(6, 0.62), flat(0xffffff, { map: tiles('#c9edf1', '#ffffff') })), 0, 1.15, Z + 0.004, g);
  ground(tiles('#e8c9a0', '#d8b085'), g, 0.6, 2.2);
  const cab = new T3.Group(); cab.position.set(0, 0, Z + 0.18); g.add(cab);
  at(box(2.4, 0.76, 0.3, 0x8edce6), 0, 0.4, 0, cab); at(box(2.46, 0.06, 0.34, 0xffffff), 0, 0.81, 0, cab);
  for (let i = -4; i <= 4; i++) { at(box(0.02, 0.62, 0.01, 0xffffff, 0), i * 0.27 + 0.135, 0.4, 0.156, cab); at(box(0.07, 0.022, 0.02, NAVY, 0.002), i * 0.27, 0.62, 0.165, cab); }
  for (const [x, w] of [[-0.55, 0.5], [0.58, 0.44]]) { at(box(w, 0.42, 0.2, 0xf5a5c7), x, 1.83, Z + 0.12, g); at(box(0.02, 0.34, 0.01, 0xffffff, 0), x, 1.83, Z + 0.225, g); }
  // panela com vapor no fogão
  const pot = new T3.Group(); pot.position.set(0.5, 0.84, Z + 0.2); g.add(pot);
  at(cyl(0.11, 0.1, 0.13, 0xc3c8d2), 0, 0.07, 0, pot); at(cyl(0.115, 0.115, 0.02, 0x9aa3b5), 0, 0.14, 0, pot); at(M(ell(0.025, 0.02, 0.025), toon(NAVY), 0.002), 0, 0.165, 0, pot);
  const hd = at(box(0.14, 0.022, 0.03, NAVY, 0.002), -0.17, 0.11, 0, pot);
  const steam = []; for (let i = 0; i < 6; i++) { const s = at(new T3.Mesh(ell(0.035, 0.035, 0.02), flat(0xffffff, { transparent: true, opacity: 0.6, depthWrite: false })), 0, 0.2, 0, pot); steam.push(s); }
  // frutas
  const bowl = new T3.Group(); bowl.position.set(-0.52, 0.84, Z + 0.22); g.add(bowl);
  at(cyl(0.14, 0.09, 0.07, 0xffffff), 0, 0.035, 0, bowl);
  [[-0.06, 0xf0677a], [0.05, 0xffd166], [0.0, 0x8fd07f], [0.09, 0xf59e42]].forEach(([x, c], i) => at(M(ell(0.05, 0.05, 0.05), toon(c), 0.003), x, 0.09 + (i === 2 ? 0.05 : 0), i % 2 ? 0.02 : -0.02, bowl));
  return { g, sky: 0xfdf0d5, update(t) { steam.forEach((s, i) => { const p = (t * 0.45 + i / 6) % 1; s.position.set(Math.sin(p * 7 + i) * 0.03, 0.18 + p * 0.3, 0.02); s.scale.setScalar(0.5 + p); s.material.opacity = 0.6 * (1 - p); }); } };
}
function makeSchool() {
  const g = new T3.Group(), Z = -1.15;
  wall(g, '#fff4d9', 'rgba(142,220,230,.35)', Z);
  ground(planks(['#d8a474', '#dfae80', '#e3b589']), g, 0.6, 2.4);
  const board = canvasTex(640, 400, (c, w, h) => { c.fillStyle = '#3f7d68'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 6; c.fillStyle = '#fff'; c.font = '800 92px Poppins'; c.fillText('A B C', 60, 130); c.font = '800 80px Poppins'; c.fillText('1 2 3', 340, 250); c.beginPath(); c.arc(140, 280, 55, 0, 7); c.stroke(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.beginPath(); c.moveTo(140 + Math.cos(a) * 70, 280 + Math.sin(a) * 70); c.lineTo(140 + Math.cos(a) * 95, 280 + Math.sin(a) * 95); c.stroke(); } c.beginPath(); c.moveTo(430, 360); c.lineTo(430, 310); c.lineTo(500, 270); c.lineTo(570, 310); c.lineTo(570, 360); c.closePath(); c.stroke(); });
  at(box(1.12, 0.72, 0.03, 0xc98f62), 0.12, 1.52, Z + 0.02, g);
  rect(1.04, 0.64, 0xffffff, 0.12, 1.52, Z + 0.037, g, { map: board });
  const flags = [0xf0677a, 0xffd166, 0x8edce6, 0xf5a5c7, 0x8fd07f];
  for (let i = -9; i <= 9; i++) { const tri = new T3.Mesh(new T3.CircleGeometry(0.06, 3), flat(flags[(i + 10) % 5])); tri.rotation.z = -Math.PI / 2; tri.position.set(i * 0.115, 2.14 - 0.05 * Math.cos(i * 0.32), Z + 0.03); g.add(tri); }
  const desk = new T3.Group(); desk.position.set(-0.66, 0, -0.7); g.add(desk);
  at(box(0.42, 0.035, 0.3, 0xc98f62), 0, 0.5, 0, desk); for (const sx of [-1, 1]) at(box(0.03, 0.48, 0.24, 0x9aa3b5), sx * 0.18, 0.25, 0, desk);
  [[0xf0677a, 0.0], [0x5aa9e6, 0.035], [0xffd166, 0.07]].forEach(([c, y]) => at(box(0.2, 0.033, 0.15, c), -0.06 + y * 0.3, 0.537 + y, 0, desk));
  at(M(ell(0.04, 0.045, 0.04), toon(0xf0677a), 0.003), 0.13, 0.56, 0.02, desk);
  return { g, sky: 0xfff4d9, update() {} };
}
function makeBedroom(night = true) {
  const g = new T3.Group(), Z = -1.15;
  wall(g, night ? '#4b5585' : '#e9f6fb', night ? 'rgba(255,209,102,.35)' : 'rgba(245,165,199,.25)', Z);
  ground(planks(night ? ['#8a6a62', '#80625c', '#94736a'] : ['#dfae80', '#d8a474', '#e3b589']), g, 0.6, 2.4);
  const win = new T3.Group(); win.position.set(0.46, 1.65, Z + 0.02); g.add(win);
  gradPlane(0.56, 0.66, night ? '#1b2350' : '#59c3ef', night ? '#3a4a86' : '#d6f3fb', 0, 0, 0, win);
  const stars = [];
  if (night) { disc(0.09, 0xfff1b8, 0.08, 0.13, 0.004, win); disc(0.075, 0x222d5e, 0.12, 0.16, 0.006, win); const r = mulberry(8); for (let i = 0; i < 14; i++) stars.push(disc(0.008, 0xffffff, (r() - 0.5) * 0.5, (r() - 0.5) * 0.6, 0.005, win, 6)); } else skySun(win, 0.1, 0.16, 0.005, 0.06);
  for (const [w, h, x, y] of [[0.62, 0.035, 0, 0.345], [0.62, 0.045, 0, -0.35], [0.035, 0.72, -0.295, 0], [0.035, 0.72, 0.295, 0], [0.02, 0.68, 0, 0]]) at(box(w, h, 0.035, 0xffffff, 0.0028), x, y, 0.02, win);
  const lamp = new T3.Group(); lamp.position.set(-0.64, 0, -0.85); g.add(lamp);
  at(box(0.26, 0.4, 0.22, 0xc98f62), 0, 0.2, 0, lamp); at(cyl(0.015, 0.015, 0.18, NAVY), 0, 0.49, 0, lamp); at(cyl(0.08, 0.13, 0.15, night ? 0xffdf8a : 0xf5a5c7), 0, 0.64, 0, lamp);
  if (night) disc(0.27, 0xffe9a8, 0, 0.64, -0.12, lamp).material = flat(0xffe9a8, { transparent: true, opacity: 0.22, depthWrite: false });
  const art = new T3.Group(); art.position.set(-0.42, 1.68, Z + 0.02); g.add(art);
  at(box(0.34, 0.28, 0.02, 0xffffff), 0, 0, 0, art); disc(0.07, 0xf5a5c7, -0.05, 0.0, 0.015, art); disc(0.045, 0x8edce6, 0.07, -0.03, 0.016, art);
  return { g, sky: night ? 0x4b5585 : 0xe9f6fb, update(t) { stars.forEach((s, i) => s.scale.setScalar(0.7 + 0.5 * Math.abs(Math.sin(t * 2 + i)))); } };
}
function makeBathroom() {
  const g = new T3.Group(), Z = -1.15;
  at(new T3.Mesh(new T3.PlaneGeometry(6, 3.8), flat(0xffffff, { map: tiles('#d7f1f4', '#ffffff') })), 0, 1.9, Z, g);
  ground(tiles('#bfe3e8', '#ffffff'), g, 0.6, 2.4);
  const sink = new T3.Group(); sink.position.set(0.52, 0, Z + 0.22); g.add(sink);
  at(box(0.5, 0.62, 0.3, 0xf5a5c7), 0, 0.31, 0, sink); at(box(0.58, 0.09, 0.36, 0xffffff), 0, 0.66, 0, sink); at(cyl(0.018, 0.018, 0.13, 0xc3c8d2), 0, 0.77, -0.08, sink); at(box(0.035, 0.03, 0.12, 0xc3c8d2), 0, 0.83, -0.02, sink);
  at(cyl(0.035, 0.035, 0.1, 0x8edce6), -0.2, 0.76, 0.04, sink); at(cyl(0.012, 0.012, 0.035, NAVY), -0.2, 0.825, 0.04, sink);
  const mir = new T3.Group(); mir.position.set(0.52, 1.35, Z + 0.02); g.add(mir); at(box(0.42, 0.52, 0.02, NAVY), 0, 0, 0, mir); rect(0.37, 0.47, 0xcdefff, 0, 0, 0.014, mir); rect(0.04, 0.4, 0xffffff, -0.08, 0.01, 0.016, mir).rotation.z = -0.5;
  at(cyl(0.011, 0.011, 0.42, 0xc3c8d2), -0.55, 1.3, Z + 0.07, g).rotation.z = Math.PI / 2; at(box(0.26, 0.42, 0.04, 0xffd166), -0.56, 1.11, Z + 0.08, g);
  const bubbles = []; const r = mulberry(21);
  for (let i = 0; i < 16; i++) { const b = new T3.Mesh(ell(0.02 + r() * 0.022, 0.02 + r() * 0.022, 0.02), flat(0xffffff, { transparent: true, opacity: 0.55, depthWrite: false })); g.add(b); bubbles.push([b, (r() - 0.5) * 1.3, r(), r() * 6]); }
  return { g, sky: 0xd7f1f4, update(t) { bubbles.forEach(([b, x, ph, w]) => { const p = (t * 0.12 + ph) % 1; b.position.set(x + Math.sin(t * 1.3 + w) * 0.04, 0.3 + p * 1.8, -0.45); b.material.opacity = 0.6 * Math.sin(p * Math.PI); }); } };
}
function makeLiving() {
  const g = new T3.Group(), Z = -1.15;
  wall(g, '#f3ecf8', 'rgba(142,220,230,.3)', Z);
  ground(planks(['#dfae80', '#d8a474', '#e3b589']), g, 0.6, 2.4);
  const sofa = new T3.Group(); sofa.position.set(0.5, 0, Z + 0.3); g.add(sofa);
  at(box(0.72, 0.2, 0.34, 0x74c9d4), 0, 0.2, 0, sofa); at(M(ell(0.38, 0.22, 0.09), toon(0x8edce6), 0.0038), 0, 0.4, -0.15, sofa);
  for (const sx of [-1, 1]) at(M(ell(0.07, 0.09, 0.19), toon(0x8edce6), 0.0038), sx * 0.37, 0.33, 0, sofa);
  at(M(ell(0.11, 0.1, 0.045), toon(0xf5a5c7), 0.003), -0.14, 0.4, -0.04, sofa);
  const art = new T3.Group(); art.position.set(-0.45, 1.55, Z + 0.02); g.add(art);
  at(box(0.32, 0.4, 0.02, 0xffffff), 0, 0, 0, art); disc(0.07, 0xffd166, 0.03, 0.07, 0.015, art); disc(0.1, 0x8fd07f, -0.03, -0.1, 0.016, art);
  return { g, sky: 0xf3ecf8, update() {} };
}
function makeSet(name) {
  if (name === 'sala') return makeLiving();
  if (name === 'room') { const r = makeRoom(); return { g: r.g, sky: 0xf7ece1, update(t, heat) { r.update(t, heat ?? 0.25); } }; }
  if (name === 'park' || name === 'beach' || name === 'garden') return makeOutdoor(name);
  if (name === 'kitchen') return makeKitchen();
  if (name === 'school') return makeSchool();
  if (name === 'night') return makeBedroom(true);
  if (name === 'bedroom') return makeBedroom(false);
  if (name === 'bathroom') return makeBathroom();
  throw new Error('cenario desconhecido ' + name);
}
