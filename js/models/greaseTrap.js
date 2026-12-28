// Grease trap: drops of grease that rise while the water crosses the tank (Stokes, Hazen).
//   Q  L/s;  L  length of the tank, m;  d  size of the drops, thousandths of a mm;  T  water, °C.  The tank is 0.6 m wide with 0.6 m of water; grease is 100 kg/m³ lighter than water.
// Pure function. vs  rise, mm/s;  u  speed of the water, mm/s;  part  share of these drops caught;  dmin  smallest drop that is always caught;  stay  min.
export function greaseTrap({ Q, L, d, T }) {
  if (!([Q, L, d, T].every((x) => Number.isFinite(x) && x >= 0) && Q > 0 && L > 0 && d > 0)) throw new RangeError('inputs out of range');
  const mu = 2.414e-5 * 10 ** (247.8 / (T + 133.15)); const k = (9.81 * 100) / (18 * mu); const vs = k * (d * 1e-6) ** 2; const over = Q / 1000 / (0.6 * L);
  return { mu, vs: 1000 * vs, u: Q / 0.36, part: Math.min(1, vs / over), dmin: 1e6 * Math.sqrt(over / k), stay: (0.36 * L * 1000) / Q / 60 };
}
