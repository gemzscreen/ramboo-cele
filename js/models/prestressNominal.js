// Flexural strength of a rectangular beam with bonded low-relaxation tendons only.
//   b, dp  width and depth to the tendons, mm;  Aps  tendon area, mm^2;  fc  concrete strength, fpu  tendon strength, MPa
// NSCP 2015 Section 420.3.2.3 (approximate fps, no other steel), Section 422.2.2 (stress block), phi = 0.90.
// Pure function. Stresses in MPa, a and c in mm, moments in kN.m.
export function prestressNominal({ b, dp, Aps, fc, fpu = 1860 }) {
  if (![b, dp, Aps, fc, fpu].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const beta1 = Math.min(0.85, Math.max(0.65, 0.85 - (0.05 * (fc - 28)) / 7)); const rho = Aps / (b * dp);
  const fps = fpu * (1 - ((0.28 / beta1) * rho * fpu) / fc); if (!(fps > 0)) throw new RangeError('too much steel');
  const a = (Aps * fps) / (0.85 * fc * b); const c = a / beta1; const Mn = (Aps * fps * (dp - a / 2)) / 1e6;
  return { beta1, rho, fps, a, c, eps: (0.003 * (dp - c)) / c, Mn, phiMn: 0.9 * Mn };
}
