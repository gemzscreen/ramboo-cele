// Normal and shear stress on a plane in dry soil, against its Mohr-Coulomb strength.
//   s1, s3  vertical and horizontal principal stresses, kPa;  a  plane above the horizontal, degrees;  c  cohesion, kPa;  phi  friction angle, degrees
// Pure function. sn, t and strength in kPa;  FS = strength / shear stress on this plane.
export function stressOnPlane({ s1, s3, a, c, phi }) {
  if (!([s1, s3, a, c, phi].every((x) => Number.isFinite(x) && x > 0) && s1 > s3 && a < 90 && phi < 90)) throw new RangeError('inputs out of range');
  const rad = Math.PI / 180; const mid = (s1 + s3) / 2; const R = (s1 - s3) / 2; const sn = mid + R * Math.cos(2 * a * rad); const t = R * Math.sin(2 * a * rad); const strength = c + sn * Math.tan(phi * rad);
  return { mid, R, sn, t, strength, FS: strength / t };
}
