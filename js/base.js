// Utilidades: números, ruído, texturas desenhadas por código e o montador de malhas do cenário.
import * as T from 'three';
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a) * k;
export const suave = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const difAng = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
export const amort = (a, b, r, dt) => lerp(a, b, 1 - Math.exp(-r * dt));
export function sorteio(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const H = new Float32Array(65536); { const r = sorteio(7); for (let i = 0; i < 65536; i++) H[i] = r(); }
const h2 = (x, y) => H[((x & 255) + (y & 255) * 256)];
export function ruido(x, y, p = 256) { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), m = n => ((n % p) + p) % p, a = m(xi), b = m(xi + 1), c = m(yi), d = m(yi + 1);
  return lerp(lerp(h2(a, c), h2(b, c), u), lerp(h2(a, d), h2(b, d), u), v); }
export function fbm(x, y, o = 4, p = 256) { let s = 0, a = .5, t = 0; for (let i = 0; i < o; i++) { s += a * ruido(x, y, p); t += a; x *= 2; y *= 2; p = Math.min(256, p * 2); a *= .5; } return s / t; }

/* ---------- texturas ---------- */
const tela = n => { const c = document.createElement('canvas'); c.width = c.height = n; return c; };
const vira = (c, cor) => { const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; if (cor) t.colorSpace = T.SRGBColorSpace; return t; };
function relevo(n, alt, forca) { const hs = new Float32Array(n * n), b = tela(n), cb = b.getContext('2d'), ib = cb.createImageData(n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) hs[y * n + x] = alt(x / n, y / n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const dx = (hs[y * n + (x + 1) % n] - hs[y * n + (x + n - 1) % n]) * forca, dy = (hs[((y + 1) % n) * n + x] - hs[((y + n - 1) % n) * n + x]) * forca, l = 1 / Math.hypot(dx, dy, 1), k = (y * n + x) * 4; ib.data[k] = (-dx * l * .5 + .5) * 255; ib.data[k + 1] = (dy * l * .5 + .5) * 255; ib.data[k + 2] = (l * .5 + .5) * 255; ib.data[k + 3] = 255; } cb.putImageData(ib, 0, 0); return vira(b); }
export const ondas = () => relevo(256, (u, v) => fbm(u * 6, v * 6, 4, 6) + .5 * fbm(u * 14 + 3, v * 14, 2, 14), 5);
// Sinais inspirados nos hieróglifos, desenhados à mão e entalhados na pedra.
export function glifos(img) { const n = 1024, c = tela(n), g = c.getContext('2d'); g.drawImage(img, 0, 0, n, n); const m = tela(n), q = m.getContext('2d'); q.fillStyle = '#fff'; q.fillRect(0, 0, n, n);
  const R = sorteio(42), cores = ['#1f4e8c', '#a63a22', '#1d7a6b', '#b8862b', '#3a2a1c'];
  const S = [d => { d.ellipse(0, 0, 22, 11, 0, 0, 7); d.moveTo(7, 0); d.arc(0, 0, 7, 0, 7); d.moveTo(-26, -16); d.quadraticCurveTo(0, -30, 28, -14); d.moveTo(4, 11); d.lineTo(8, 28); d.moveTo(-8, 10); d.quadraticCurveTo(-14, 28, -28, 24); },
    d => { d.moveTo(0, 28); d.lineTo(0, 0); d.moveTo(-18, 4); d.lineTo(18, 4); d.moveTo(0, 2); d.bezierCurveTo(-22, -20, -8, -32, 0, -30); d.bezierCurveTo(8, -32, 22, -20, 0, 2); },
    d => { for (const y of [-12, 2, 16]) { d.moveTo(-28, y); for (let i = 0; i < 8; i++) d.lineTo(-24 + i * 7, y + (i % 2 ? 6 : -6)); } },
    d => { d.arc(0, 0, 18, 0, 7); d.moveTo(4, 0); d.arc(0, 0, 4, 0, 7); },
    d => { d.moveTo(-26, 16); d.quadraticCurveTo(-10, -2, 2, -8); d.quadraticCurveTo(6, -28, 16, -24); d.lineTo(26, -18); d.lineTo(16, -14); d.quadraticCurveTo(20, 10, 0, 14); d.lineTo(-26, 16); d.moveTo(0, 14); d.lineTo(0, 28); d.lineTo(10, 28); d.moveTo(-6, 15); d.lineTo(-6, 28); },
    d => { d.moveTo(-6, 28); d.lineTo(-6, -8); d.quadraticCurveTo(-4, -30, 12, -28); d.quadraticCurveTo(14, -10, -6, 0); },
    d => { d.moveTo(-28, 14); d.quadraticCurveTo(-18, -8, -8, 8); d.quadraticCurveTo(2, 22, 10, 4); d.quadraticCurveTo(14, -12, 24, -10); d.lineTo(28, -14); },
    d => { d.ellipse(0, 4, 15, 19, 0, 0, 7); d.moveTo(0, -14); d.lineTo(0, 23); d.moveTo(-13, -6); d.lineTo(13, -6); d.moveTo(-14, 0); d.lineTo(-25, -10); d.moveTo(14, 0); d.lineTo(25, -10); d.moveTo(-14, 12); d.lineTo(-24, 22); d.moveTo(14, 12); d.lineTo(24, 22); },
    d => { d.rect(-22, -20, 44, 40); d.moveTo(-8, 20); d.lineTo(-8, 0); d.lineTo(8, 0); d.lineTo(8, 20); },
    d => { d.moveTo(-26, 0); d.arc(0, 0, 26, Math.PI, 0); d.lineTo(-26, 0); }];
  const col = 8, w = n / col, lin = 12, a = n / lin; for (let i = 0; i < col; i++) { g.strokeStyle = 'rgba(70,45,20,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(i * w, 0); g.lineTo(i * w, n); g.stroke(); q.lineWidth = 5; q.strokeStyle = '#555'; q.beginPath(); q.moveTo(i * w, 0); q.lineTo(i * w, n); q.stroke();
    for (let j = 0; j < lin; j++) { const f = S[R() * S.length | 0], cor = cores[R() * cores.length | 0], e = .95 + R() * .2, fx = R() < .5 ? -1 : 1; for (const [k, est, l] of [[g, cor, 5.5], [q, '#222', 6]]) { k.save(); k.translate((i + .5) * w, (j + .5) * a); k.scale(e * fx * 1.25, e * 1.25); k.beginPath(); f(k); k.strokeStyle = est; k.lineWidth = l; k.lineJoin = k.lineCap = 'round'; k.globalAlpha = k === g ? .42 + R() * .35 : 1; k.stroke(); k.restore(); } } }
  const md = q.getImageData(0, 0, n, n).data; let k = 0; return { map: vira(c, true), normalMap: relevo(512, (u, v) => { k = ((v * n | 0) * n + (u * n | 0)) * 4; return md[k] / 255 * .6 + fbm(u * 10, v * 10, 4, 10) * .3; }, 3.2) }; }

