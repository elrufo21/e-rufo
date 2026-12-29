// Formas de la nube de puntos. La usan la portada y la sección "Así trabajamos".
type P = [number, number, number, number]; // x, y, z y si lleva acento
export const N = 2200;

const linea = (o: P[], x1: number, y1: number, x2: number, y2: number, a = 0, z = 0, paso = 0.022) => {
  const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / paso));
  for (let i = 0; i <= n; i++) o.push([x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n, z, a]);
};
const caja = (o: P[], x: number, y: number, w: number, h: number, a = 0, z = 0) => {
  linea(o, x, y, x + w, y, a, z); linea(o, x, y + h, x + w, y + h, a, z);
  linea(o, x, y, x, y + h, a, z); linea(o, x + w, y, x + w, y + h, a, z);
};
const lleno = (o: P[], x: number, y: number, w: number, h: number, a = 0, z = 0, paso = 0.034) => {
  const nx = Math.max(1, Math.round(w / paso)), ny = Math.max(1, Math.round(h / paso));
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) o.push([x + (w * i) / nx, y + (h * j) / ny, z, a]);
};

export const web = () => {
  const o: P[] = [];
  caja(o, -1, -0.75, 2, 1.5); linea(o, -1, -0.58, 1, -0.58);
  for (let i = 0; i < 3; i++) lleno(o, -0.94 + i * 0.09, -0.69, 0.03, 0.03, 0, 0, 0.015);
  lleno(o, -0.85, -0.42, 0.75, 0.06, 0, 0.1, 0.022); lleno(o, -0.85, -0.28, 0.55, 0.06, 0, 0.1, 0.022);
  lleno(o, -0.85, -0.1, 0.34, 0.11, 1, 0.22, 0.02);
  lleno(o, 0.1, -0.44, 0.74, 0.45, 0, 0.14, 0.05);
  for (let i = 0; i < 3; i++) { caja(o, -0.85 + i * 0.585, 0.18, 0.52, 0.42, 0, 0.1); linea(o, -0.79 + i * 0.585, 0.5, -0.5 + i * 0.585, 0.5, 0, 0.1); }
  return o;
};
export const video = () => {
  const o: P[] = [];
  caja(o, -1, -0.75, 2, 1.12);
  for (let i = 0; i <= 26; i++) { const x = -0.2 + i * 0.02, h = 0.3 * (1 - i / 26); linea(o, x, -0.19 - h, x, -0.19 + h, 1, 0.24, 0.024); }
  linea(o, -0.55, 0.22, 0.55, 0.22, 0, 0.12, 0.012); linea(o, -0.35, 0.28, 0.35, 0.28, 0, 0.12, 0.012);
  let x = -1;
  for (const w of [0.42, 0.28, 0.6, 0.34, 0.24]) { caja(o, x, 0.47, w, 0.13); lleno(o, x + 0.03, 0.5, w - 0.06, 0.07, 0, 0, 0.04); x += w + 0.03; }
  for (let i = 0; i < 80; i++) { const h = 0.02 + 0.055 * Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23)); linea(o, -1 + i * 0.0253, 0.72 - h, -1 + i * 0.0253, 0.72 + h); }
  linea(o, 0.12, 0.42, 0.12, 0.82, 1, 0.1, 0.012);
  return o;
};
export const juego = () => {
  const o: P[] = [];
  const bloque = (x: number, y: number, a = 0) => { for (const z of [-0.09, 0.09]) caja(o, x, y, 0.18, 0.18, a, z); };
  for (let i = 0; i < 11; i++) if (i !== 4 && i !== 5) bloque(-1 + i * 0.182, 0.55);
  for (let i = 0; i < 3; i++) for (let j = 0; j <= i; j++) bloque(0.27 + i * 0.182, 0.368 - j * 0.182);
  bloque(-0.36, 0.02); bloque(-0.178, 0.02);
  const px = ['.XXXX.', 'XXXXXX', 'X.XX.X', 'XXXXXX', '.XXXX.', '.X..X.'];
  px.forEach((f, j) => [...f].forEach((c, i) => { if (c === 'X') lleno(o, -0.42 + i * 0.05, -0.36 + j * 0.05, 0.036, 0.036, 1, 0.05, 0.018); }));
  linea(o, 0.9, 0.55, 0.9, -0.55, 0, 0, 0.014);
  for (let i = 0; i < 12; i++) linea(o, 0.9, -0.55 + i * 0.022, 0.9 - 0.3 * (1 - Math.abs(i - 5.5) / 6), -0.55 + i * 0.022, 1, 0, 0.03);
  for (const [cx, cy] of [[-0.72, 0.3], [-0.05, -0.3], [0.2, -0.42]]) for (let i = 0; i < 26; i++) o.push([cx + 0.06 * Math.cos(i * 0.2417), cy + 0.08 * Math.sin(i * 0.2417), 0, 0]);
  return o;
};
export const tres = () => {
  const o: P[] = [];
  for (let i = 0; i < 52; i++) for (let j = 0; j < 40; j++) {
    const u = (i / 52) * Math.PI * 2, v = (j / 40) * Math.PI * 2, r = 0.64 + 0.27 * Math.cos(v);
    o.push([r * Math.cos(u), r * Math.sin(u), 0.27 * Math.sin(v), i % 13 === 0 ? 1 : 0]);
  }
  return o;
};

