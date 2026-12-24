// Dry sand in a triaxial cell under equal pressure all round. The side pressure is lowered while the vertical stress stays.
//   p  first pressure, kPa;  phi  friction angle, degrees
// Pure function. K, Rankine active coefficient;  s3, side pressure at failure, dev, deviator stress, tf, shear stress and sf, normal stress on the failure plane, kPa.
export function sideUnload({ p, phi }) {
  if (!([p, phi].every((x) => Number.isFinite(x) && x > 0) && phi < 50)) throw new RangeError('inputs out of range');
  const f = (phi * Math.PI) / 180; const K = (1 - Math.sin(f)) / (1 + Math.sin(f)); const s3 = K * p; const dev = p - s3; const tf = (dev / 2) * Math.cos(f); return { K, s3, dev, tf, sf: (p + s3) / 2 - (dev / 2) * Math.sin(f) };
}
