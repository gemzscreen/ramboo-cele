// Faucets that are opened at random: how many run at the same time (the idea behind Hunter's fixture units).
//   n  faucets;  d  s that one runs at each use;  T  min between two uses of the same faucet;  t  minute of the busy hour.  Each gives 0.2 L/s.
// Pure function. p  chance that one runs;  m  number exceeded less than 1% of the time (binomial);  on  one flag for each faucet at minute t, from a fixed random pattern;  count(t).
const spin = (j, k) => { const s = Math.sin(j * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
export function fixtureUse({ n, d, T, t }) {
  if (!([n, d, T, t].every((x) => Number.isFinite(x) && x >= 0) && Number.isInteger(n) && n > 0 && d > 0 && T > 0 && d <= 60 * T)) throw new RangeError('inputs out of range');
  const p = d / (60 * T); let term = (1 - p) ** n; let sum = term; let m = 0; while (sum < 0.99 && m < n && p < 1) { term *= ((n - m) / (m + 1)) * (p / (1 - p)); m += 1; sum += term; } if (p >= 1) m = n;
  const runs = (j, at) => { const s = at / T + spin(j, 7); const k = Math.floor(s); const start = spin(j, k + 20) * (1 - p); const f = s - k; return f >= start && f < start + p; };
  const all = Array.from({ length: n }, (_, j) => j + 1); return { p, m, design: 0.2 * m, every: 0.2 * n, on: all.map((j) => runs(j, t)), count: (at) => all.filter((j) => runs(j, at)).length };
}
