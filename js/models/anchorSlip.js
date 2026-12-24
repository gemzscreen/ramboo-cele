// Post-tensioned straight tendon without friction whose wedges slip when the jack lets go.
//   L  tendon, m;  f  stress at the jack, MPa;  u  slip, mm;  E  GPa;  p  largest loss allowed, %
// Pure function. e, stretch at the jack, mm;  df, loss, MPa;  Lm, shortest tendon for the allowed loss, m.
export function anchorSlip({ L, f, u, E, p }) {
  if (!([L, f, u, E, p].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { e: (f * L) / E, df: (u * E) / L, Lm: (100 * u * E) / (p * f) };
}
