// Settlement of a square footing on sand by the strain influence diagram: 0 at the base, 0.6 at B/2, 0 at 2B.
//   B  width, D  depth, m;  y  kN/m^3;  q  pressure at the base, kPa;  E1  modulus from the base to B/2, E2  from B/2 to 2B, MPa;  t  years
// Pure function. q0, qn, net pressure, kPa;  C1;  C2;  sum, m/MPa;  S0, first settlement, S, after t years, mm.
export function strainInfluence({ B, D, y, q, E1, E2, t }) {
  if (!([B, D, y, q, E1, E2].every((x) => Number.isFinite(x) && x > 0) && t >= 0.1)) throw new RangeError('inputs out of range');
  const q0 = y * D; const qn = q - q0; if (!(qn > q0)) throw new RangeError('too little load'); const C1 = 1 - (0.5 * q0) / qn; const C2 = 1 + 0.2 * Math.log10(t / 0.1); const a1 = 0.15 * B; const a2 = 0.45 * B; const sum = a1 / E1 + a2 / E2; const S0 = C1 * qn * sum; return { q0, qn, C1, C2, a1, a2, sum, S0, S: C2 * S0 };
}
