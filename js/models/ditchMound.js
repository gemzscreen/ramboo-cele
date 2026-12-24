// Water table between two parallel ditches that reach down to level clay, with steady rain that seeps in (Dupuit).
//   L  between the ditches, m;  N  rain that seeps in, mm/day;  k  permeability, m/day;  H  water in the ditches, G  ground, m above the clay
// Pure function. h, highest water, halfway, m above the clay;  q, flow into a ditch from one side, L/day for each meter of ditch;  Lm, largest distance that keeps the water 1 m below the ground, m;  at(x), water at x m from one ditch, m.
export function ditchMound({ L, N, k, H, G }) {
  if (!([L, N, k, H, G].every((x) => Number.isFinite(x) && x > 0) && G > H)) throw new RangeError('inputs out of range');
  const s = N / 1000 / k; const at = (x) => Math.sqrt(H * H + s * x * (L - x)); return { h: at(L / 2), q: (N * L) / 2, Lm: G - 1 > H ? 2 * Math.sqrt(((G - 1) ** 2 - H * H) / s) : 0, at };
}
