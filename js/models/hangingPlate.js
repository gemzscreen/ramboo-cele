// Plate that hangs from a hinge and is hit by a level jet of water. The water leaves along the plate.
//   d  jet, mm;  V  m/s;  W  weight of the plate, N;  L  length, y  height of the hinge above the jet, m
// Pure function. F, force on the upright plate, P, level force at the lower edge that holds it upright, N;  q, angle at rest, degrees.
export function hangingPlate({ d, V, W, L, y }) {
  if (!([d, V, W, L, y].every((x) => Number.isFinite(x) && x > 0) && y < L)) throw new RangeError('inputs out of range');
  const A = (Math.PI * d * d) / 4e6; const F = 1000 * A * V * V; const s = (2 * F * y) / (W * L); if (s >= 1) throw new RangeError('the plate swings all the way up'); const a = Math.asin(s); if (y / Math.cos(a) > L) throw new RangeError('the jet passes below the plate'); return { A, F, P: (F * y) / L, s, q: (a * 180) / Math.PI };
}