/* ---------- montador: junta muitas peças em poucas malhas ---------- */
const _c = new T.Color(), _v = new T.Vector3(), _n = new T.Vector3(), _m3 = new T.Matrix3();
export const M4 = (x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), new T.Vector3(sx, sy, sz));
export class Monte { constructor(lado = 90) { this.lado = lado; this.B = new Map(); }
  // mat: nome do material · esc: metros por repetição da textura (0 = usa o mapeamento da própria peça)
  add(mat, geo, m, cor = '#fff', esc = 3, vario = 0) { _v.setFromMatrixPosition(m); const k = mat + '|' + Math.floor(_v.x / this.lado) + '|' + Math.floor(_v.z / this.lado); let b = this.B.get(k); if (!b) this.B.set(k, b = { mat, p: [], n: [], u: [], c: [], i: [] });
    const P = geo.attributes.position, N = geo.attributes.normal, U = geo.attributes.uv, C = geo.attributes.color, o = b.p.length / 3; _c.set(cor); _m3.getNormalMatrix(m); const t = 1 + (vario ? (Math.random() - .5) * vario : 0);
    for (let i = 0; i < P.count; i++) { _v.fromBufferAttribute(P, i).applyMatrix4(m); _n.fromBufferAttribute(N, i); const nx = _n.x, ny = _n.y, nz = _n.z; _n.applyMatrix3(_m3).normalize(); b.p.push(_v.x, _v.y, _v.z); b.n.push(_n.x, _n.y, _n.z);
      if (esc) { const ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz); _v.fromBufferAttribute(P, i); const s = m.elements, sx = Math.hypot(s[0], s[1], s[2]), sy = Math.hypot(s[4], s[5], s[6]), sz = Math.hypot(s[8], s[9], s[10]); const X = _v.x * sx, Y = _v.y * sy, Z = _v.z * sz; if (ay > ax && ay > az) b.u.push(X / esc, Z / esc); else if (ax > az) b.u.push(Z / esc, Y / esc); else b.u.push(X / esc, Y / esc); } else b.u.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0);
      if (C) b.c.push(_c.r * C.getX(i) * t, _c.g * C.getY(i) * t, _c.b * C.getZ(i) * t); else b.c.push(_c.r * t, _c.g * t, _c.b * t); }
    if (geo.index) for (let i = 0; i < geo.index.count; i++) b.i.push(geo.index.getX(i) + o); else for (let i = 0; i < P.count; i++) b.i.push(i + o); return this; }
  fecha(cena, mats) { const L = []; for (const b of this.B.values()) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(b.n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(b.u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(b.c, 3)); g.setIndex(b.i); const m = new T.Mesh(g, mats[b.mat]); m.castShadow = b.mat !== 'brilho'; m.receiveShadow = true; m.matrixAutoUpdate = false; cena.add(m); L.push(m); } this.B.clear(); return L; } }
// caixa que afina para cima (paredes inclinadas egípcias); a base fica em y=0
export function tronco(w, h, d, k = .9, kz = k) { const g = new T.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > h / 2) { p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * kz); } g.computeVertexNormals(); return g; }
export const G = { cubo: new T.BoxGeometry(1, 1, 1), cil: new T.CylinderGeometry(1, 1, 1, 12), cil6: new T.CylinderGeometry(1, 1, 1, 6), bola: new T.SphereGeometry(1, 14, 10), bolinha: new T.SphereGeometry(1, 8, 6), cone: new T.ConeGeometry(1, 1, 12), cone4: new T.ConeGeometry(Math.SQRT1_2, 1, 4).rotateY(Math.PI / 4) };
export const torno = (pts, n = 14) => new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), n);
// pinta um torno por faixas de altura
export function faixas(geo, fn) { const p = geo.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { _c.set(fn(p.getX(i), p.getY(i), p.getZ(i))); c[i * 3] = _c.r; c[i * 3 + 1] = _c.g; c[i * 3 + 2] = _c.b; } geo.setAttribute('color', new T.BufferAttribute(c, 3)); return geo; }
