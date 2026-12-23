// Independent tries, each with the same chance: how many give the wanted chance of at least one success.
//   p  chance of one try, percent;  C  wanted chance, percent
// Pure function. x, not rounded;  n, whole number.
export function boreholeCount({ p, C }) {
  if (!([p, C].every((x) => Number.isFinite(x) && x > 0) && p < 100 && C < 100)) throw new RangeError('inputs out of range');
  const x = Math.log(1 - C / 100) / Math.log(1 - p / 100); return { x, n: Math.ceil(x - 1e-9) };
}
