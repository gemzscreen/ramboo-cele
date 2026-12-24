// Rows of parallel ditches down to level clay, with steady rain that seeps in (Dupuit).
//   L  between the ditches, m;  N  mm/day;  k  permeability, m/day;  H  water in the ditches, G  ground above the clay, t  soil to keep dry, m
// Pure function. h, highest water above the clay, m;  q, water that one ditch gets from both sides, L/day for each meter;  Lm, distance that keeps t dry, m.
export function ditchRow({ L, N, k, H, G, t }) {
  if (!([L, N, k, H, G, t].every((x) => Number.isFinite(x) && x > 0) && G - t > H)) throw new RangeError('inputs out of range');
  const s = N / 1000 / k; return { h: Math.sqrt(H * H + (s * L * L) / 4), q: N * L, Lm: 2 * Math.sqrt(((G - t) ** 2 - H * H) / s) };
}
