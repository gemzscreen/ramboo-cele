// Singly reinforced beam whose strain falls between tension control and compression control, tied, fy = 420 MPa, f'c up to 28 MPa.
//   b, d  mm;  As  mm^2;  fc  MPa
// Pure function. a, c, mm;  et, net tensile strain in thousandths;  phi = 0.65 + 0.25(et - 0.002)/0.003 between the two;  Mn, Mu = phi Mn, kN.m.
export function transitionPhi({ b, d, As, fc }) {
  if (!([b, d, As, fc].every((x) => Number.isFinite(x) && x > 0) && fc <= 28)) throw new RangeError('inputs out of range');
  const a = (As * 420) / (0.85 * fc * b); const c = a / 0.85; const e = (0.003 * (d - c)) / c; const phi = Math.min(0.9, Math.max(0.65, 0.65 + (0.25 * (e - 0.002)) / 0.003)); const Mn = (As * 420 * (d - a / 2)) / 1e6; return { a, c, et: 1000 * e, phi, Mn, Mu: phi * Mn };
}
