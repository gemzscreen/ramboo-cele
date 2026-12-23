// Rectangular pretensioned beam with a straight tendon: force limits at the ends at transfer, where the moment of the loads is zero.
//   b, h, e  mm;  fci  strength at transfer, MPa;  R  force left after losses, percent
// Pure function. Limits: tension 0.50 sqrt(fci), compression 0.70 fci. ft, fb, MPa;  Pt, force for the top, Pb, for the bottom, P, the smaller, kN;  M0, moment for zero stress at the bottom with R% of P, kN.m.
export function endForce({ b, h, e, fci, R }) {
  if (!([b, h, e, fci, R].every((x) => Number.isFinite(x) && x > 0) && 6 * e > h)) throw new RangeError('inputs out of range');
  const A = b * h; const ft = 0.5 * Math.sqrt(fci); const fb = 0.7 * fci; const Pt = (ft * A) / ((6 * e) / h - 1) / 1000; const Pb = (fb * A) / ((6 * e) / h + 1) / 1000; const P = Math.min(Pt, Pb); return { A, ft, fb, Pt, Pb, P, M0: ((R / 100) * P * (h / 6 + e)) / 1000 };
}
