// Two equal, well mixed basins in a row; clean water flows through both. The first starts with salt, the second is clean.
//   V  volume of each, Q  flow, m^3 and m^3/h;  M  salt at the start, kg;  t  h
// Pure function. m1, m2, salt in the basins, kg;  tm, time of the most salt in the second, h.
export function secondBasin({ V, Q, M, t }) {
  if (!([V, Q, M, t].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const x = (Q * t) / V; return { x, m1: M * Math.exp(-x), m2: M * x * Math.exp(-x), tm: V / Q };
}
