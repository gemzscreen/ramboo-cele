// Upright gate with a hinge at its foot, held by a cable from its top edge.
//   b  width, h  height, y  water depth, m;  t  angle of the cable from the horizontal, degrees;  S  strength of the cable, kN
// Pure function. F, water force, kN;  T, tension, kN;  Y, depth at which the cable reaches S, m.
export function cableHeldGate({ b, h, y, t, S }) {
  if (!([b, h, y, t, S].every((x) => Number.isFinite(x) && x > 0) && y <= h && t < 90)) throw new RangeError('inputs out of range');
  const c = Math.cos((t * Math.PI) / 180); const F = (9.81 * b * y * y) / 2; return { c, F, M: (F * y) / 3, T: (F * y) / (3 * h * c), Y: Math.cbrt((6 * h * c * S) / (9.81 * b)) };
}
