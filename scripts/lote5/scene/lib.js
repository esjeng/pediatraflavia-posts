// Utilitários 3D: material toon, contorno (casca invertida), geometrias e mechas.
const T3 = THREE;
const grad = new T3.DataTexture(new Uint8Array([150, 196, 238, 255]), 4, 1, T3.RedFormat);
grad.minFilter = grad.magFilter = T3.NearestFilter; grad.needsUpdate = true;
const matCache = {};
function toon(color, extra) {
  const key = color + JSON.stringify(extra || {});
  if (!matCache[key]) matCache[key] = new T3.MeshToonMaterial(Object.assign({ color, gradientMap: grad }, extra || {}));
  return matCache[key];
}
function flat(color, extra) {
  return new T3.MeshBasicMaterial(Object.assign({ color }, extra || {}));
}
const outCache = {};
function outlineMat(th, color = 0x3a2a33) {
  const key = th + '_' + color;
  if (!outCache[key]) {
    const m = new T3.MeshBasicMaterial({ color, side: T3.BackSide });
    m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normalize(normal) * ${th.toFixed(5)};`); };
    m.customProgramCacheKey = () => 'ol' + key;
    outCache[key] = m;
  }
  return outCache[key];
}
// malha com contorno
function M(geo, mat, th = 0.0035, ocolor) {
  const mesh = new T3.Mesh(geo, mat);
  if (th) mesh.add(new T3.Mesh(geo, outlineMat(th, ocolor)));
  return mesh;
}
function at(obj, x, y, z, parent) { obj.position.set(x, y, z); if (parent) parent.add(obj); return obj; }
function ell(rx, ry, rz, ws = 32, hs = 24) { const g = new T3.SphereGeometry(1, ws, hs); g.scale(rx, ry, rz); g.computeVertexNormals(); return g; }
// membro afunilado pendurado na origem (vai para -y)
function limb(r0, r1, L, seg = 20) {
  const p = [];
  for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + (Math.PI / 2) * i / 8; p.push(new T3.Vector2(Math.max(1e-5, r1 * Math.cos(a)), -L + r1 * Math.sin(a))); }
  for (let i = 0; i <= 8; i++) { const a = (Math.PI / 2) * i / 8; p.push(new T3.Vector2(Math.max(1e-5, r0 * Math.cos(a)), r0 * Math.sin(a))); }
  return new T3.LatheGeometry(p, seg);
}
// sólido de revolução com achatamento em z; perfil [[r,y],...] de baixo para cima
function lathe(prof, sz = 1, seg = 40) {
  const g = new T3.LatheGeometry(prof.map(p => new T3.Vector2(Math.max(1e-5, p[0]), p[1])), seg, Math.PI, Math.PI * 2);
  g.scale(1, 1, sz); g.computeVertexNormals(); return g;
}
function radiusAt(prof, y) {
  if (y <= prof[0][1]) return prof[0][0];
  for (let i = 1; i < prof.length; i++) if (y <= prof[i][1]) { const [r0, y0] = prof[i - 1], [r1, y1] = prof[i]; return r0 + (r1 - r0) * (y - y0) / (y1 - y0 || 1); }
  return prof[prof.length - 1][0];
}
function surf(prof, sz, x, y, eps = 0.005) { const r = radiusAt(prof, y); return new T3.Vector3(x, y, sz * Math.sqrt(Math.max(r * r - x * x, 0.0004)) + eps); }
// faixa sobre a superfície frontal entre xa(y) e xb(y)
function patch(prof, sz, y0, y1, xa, xb, eps, n = 24, m = 8) {
  const pos = [], idx = [];
  for (let i = 0; i <= n; i++) {
    const y = y0 + (y1 - y0) * i / n, a = xa(y), b = xb(y);
    for (let j = 0; j <= m; j++) { const v = surf(prof, sz, a + (b - a) * j / m, y, eps); pos.push(v.x, v.y, v.z); }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const k = i * (m + 1) + j; idx.push(k, k + 1, k + m + 1, k + 1, k + m + 2, k + m + 1);
  }
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function tube(points, r, seg = 40, rs = 8) {
  return new T3.TubeGeometry(new T3.CatmullRomCurve3(points.map(p => p.isVector3 ? p : new T3.Vector3(...p))), seg, r, rs, false);
}
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// mecha ondulada com cor em degradê; acrescenta em buf {pos,col,idx}
function strand(buf, pts, r0, r1, amp, waves, phase, cA, cB, N = 44, RS = 7) {
  const curve = new T3.CatmullRomCurve3(pts.map(p => new T3.Vector3(...p)));
  const P = [];
  for (let i = 0; i <= N; i++) {
    const s = i / N, p = curve.getPoint(s), t = curve.getTangent(s);
    const side = new T3.Vector3(0, 0, 1).cross(t).normalize(); if (side.lengthSq() < 0.1) side.set(1, 0, 0);
    const k = Math.min(1, Math.max(0, (s - 0.12) / 0.45));
    p.addScaledVector(side, Math.sin(s * waves * Math.PI * 2 + phase) * amp * k);
    p.z += Math.cos(s * waves * Math.PI * 2 + phase) * amp * 0.55 * k;
    P.push(p);
  }
  const c2 = new T3.CatmullRomCurve3(P), fr = c2.computeFrenetFrames(N, false), base = buf.pos.length / 3;
  const A = new T3.Color(cA), B = new T3.Color(cB), C = new T3.Color();
  for (let i = 0; i <= N; i++) {
    const s = i / N, p = c2.getPoint(s);
    let r = r0 + (r1 - r0) * Math.pow(s, 1.6); if (s < 0.1) r *= 0.55 + 4.5 * s; if (s > 0.9) r *= Math.max(0.15, (1 - s) * 10);
    const q = Math.min(1, Math.max(0, (s - 0.25) / 0.55)); C.copy(A).lerp(B, q * q * (3 - 2 * q));
    for (let j = 0; j < RS; j++) {
      const a = j / RS * Math.PI * 2, n = fr.normals[i], b = fr.binormals[i];
      buf.pos.push(p.x + r * (Math.cos(a) * n.x + Math.sin(a) * b.x), p.y + r * (Math.cos(a) * n.y + Math.sin(a) * b.y), p.z + r * (Math.cos(a) * n.z + Math.sin(a) * b.z));
      buf.col.push(C.r, C.g, C.b);
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < RS; j++) {
    const a = base + i * RS + j, b = base + i * RS + (j + 1) % RS, c = a + RS, d = b + RS;
    buf.idx.push(a, b, c, b, d, c);
  }
}
function strandGeo(buf) {
  const g = new T3.BufferGeometry();
  g.setAttribute('position', new T3.Float32BufferAttribute(buf.pos, 3));
  g.setAttribute('color', new T3.Float32BufferAttribute(buf.col, 3));
  g.setIndex(buf.idx); g.computeVertexNormals(); return g;
}
function blob(rx, rz, op = 0.22) {
  const m = new T3.Mesh(new T3.CircleGeometry(1, 32), flat(0x4a3040, { transparent: true, opacity: op, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.scale.set(rx, rz, 1); m.position.y = 0.004; return m;
}
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T3.CanvasTexture(c); t.anisotropy = 4; return t; }
