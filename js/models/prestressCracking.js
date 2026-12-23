// Rectangular prestressed beam on a simple span: load at which the bottom loses its compression and load at which it cracks.
//   b, h  section, mm;  Pe  effective prestress, kN;  e  eccentricity, mm;  L  span, m;  fc  concrete strength, MPa
// Pure function. M0, moment for zero stress at the bottom, kN.m;  Mcr, cracking moment, kN.m;  ws, load besides the own weight that cracks the beam, kN/m.
export function prestressCracking({ b, h, Pe, e, L, fc }) {
  if (!([b, h, Pe, e, L, fc].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const S = (b * h * h) / 6; const fr = 0.62 * Math.sqrt(fc); const M0 = (Pe * (h / 6 + e)) / 1000; const Mr = (fr * S) / 1e6; const Mcr = M0 + Mr; const wb = (24 * b * h) / 1e6;
  return { S, fr, M0, Mr, Mcr, wb, ws: (8 * Mcr) / (L * L) - wb };
}
