// Long round steel rod that hangs in a dry shaft with a load at its end. Steel: 77 kN/m^3, 200 GPa.
//   d  mm;  L  m;  P  kN;  sa  allowed stress, MPa
// Pure function. A, mm^2;  p, stress from the load, w, from the rod itself at the top, s, at the top, MPa;  y, stretch, mm;  Lm, greatest length, m.
export function longRod({ d, L, P, sa }) {
  if (!([d, L, P, sa].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = (Math.PI * d * d) / 4; const p = (1000 * P) / A; if (p >= sa) throw new RangeError('the load alone is too much'); const w = 0.077 * L; return { A, p, w, s: p + w, y: ((p + w / 2) * L) / 200, Lm: (sa - p) / 0.077 };
}
