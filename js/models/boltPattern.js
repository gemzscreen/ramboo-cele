// Bolts in two columns that carry a vertical load beside them, by the elastic method.
//   n  rows;  p  between rows, g  between columns, e  load from the middle of the group, mm;  P  kN, down;  d  bolt diameter, mm
// Pure function. bolts [{ x, y, fx, fy, F }], x to the right and y upward from the middle, force of the plate on the bolt, kN;  J, mm^2;  direct, kN per bolt;  M, kN·mm;  worst, Fmax;  stress, MPa;  ic, place where the plate does not move, mm left of the middle.
export function boltPattern({ n, p, g, e, P, d }) {
  if (!(Number.isInteger(n) && n >= 1 && [p, g, P, d].every((q) => Number.isFinite(q) && q > 0) && e >= 0)) throw new RangeError('inputs out of range');
  const spots = []; for (let i = 0; i < n; i++) for (const s of [-1, 1]) spots.push({ x: (s * g) / 2, y: ((n - 1) / 2 - i) * p });
  const J = spots.reduce((a, b) => a + b.x ** 2 + b.y ** 2, 0); const M = P * e; const direct = P / (2 * n);
  const bolts = spots.map((b) => { const fx = (M * b.y) / J; const fy = -direct - (M * b.x) / J; return { ...b, fx, fy, F: Math.hypot(fx, fy) }; });
  const worst = bolts.reduce((a, b) => (b.F > a.F + 1e-9 ? b : a)); return { bolts, J, M, direct, worst, Fmax: worst.F, stress: (4000 * worst.F) / (Math.PI * d * d), ic: e > 0 ? J / (2 * n * e) : Infinity };
}
