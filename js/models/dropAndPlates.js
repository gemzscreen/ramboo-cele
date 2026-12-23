// Surface tension: a drop, a soap bubble, and water between two upright plates.
//   st  surface tension of the water, N/m;  d  diameter of the drop, mm;  sb  surface tension of the soap water, N/m;  db  diameter of the bubble, mm;  g  gap between the plates, mm. Clean glass, contact angle 0.
// Pure function. pd, pressure in the drop above the air, Pa;  pb, in the bubble, Pa;  h, rise between the plates, mm.
export function dropAndPlates({ st, d, sb, db, g }) {
  if (!([st, d, sb, db, g].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { pd: (4000 * st) / d, pb: (8000 * sb) / db, h: (2000000 * st) / (9810 * g) };
}
