// A building on a ground tank, a transfer pump and a roof tank, followed minute by minute through one day.
//   q  pump, L/min;  n  persons, each using 150 L a day;  c  street supply through a float valve, L/min;  t  hour of the day
//   Vr, Vg  full volumes of the roof and ground tanks, L.  The pump starts at 30% and stops at 95% of the roof tank, and never runs on an empty ground tank.
// Pure function. roof, ground  L now;  on  pump running now;  starts, short  starts and litres not delivered up to t;  day  the same for 24 h;  series  one state per minute.
export const HOURLY = [1, 0.5, 0.5, 0.5, 1.5, 5, 10, 11, 7, 4, 3.5, 4.5, 6, 4.5, 3, 3, 3.5, 5, 7, 7.5, 5.5, 3.5, 1.5, 1]; // share of the day's use in each hour, %
export function roofTankDay({ q, n, c, t, Vr = 2000, Vg = 5000 }) {
  if (!([q, n, c, t, Vr, Vg].every((x) => Number.isFinite(x) && x >= 0) && t <= 24 && Vr > 0 && Vg > 0)) throw new RangeError('inputs out of range');
  const start = { roof: 0.6 * Vr, ground: 0.8 * Vg }; let { roof, ground } = start; let on = false; let starts = 0; let short = 0; let used = 0; let taken = 0; const series = [{ roof, ground, on, starts, short, used, taken }];
  for (let i = 0; i < 1440; i++) {
    const inflow = Math.min(c, Vg - ground); ground += inflow; taken += inflow;
    if (roof >= 0.95 * Vr) on = false; else if (roof <= 0.3 * Vr && !on) { on = true; starts += 1; }
    const move = on ? Math.min(q, ground, Vr - roof) : 0; ground -= move; roof += move;
    const want = (n * 150 * HOURLY[Math.floor(i / 60)]) / 6000; const get = Math.min(want, roof); roof -= get; used += get; short += want - get;
    series.push({ roof, ground, on: on && move > 0, starts, short, used, taken });
  }
  return { ...series[Math.round(t * 60)], day: series[1440], start, series, lowest: Math.min(...series.map((s) => s.roof)) };
}
