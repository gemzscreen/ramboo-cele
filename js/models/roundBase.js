// Round footing of a mast or tank with a side force, pressed on its whole area.
//   D  diameter, z  height of the force above the underside, m;  P  all vertical load, H  side force, kN
// Pure function. e, m;  q, largest pressure, q2, least, kPa;  Dm, diameter at which the least pressure is zero, m;  F, safety against overturning.
export function roundBase({ D, z, P, H }) {
  if (!([D, z, P, H].every((x) => Number.isFinite(x) && x > 0) && (8 * H * z) / P <= D)) throw new RangeError('inputs out of range');
  const e = (H * z) / P; const p = (4 * P) / (Math.PI * D * D); return { e, p, q: p * (1 + (8 * e) / D), q2: p * (1 - (8 * e) / D), Dm: 8 * e, F: D / (2 * e) };
}
