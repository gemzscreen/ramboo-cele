// Toilet tank after the handle is pushed.
//   t  s;  V  water of one flush, L;  q  fill valve, L/min;  tank 0.06 m², water 250 mm above the flush valve when full, flush valve 50 mm with a coefficient of 0.6
//   The fill valve opens at once. The flapper falls shut when the tank has dropped by V/0.06.
// Pure function. y  water above the valve, mm;  out  flow into the bowl, L/s;  used  L sent to the bowl;  td  time the flapper closes, ready  time the tank is full again, s;  peak  L/s.
export function flushTank({ t, V, q }) {
  if (!([t, V, q].every((x) => Number.isFinite(x) && x >= 0) && V > 0 && V < 14 && q > 0)) throw new RangeError('inputs out of range');
  const A = 0.06; const a = (0.6 * Math.PI * 0.05 ** 2) / 4; const qi = q / 60000; const shut = 0.25 - V / 1000 / A; const flow = (y) => a * Math.sqrt(19.62 * y);
  if (flow(shut) <= qi) throw new RangeError('inputs out of range');
  // Time to fall to y with a steady inflow: closed form in u = sqrt(y).
  const b = a * Math.sqrt(19.62); const time = (y) => { const F = (u) => u + (qi / b) * Math.log(b * u - qi); return ((2 * A) / b) * (F(0.5) - F(Math.sqrt(y))); };
  const td = time(shut); const ready = td + V / 1000 / qi; let y = 0.25;
  if (t < td) { let [lo, hi] = [shut, 0.25]; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (time(m) > t) lo = m; else hi = m; } y = lo; } else y = Math.min(0.25, shut + (qi * (t - td)) / A);
  const run = Math.min(t, td); return { y: 1000 * y, out: t < td ? 1000 * flow(y) : 0, used: 1000 * (qi * run + (t < td ? 0.25 - y : 0.25 - shut) * A), td, ready, peak: 1000 * flow(0.25), shut: 1000 * shut };
}
