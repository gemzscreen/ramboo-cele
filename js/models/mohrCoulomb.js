// Triaxial stresses against the Mohr-Coulomb strength of a soil.
//   c  cohesion (kPa)   phi  friction angle (deg)   s3, s1  minor and major principal stress (kPa)
// Pure function. `used` is the share of the deviator stress at failure, in percent.
export function mohrCoulomb({ c, phi, s3, s1 }) {
  if (![c, phi, s3, s1].every(Number.isFinite) || c < 0 || !(phi > 0 && phi < 90) || !(s3 > 0) || s1 < s3) throw new RangeError('invalid stress input');
  const t = Math.tan(((45 + phi / 2) * Math.PI) / 180);
  const s1f = s3 * t * t + 2 * c * t;
  return { s1f, deviatorF: s1f - s3, deviator: s1 - s3, used: (100 * (s1 - s3)) / (s1f - s3), theta: 45 + phi / 2, tauMax: (s1 - s3) / 2 };
}
