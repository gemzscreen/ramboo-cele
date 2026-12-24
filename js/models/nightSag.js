// Sag curve long enough for the headlights: lamps 0.6 m high, beam 1 degree upward (S shorter than the curve).
//   g1  grade down, g2  grade up, %;  S  sight distance, m
// Pure function. A, change of grade, %;  L, least length, m.
export function nightSag({ g1, g2, S }) {
  if (!([g1, g2, S].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = g1 + g2; const L = (A * S * S) / (120 + 3.5 * S); if (L < S) throw new RangeError('the sight distance is longer than the curve'); return { A, L, K: L / A };
}
