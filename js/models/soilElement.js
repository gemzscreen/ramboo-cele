// Element of sand without cohesion under effective stresses that are not principal.
//   s  on the level faces, x  on the upright faces, t  shear, kPa;  f  friction angle, degrees
// Pure function. a, b, larger and smaller principal stress, R, radius of the circle, kPa;  m, friction angle in use, degrees;  k, safety;  o, turn of the larger principal stress from the vertical, degrees.
export function soilElement({ s, x, t, f }) {
  if (!([s, x, t, f].every((x) => Number.isFinite(x) && x > 0) && x < s && f < 90)) throw new RangeError('inputs out of range');
  const C = (s + x) / 2; const R = Math.hypot((s - x) / 2, t); if (R >= C) throw new RangeError('tension'); const m = (Math.asin(R / C) * 180) / Math.PI; return { C, R, a: C + R, b: C - R, m, k: Math.tan((f * Math.PI) / 180) / Math.tan((m * Math.PI) / 180), o: (Math.atan2(2 * t, s - x) * 90) / Math.PI };
}
