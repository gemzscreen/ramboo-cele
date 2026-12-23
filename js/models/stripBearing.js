// Ultimate bearing capacity of a strip footing with a level, vertical load: qu = c Nc + q Nq + 0.5 g B Ng.
//   B, D  width and depth of the footing, m;  c  cohesion, kPa;  phi  friction angle, degrees;  g  unit weight, kN/m^3
// Factors: Nq = e^(pi tan phi) tan^2(45 + phi/2), Nc = (Nq - 1)/tan phi, Ng = 2(Nq + 1) tan phi (Vesic). Pure function. Pressures in kPa.
export function stripBearing({ B, D, c, phi, g }) {
  if (!([B, D, phi, g].every((x) => Number.isFinite(x) && x > 0) && c >= 0 && phi < 50)) throw new RangeError('inputs out of range');
  const tan = Math.tan((phi * Math.PI) / 180); const Nq = Math.exp(Math.PI * tan) * Math.tan(((45 + phi / 2) * Math.PI) / 180) ** 2; const Nc = (Nq - 1) / tan; const Ng = 2 * (Nq + 1) * tan;
  const cohesion = c * Nc; const cover = g * D * Nq; const weight = 0.5 * g * B * Ng; return { Nq, Nc, Ng, cohesion, cover, weight, qu: cohesion + cover + weight };
}
