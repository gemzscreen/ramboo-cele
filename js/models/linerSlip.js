// Dry sand on a plastic sheet: interface friction from a shear box and a long cover on a slope.
//   s  normal stress, t  shear stress at sliding, kPa;  b  slope, degrees;  F  wanted safety
// Pure function. k, friction factor;  a, friction angle, degrees;  S, factor of safety on the slope;  x, horizontal distance for 1 m of height, m.
export function linerSlip({ s, t, b, F }) {
  if (!([s, t, b, F].every((x) => Number.isFinite(x) && x > 0) && b < 90)) throw new RangeError('inputs out of range');
  const k = t / s; return { k, a: (Math.atan(k) * 180) / Math.PI, S: k / Math.tan((b * Math.PI) / 180), x: F / k };
}