export const ajustar = (o: P[]) => { // mismo número de puntos en cada forma
  const s = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) s.set(o[Math.floor((i * o.length) / N)], i * 4);
  return s;
};


export const mensaje = () => {
  const o: P[] = [];
  caja(o, -0.95, -0.7, 1.45, 0.72); linea(o, -0.7, 0.02, -0.82, 0.22); linea(o, -0.82, 0.22, -0.48, 0.02);
  lleno(o, -0.78, -0.52, 1.1, 0.05, 0, 0.08, 0.022); lleno(o, -0.78, -0.36, 0.95, 0.05, 0, 0.08, 0.022); lleno(o, -0.78, -0.2, 0.5, 0.05, 1, 0.16, 0.02);
  caja(o, 0.1, 0.3, 0.85, 0.4, 0, 0.2);
  for (let i = 0; i < 3; i++) lleno(o, 0.32 + i * 0.18, 0.47, 0.06, 0.06, 1, 0.28, 0.015);
  return o;
};
export const propuesta = () => {
  const o: P[] = [];
  linea(o, -0.65, -0.85, 0.4, -0.85); linea(o, 0.4, -0.85, 0.65, -0.6); linea(o, 0.65, -0.6, 0.65, 0.85); linea(o, 0.65, 0.85, -0.65, 0.85); linea(o, -0.65, 0.85, -0.65, -0.85);
  linea(o, 0.4, -0.85, 0.4, -0.6); linea(o, 0.4, -0.6, 0.65, -0.6);
  lleno(o, -0.48, -0.66, 0.62, 0.07, 0, 0.08, 0.022);
  for (let i = 0; i < 4; i++) {
    const y = -0.36 + i * 0.2;
    linea(o, -0.48, y, -0.43, y + 0.05, 1, 0.12, 0.01); linea(o, -0.43, y + 0.05, -0.34, y - 0.06, 1, 0.12, 0.01);
    lleno(o, -0.22, y - 0.02, 0.68 - (i % 2) * 0.16, 0.04, 0, 0.08, 0.022);
  }
  lleno(o, 0.02, 0.5, 0.44, 0.17, 1, 0.2, 0.022);
  return o;
};

const colores = ['#f4f1ea', '#ff6a3d'];
const leerColores = () => {
  const s = getComputedStyle(document.documentElement);
  colores[0] = s.getPropertyValue('--color-tinta').trim() || colores[0];
  colores[1] = s.getPropertyValue('--color-punto').trim() || colores[1];
};
leerColores();
document.addEventListener('tema', leerColores);

/** Pinta los puntos en un lienzo ya escalado, con giro ay (horizontal) y ax (vertical). */
export const pintar = (c: CanvasRenderingContext2D, pts: Float32Array, w: number, h: number, ay: number, ax: number) => {
  const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax), esc = Math.min(w * 0.41, h * 0.5), g = Math.max(1.5, w / 300);
  c.clearRect(0, 0, w, h);
  for (const acento of [0, 1]) {
    c.fillStyle = colores[acento];
    for (let i = 0; i < N; i++) {
      const q = i * 4;
      if (pts[q + 3] !== acento) continue;
      const x = pts[q] * cy + pts[q + 2] * sy, z1 = -pts[q] * sy + pts[q + 2] * cy;
      const y = pts[q + 1] * cx - z1 * sx, z = pts[q + 1] * sx + z1 * cx, f = 2.9 / (2.9 - z);
      c.globalAlpha = Math.min(1, Math.max(0.18, (acento ? 0.9 : 0.66) + z * 0.6));
      c.fillRect(w / 2 + x * f * esc, h / 2 + y * f * esc, g * f, g * f);
    }
  }
  c.globalAlpha = 1;
};
