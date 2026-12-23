// Concrete dam with a vertical upstream face, for one meter of its length. No tailwater, earth pressure or earthquake.
//   H  height, t  top width, B  base width, h  water depth, m;  mu  friction;  u  uplift at the heel, percent of the full water pressure, zero at the toe;  gc  unit weight of concrete, kN/m^3
// Pure function. W, F, U, N, kN;  RM, OM about the toe, kN·m;  x, resultant from the toe, m;  over, slide, factors of safety;  qToe, qHeel, kPa;  bearing, length in contact, m.
export function damStands({ H, t, B, h, mu, u, gc = 24 }) {
  if (!([H, t, B, mu, gc].every((q) => Number.isFinite(q) && q > 0) && t <= B && h >= 0 && h <= H && u >= 0 && u <= 100)) throw new RangeError('inputs out of range');
  const W1 = gc * t * H; const W2 = (gc * (B - t) * H) / 2; const W = W1 + W2; const F = (9.81 * h * h) / 2; const U = (9.81 * h * B * u) / 200; const N = W - U;
  const RM = W1 * (B - t / 2) + (W2 * 2 * (B - t)) / 3; const OM = (F * h) / 3 + (U * 2 * B) / 3; const x = N > 0 ? (RM - OM) / N : -1; const e = B / 2 - x;
  let qToe = 0; let qHeel = 0; let bearing = 0; if (x > 0 && Math.abs(e) <= B / 6) { qToe = (N / B) * (1 + (6 * e) / B); qHeel = (N / B) * (1 - (6 * e) / B); bearing = B; } else if (x > 0) { const near = Math.min(x, B - x); bearing = 3 * near; if (e > 0) qToe = (2 * N) / bearing; else qHeel = (2 * N) / bearing; }
  return { W, F, U, N, RM, OM, x, e, over: OM > 0 ? RM / OM : Infinity, slide: F > 0 ? (mu * N) / F : Infinity, qToe, qHeel, bearing, middle: x > 0 && Math.abs(e) <= B / 6 };
}
