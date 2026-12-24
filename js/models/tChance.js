// Chance of a t value at least this far from zero, on either side, when there is no real difference (two-tailed P).
//   t  value, 0 or more;  df  degrees of freedom, whole number
// Pure function. With t = sqrt(df) tan(a) the density becomes cos(a)^(df - 1), which Simpson's rule adds up.
export function tChance({ t, df }) {
  if (!(Number.isFinite(t) && t >= 0 && Number.isInteger(df) && df >= 1)) throw new RangeError('inputs out of range');
  const sum = (b) => { const N = 400; let s = 0; for (let i = 0; i <= N; i++) s += (i === 0 || i === N ? 1 : i % 2 ? 4 : 2) * Math.max(0, Math.cos((b * i) / N)) ** (df - 1); return (s * b) / (3 * N); };
  return { P: Math.max(0, 1 - sum(Math.atan(t / Math.sqrt(df))) / sum(Math.PI / 2)) };
}
