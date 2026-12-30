// Square concrete member in pure tension.
//   a  side, mm;  N, d  bars and their diameter, mm;  t  tensile strength of the concrete, y  yield stress, MPa;  m  ratio of the moduli
// Pure function. A, steel, mm^2;  C, pull at the first crack, P, design strength, kN;  s, steel stress just before, f, just after the crack, MPa.
export function concreteHanger({ a, N, d, t, y, m }) {
  if (!(Number.isInteger(N) && N > 0 && [a, d, t, y, m].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = (N * Math.PI * d * d) / 4; const C = (t * (a * a + (m - 1) * A)) / 1000; const f = (1000 * C) / A; if (f >= y) throw new RangeError('too little steel'); return { A, C, s: m * t, f, P: (0.9 * y * A) / 1000 };
}
