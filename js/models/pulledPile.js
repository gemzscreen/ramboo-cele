// Bored pile in clay pulled up (alpha method). No suction under the tip. No groundwater.
//   d  diameter, L  length, m;  c  undrained strength, kPa;  a  adhesion factor;  F  safety on the friction;  T  pull to be carried, kN;  concrete 24 kN/m^3
// Pure function. Qs, friction, W, weight, P, allowable pull, kN;  Ln, length for the pull T, m.
export function pulledPile({ d, L, c, a, F, T }) {
  if (!([d, L, c, a, F, T].every((x) => Number.isFinite(x) && x > 0) && a <= 1)) throw new RangeError('inputs out of range');
  const f = Math.PI * d * a * c; const w = 6 * Math.PI * d * d; return { Qs: f * L, W: w * L, P: (f * L) / F + w * L, Ln: T / (f / F + w) };
}
