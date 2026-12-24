// Modulus of elasticity of concrete from a cylinder of 150 mm: chord between a strain of 50 millionths and 40% of the strength.
//   P  load at failure, P1  load at 50 millionths, kN;  e2  strain at 40% of the failure load, millionths
// Pure function. fc, s1, s2, MPa;  E, measured, Ec, by the code rule 4700 sqrt(fc), GPa.
export function chordModulus({ P, P1, e2 }) {
  if (!([P, P1, e2].every((x) => Number.isFinite(x) && x > 0) && e2 > 50 && P1 < 0.4 * P)) throw new RangeError('inputs out of range');
  const A = (Math.PI * 150 * 150) / 4; const fc = (1000 * P) / A; const s1 = (1000 * P1) / A; const s2 = 0.4 * fc; return { A, fc, s1, s2, E: (1000 * (s2 - s1)) / (e2 - 50), Ec: 4.7 * Math.sqrt(fc) };
}
