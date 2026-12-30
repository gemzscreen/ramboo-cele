// Normally consolidated clay without cohesion, sheared with the drain closed after full consolidation.
//   s  cell pressure = consolidation pressure, kPa;  f  effective friction angle, degrees;  A  pore pressure coefficient at failure
// Pure function. q, added axial stress at failure, c, undrained shear strength, u, pore pressure, e1, e3, effective principal stresses, kPa;  t, friction angle in total stresses, degrees.
export function closedDrain({ s, f, A }) {
  if (!([s, f, A].every((x) => Number.isFinite(x)) && s > 0 && f > 0 && f < 90 && A >= 0)) throw new RangeError('inputs out of range');
  const k = Math.sin((f * Math.PI) / 180); const q = (2 * s * k) / (1 - k + 2 * A * k); const u = A * q; const e3 = s - u; return { k, q, c: q / 2, u, e3, e1: e3 + q, t: (Math.asin(q / (2 * s + q)) * 180) / Math.PI };
}
