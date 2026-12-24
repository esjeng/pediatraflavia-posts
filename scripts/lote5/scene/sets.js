// Cenário: quarto infantil ensolarado nas cores da marca.
function box(w, h, d, color, th = 0.0035) { return M(new T3.BoxGeometry(w, h, d), toon(color), th); }
function cyl(r0, r1, h, color, th = 0.0035, seg = 28) { return M(new T3.CylinderGeometry(r0, r1, h, seg), toon(color), th); }
function makeRoom() {
  const g = new T3.Group(), Z = -1.15, anim = {};
  const wallTex = canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = '#f7ece1'; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(245,165,199,.22)';
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.beginPath(); c.arc(x * 64 + (y % 2) * 32 + 16, y * 64 + 24, 5, 0, 7); c.fill(); }
  });
  wallTex.wrapS = wallTex.wrapT = T3.RepeatWrapping; wallTex.repeat.set(4, 2.4);
  at(new T3.Mesh(new T3.PlaneGeometry(6, 3.6), flat(0xffffff, { map: wallTex })), 0, 1.8, Z, g);
  at(new T3.Mesh(new T3.PlaneGeometry(6, 0.66), flat(0xc9edf1)), 0, 0.33, Z + 0.004, g);
  at(box(6, 0.04, 0.03, 0xffffff, 0.003), 0, 0.68, Z + 0.015, g);
  const floorTex = canvasTex(512, 512, (c, w, h) => {
    const cols = ['#dfae80', '#d8a474', '#e3b589'];
    for (let i = 0; i < 8; i++) { c.fillStyle = cols[i % 3]; c.fillRect(i * 64, 0, 64, h); c.fillStyle = 'rgba(110,65,35,.35)'; c.fillRect(i * 64, 0, 2, h); c.fillRect(i * 64, (i * 197) % 512, 64, 2); }
  });
  floorTex.wrapS = floorTex.wrapT = T3.RepeatWrapping; floorTex.repeat.set(3, 2);
  const fl = new T3.Mesh(new T3.PlaneGeometry(6, 4), flat(0xffffff, { map: floorTex })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, Z + 2); g.add(fl);
  for (const [r, col, y] of [[0.95, 0xf8c4d8, 0.0015], [0.78, 0xfbe0ea, 0.002], [0.5, 0xf8c4d8, 0.0025]]) { const m = new T3.Mesh(new T3.CircleGeometry(r, 64), flat(col)); m.rotation.x = -Math.PI / 2; m.scale.y = 0.62; m.position.set(0, y, 0.05); g.add(m); }
  // janela com sol
  const win = new T3.Group(); win.position.set(0.47, 1.62, Z + 0.02); g.add(win);
  const sky = canvasTex(256, 320, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#59c3ef'); gr.addColorStop(1, '#d6f3fb'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff'; for (const [x, y, r] of [[60, 190, 22], [86, 182, 28], [115, 192, 20]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
    c.fillStyle = '#8fd18b'; c.beginPath(); c.arc(60, 390, 130, 0, 7); c.fill(); c.fillStyle = '#6fbf74'; c.beginPath(); c.arc(220, 385, 110, 0, 7); c.fill();
  });
  win.add(new T3.Mesh(new T3.PlaneGeometry(0.56, 0.7), flat(0xffffff, { map: sky })));
  const sun = new T3.Group(); sun.position.set(0.1, 0.19, 0.008); win.add(sun);
  sun.add(new T3.Mesh(new T3.CircleGeometry(0.072, 40), flat(0xffd23f)));
  const rays = new T3.Group(); sun.add(rays); anim.rays = rays;
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r = new T3.Mesh(new T3.PlaneGeometry(0.016, 0.042), flat(0xffc21f)); r.position.set(Math.cos(a) * 0.108, Math.sin(a) * 0.108, 0); r.rotation.z = a - Math.PI / 2; rays.add(r); }
  anim.sun = sun;
  for (const [w, h, x, y] of [[0.62, 0.035, 0, 0.365], [0.62, 0.045, 0, -0.37], [0.035, 0.75, -0.295, 0], [0.035, 0.75, 0.295, 0], [0.02, 0.72, 0, 0], [0.58, 0.02, 0, -0.02]]) at(box(w, h, 0.035, 0xffffff, 0.0028), x, y, 0.02, win);
  at(cyl(0.011, 0.011, 0.86, 0x2d3142, 0.002), 0, 0.43, 0.075, win).rotation.z = Math.PI / 2;
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) at(cyl(0.032, 0.046 - i * 0.004, 0.84, 0x8edce6, 0.0032, 16), sx * (0.31 + i * 0.052), 0.0, 0.055, win);
  // prateleira com livros, blocos e ursinho
  const sh = new T3.Group(); sh.position.set(-0.52, 1.72, Z + 0.09); g.add(sh);
  at(box(0.56, 0.03, 0.15, 0xffffff), 0, 0, 0, sh);
  [[0x2d3142, 0.17], [0xf5a5c7, 0.2], [0x8edce6, 0.15], [0xffd166, 0.185]].forEach(([c, h], i) => at(box(0.038, h, 0.1, c), -0.22 + i * 0.043, 0.015 + h / 2, 0, sh));
  const bear = new T3.Group(); bear.position.set(0.04, 0.015, 0.02); sh.add(bear);
  const fur = 0xc4894f;
  at(M(ell(0.055, 0.062, 0.045), toon(fur), 0.003), 0, 0.062, 0, bear); at(M(ell(0.052, 0.048, 0.045), toon(fur), 0.003), 0, 0.152, 0, bear);
  for (const sx of [-1, 1]) { at(M(ell(0.019, 0.019, 0.012), toon(fur), 0.0026), sx * 0.04, 0.197, 0, bear); at(M(ell(0.022, 0.022, 0.03), toon(fur), 0.0026), sx * 0.046, 0.022, 0.035, bear); at(new T3.Mesh(ell(0.0055, 0.0065, 0.004), flat(0x2a1a12)), sx * 0.018, 0.162, 0.044, bear); }
  at(M(ell(0.022, 0.017, 0.014), toon(0xf0cfa0), 0.0022), 0, 0.138, 0.043, bear); at(new T3.Mesh(ell(0.007, 0.005, 0.004), flat(0x2a1a12)), 0, 0.146, 0.057, bear);
  [[0.16, 0.055, 0xf5a5c7], [0.225, 0.055, 0x8edce6], [0.19, 0.12, 0xffd166]].forEach(([x, y, c]) => at(box(0.058, 0.058, 0.058, c), x, y - 0.01, 0.01, sh));
  // planta
  const pl = new T3.Group(); pl.position.set(-0.74, 0, -0.72); g.add(pl);
  at(cyl(0.11, 0.085, 0.22, 0xf5a5c7), 0, 0.11, 0, pl);
  const rnd = mulberry(3);
  for (let i = 0; i < 11; i++) { const lf = M(ell(0.045, 0.17, 0.012), toon(i % 2 ? 0x55a86b : 0x6fc081), 0.003); const a = (i / 11) * 2.6 - 1.3; lf.position.set(Math.sin(a) * 0.12, 0.34 + Math.cos(a) * 0.13 + rnd() * 0.05, (rnd() - 0.5) * 0.08); lf.rotation.z = -a * 0.8; pl.add(lf); }
  // ventilador
  const fan = new T3.Group(); fan.position.set(0.72, 0, -0.78); fan.rotation.y = -0.4; g.add(fan);
  at(cyl(0.13, 0.15, 0.04, 0x2d3142), 0, 0.02, 0, fan); at(cyl(0.018, 0.018, 0.72, 0xdfe4ea), 0, 0.4, 0, fan);
  at(cyl(0.06, 0.06, 0.09, 0x8edce6), 0, 0.8, -0.02, fan).rotation.x = Math.PI / 2;
  const blades = new T3.Group(); blades.position.set(0, 0.8, 0.045); fan.add(blades); anim.blades = blades;
  for (let i = 0; i < 4; i++) { const h = new T3.Group(); h.rotation.z = i * Math.PI / 2; blades.add(h); const b = new T3.Mesh(ell(0.052, 0.085, 0.006), toon(0xa9e3ea, { transparent: true, opacity: 0.85 })); b.position.y = 0.09; b.rotation.y = 0.35; h.add(b); }
  at(M(ell(0.034, 0.034, 0.025), toon(0x2d3142), 0.003), 0, 0.8, 0.065, fan);
  for (const [r, z] of [[0.19, 0.055], [0.12, 0.07], [0.19, 0.02]]) at(new T3.Mesh(new T3.TorusGeometry(r, 0.005, 8, 48), flat(0x8a93a6)), 0, 0.8, z, fan);
  for (let i = 0; i < 10; i++) { const s = new T3.Mesh(new T3.BoxGeometry(0.004, 0.38, 0.004), flat(0x8a93a6)); s.position.set(0, 0.8, 0.073); s.rotation.z = i * Math.PI / 10; fan.add(s); }
  // termômetro na parede
  const th = new T3.Group(); th.position.set(-0.46, 1.3, Z + 0.03); g.add(th);
  at(box(0.11, 0.4, 0.025, 0xffffff), 0, 0, 0, th);
  at(new T3.Mesh(new T3.CircleGeometry(0.033, 32), flat(0xe94f5b)), 0, -0.14, 0.016, th);
  at(new T3.Mesh(new T3.PlaneGeometry(0.024, 0.3), flat(0xe7ebf0)), 0, 0.02, 0.0145, th);
  const merc = new T3.Mesh(new T3.PlaneGeometry(0.016, 1), flat(0xe94f5b)); merc.position.z = 0.016; th.add(merc); anim.merc = merc;
  for (let i = 0; i < 7; i++) at(new T3.Mesh(new T3.PlaneGeometry(0.018, 0.004), flat(0x2d3142)), 0.028, -0.09 + i * 0.038, 0.016, th);
  return { g, anim, update(t, heat) {
    anim.rays.rotation.z = t * 0.5; anim.sun.scale.setScalar(1 + 0.04 * Math.sin(t * 3)); anim.blades.rotation.z = -t * 11;
    const h = 0.1 + 0.19 * heat; anim.merc.scale.y = h; anim.merc.position.y = -0.125 + h / 2;
  } };
}
function makeStool() {
  const g = new T3.Group();
  at(box(0.36, 0.045, 0.27, 0x8edce6), 0, 0.238, 0, g);
  for (const sx of [-1, 1]) at(box(0.04, 0.22, 0.24, 0xffffff), sx * 0.13, 0.11, 0, g);
  return g;
}
function makeChair() {
  const g = new T3.Group(), C = 0x8edce6, C2 = 0x74c9d4;
  at(box(0.62, 0.17, 0.5, C), 0, 0.33, -0.02, g);
  const back = M(ell(0.31, 0.42, 0.09), toon(C), 0.0038); back.position.set(0, 0.74, -0.27); g.add(back);
  for (const sx of [-1, 1]) {
    const arm = M(ell(0.085, 0.09, 0.3), toon(C2), 0.0038); arm.position.set(sx * 0.33, 0.52, -0.02); g.add(arm);
    at(box(0.13, 0.26, 0.48, C2), sx * 0.33, 0.37, -0.02, g);
    at(cyl(0.022, 0.016, 0.14, 0x9a6a45), sx * 0.27, 0.07, 0.18, g);
  }
  g.add(blob(0.45, 0.3, 0.2));
  return g;
}
