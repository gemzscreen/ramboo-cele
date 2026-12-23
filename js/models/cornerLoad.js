// Rigid rectangular footing under a load off its center both ways; the soil can push but not pull.
//   P  kN;  B, L  sides along x and y, m;  x, y  place of the load from the center, m
// Pure function. q(u, w), pressure at a point, kPa, zero where the footing lifts;  max, min, kPa;  mean;  lifts;  part, share of the base that still presses, percent;  use, |x|/(B/6) + |y|/(L/6).
// With a corner lifted the plane of pressure is found by Newton steps on a grid of 60 by 60 cells.
export function cornerLoad({ P, B, L, x, y }) {
  if (!([P, B, L].every((x) => Number.isFinite(x) && x > 0) && Math.abs(x) <= 0.36 * B && Math.abs(y) <= 0.36 * L)) throw new RangeError('inputs out of range');
  const use = Math.abs(x) / (B / 6) + Math.abs(y) / (L / 6); const mean = P / (B * L);
  // Plane: p = mean(k0 + k1 s + k2 t), with s = 2x/B and t = 2y/L from -1 to 1.
  const g = [(2 * x) / B, (2 * y) / L]; const k = [1, 3 * g[0], 3 * g[1]]; let part = 100;
  if (use > 1) {
    const N = 60; const at = Array.from({ length: N }, (_, i) => (2 * (i + 0.5)) / N - 1);
    for (let turn = 0; turn < 60; turn += 1) {
      const f = [-1, -g[0], -g[1]]; const J = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; let wet = 0;
      for (const s of at) for (const t of at) { const p = k[0] + k[1] * s + k[2] * t; const half = (Math.abs(k[1]) + Math.abs(k[2])) / N; const c = Math.min(1, Math.max(0, 0.5 + p / (2 * half))); if (c <= 0) continue; const z = [1, s, t]; const push = p >= half ? p : ((p + half) ** 2) / (4 * half); wet += c; for (let i = 0; i < 3; i += 1) { f[i] += (push * z[i]) / (N * N); for (let j = 0; j < 3; j += 1) J[i][j] += (c * z[i] * z[j]) / (N * N); } }
      part = (100 * wet) / (N * N);
      const det = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]); const D = det(J);
      const step = [0, 1, 2].map((i) => det(J.map((row, a) => row.map((h, b) => (b === i ? f[a] : h)))) / D);
      for (let i = 0; i < 3; i += 1) k[i] -= step[i];
      if (Math.max(...step.map(Math.abs)) < 1e-9) break;
    }
  }
  const q = (u, w) => Math.max(0, mean * (k[0] + (k[1] * 2 * u) / B + (k[2] * 2 * w) / L)); const all = [-1, 1].flatMap((a) => [-1, 1].map((b) => q((a * B) / 2, (b * L) / 2)));
  return { q, max: Math.max(...all), min: Math.min(...all), mean, lifts: use > 1, part, use };
}
