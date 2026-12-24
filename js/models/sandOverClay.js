// Square footing on sand above soft clay: check of the clay with the 2:1 spread.
//   Q  net load, kN;  B  footing, z  from its base to the clay, m;  su  undrained strength of the clay, kPa;  F0  wanted safety
// Pure function. p, pressure on the clay, kPa;  qc, net capacity of the clay for a square, kPa;  F, safety;  Qm, load for F0, kN.
export function sandOverClay({ Q, B, z, su, F0 }) {
  if (!([Q, B, z, su, F0].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = (B + z) ** 2; const qc = 6.17 * su; return { A, p: Q / A, qc, F: (qc * A) / Q, Qm: (qc * A) / F0 };
}
