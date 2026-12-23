// Water in a rain tank through an ordinary year, day by day, with twelve months of 30 days.
//   A  roof, m^2;  C  share that reaches the tank;  V  tank, m^3;  use  m^3 per day;  rain  twelve monthly values, mm, spread evenly over the month
// Pure function. The year is repeated until the tank starts and ends it at the same level.
// caught, spilled, used, m^3 per year;  low, lowest level, m^3;  dry, days on which the tank could not give the whole use;  level, twelve levels at the end of a month, with the one at the start in front.
export function rainYear({ A, C, V, use, rain }) {
  if (!([A, C, V, use].every((x) => Number.isFinite(x) && x > 0) && C <= 1 && rain.length === 12 && rain.every((x) => x >= 0))) throw new RangeError('inputs out of range');
  let S = V; let out;
  for (let y = 0; y < 60; y++) {
    const start = S; out = { caught: 0, spilled: 0, used: 0, low: S, dry: 0, level: [S] };
    for (const mm of rain) { const add = (A * C * mm) / 30000; for (let d = 0; d < 30; d++) { const have = S + add; const take = Math.min(use, have); const left = have - take; S = Math.min(V, left); out.caught += add; out.used += take; out.spilled += left - S; if (take < use - 1e-9) out.dry += 1; out.low = Math.min(out.low, S); } out.level.push(S); }
    if (Math.abs(S - start) < 1e-9) break;
  }
  return out;
}
