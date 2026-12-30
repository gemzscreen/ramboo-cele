// Steam that warms precast concrete. Steam of 100 degrees Celsius, 2257 kJ/kg on condensing; water 4.19 kJ/(kg K).
//   M  concrete, t;  c  its specific heat, kJ/(kg K);  a, b  temperature before and after, degrees Celsius;  e  share of the heat that reaches the concrete, percent
// Pure function. Q, heat for the concrete, MJ;  h, heat given by a kilogram of steam, kJ;  S, steam, kg.
export function steamHeat({ M, c, a, b, e }) {
  if (!([M, c, a, b, e].every((x) => Number.isFinite(x) && x > 0) && a < b && b < 100 && e <= 100)) throw new RangeError('inputs out of range');
  const Q = M * c * (b - a); const h = 2257 + 4.19 * (100 - b); return { Q, h, S: (1000 * Q * 100) / (e * h) };
}
