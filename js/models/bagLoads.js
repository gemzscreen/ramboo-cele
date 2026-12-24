// Margin over the mean total mass of n independent, normally distributed bags.
//   n  bags;  s  standard deviation of one bag, kg;  p  chance of a larger total, % (1 or 5)
// Pure function. z;  st, standard deviation of the total, M, margin, kg.
export function bagLoads({ n, s, p }) {
  if (!(Number.isInteger(n) && n > 0 && s > 0 && (p === 1 || p === 5))) throw new RangeError('inputs out of range');
  const z = p === 1 ? 2.326 : 1.645; const st = s * Math.sqrt(n); return { z, st, M: z * st };
}
