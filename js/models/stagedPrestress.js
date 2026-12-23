// Precast prestressed member checked at its bottom fibre at midspan. Concrete 24 kN/m^3, losses 18% of the force at transfer.
//   A  10^3 mm^2;  I  10^6 mm^4;  yb  mm, centroid above the bottom;  e  mm, tendon below the centroid;  Pi  force at transfer, kN;  L  span, m;  w  added load, kN/m;  fc  MPa
// Pure function, compression positive, MPa. f1 at transfer;  f2 with the added load after losses;  wmax, added load that brings the tension to 0.62 sqrt(fc), kN/m.
export function stagedPrestress({ A, I, yb, e, Pi, L, w, fc }) {
  if (!([A, I, yb, e, Pi, L, w, fc].every((x) => Number.isFinite(x) && x > 0) && e < yb)) throw new RangeError('inputs out of range');
  const S = I / yb; const self = 0.024 * A; const M0 = (self * L * L) / 8; const p1 = Pi / A + (Pi * e) / (1000 * S); const p2 = 0.82 * p1; const limit = 0.62 * Math.sqrt(fc);
  return { S, self, M0, p1, p2, limit, f1: p1 - M0 / S, f2: p2 - ((self + w) * L * L) / 8 / S, wmax: (8 * (p2 + limit) * S) / (L * L) - self };
}
