// One step along a rectangular canal whose depth changes slowly (direct step method, Manning).
//   Q  m^3/s;  b  width, y1  depth at the dam, y2  depth farther up, m;  n  Manning;  S  slope of the bed, m per km
// Pure function. E1, specific energy at the dam, m;  Sf, mean friction slope, m per km;  x, distance, m.
export function stepCanal({ Q, b, n, S, y1, y2 }) {
  if (!([Q, b, n, S, y1, y2].every((x) => Number.isFinite(x) && x > 0) && y2 < y1)) throw new RangeError('inputs out of range');
  const at = (y) => { const V = Q / (b * y); const Rh = (b * y) / (b + 2 * y); return { V, Rh, E: y + (V * V) / 19.62, Sf: 1000 * ((n * V) / Rh ** (2 / 3)) ** 2, Fr: V / Math.sqrt(9.81 * y) }; }; const [a, c] = [at(y1), at(y2)]; if (a.Fr >= 1 || c.Fr >= 1 || c.Sf >= S) throw new RangeError('not a backwater curve'); const Sf = (a.Sf + c.Sf) / 2;
  return { V1: a.V, V2: c.V, R1: a.Rh, R2: c.Rh, E1: a.E, E2: c.E, S1: a.Sf, S2: c.Sf, Fr2: c.Fr, Sf, x: (1000 * (a.E - c.E)) / (S - Sf) };
}
