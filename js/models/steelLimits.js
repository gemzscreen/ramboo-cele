// Limits on the tension steel of a singly reinforced rectangular beam, fy = 420 MPa.
//   b, d  width and effective depth, mm;  fc  concrete strength, MPa
// NSCP 2015: least area, Section 409.6.1.2; net tensile strain at least 0.004 for beams, Section 409.3.3.1, and 0.005 for phi = 0.90, Section 421.2.2.
// Pure function. Areas in mm^2.
export function steelLimits({ b, d, fc }) {
  if (!([b, d, fc].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const fy = 420; const beta1 = Math.min(0.85, Math.max(0.65, 0.85 - (0.05 * (fc - 28)) / 7)); const at = (strain) => (0.85 * fc * beta1 * b * d * (0.003 / (0.003 + strain))) / fy;
  const r1 = Math.sqrt(fc) / (4 * fy); const r2 = 1.4 / fy; return { beta1, r1, r2, least: Math.max(r1, r2) * b * d, most: at(0.004), tension: at(0.005), balanced: at(0.0021) };
}
