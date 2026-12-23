// Rectangular beam with unbonded tendons, span to depth not over 35, tendons of 1860 MPa.
//   b, d  width and depth to the tendons, mm;  A  tendons, mm^2;  fc, fe  concrete, stress left in the tendons, MPa;  L  span, m
// Pure function. rho;  fps, MPa;  a, mm;  strain, net tensile strain;  M, design moment, kN.m;  w, design load, kN/m.
export function unbondedTendon({ b, d, A, fc, fe, L }) {
  if (!([b, d, A, fc, fe, L].every((x) => Number.isFinite(x) && x > 0) && fe < 1395)) throw new RangeError('inputs out of range');
  const rho = A / (b * d); const fps = Math.min(fe + 70 + fc / (100 * rho), fe + 420, 1674); const a = (A * fps) / (0.85 * fc * b); const b1 = Math.max(0.65, Math.min(0.85, 0.85 - (0.05 * (fc - 28)) / 7)); const strain = (0.003 * (d - a / b1)) / (a / b1); if (!(strain >= 0.005)) throw new RangeError('not tension controlled'); const M = (0.9 * A * fps * (d - a / 2)) / 1e6; return { rho, fps, a, strain, M, w: (8 * M) / (L * L), limited: fe + 70 + fc / (100 * rho) > Math.min(fe + 420, 1674) };
}
