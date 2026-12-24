// Clay under a wide fill, with sand drains and with flow to the top and the bottom.
//   s  spacing of the drains (triangles), dw  diameter, H  longest way up or down, m;  ch, cv  m^2 per year;  t  months;  U0  wanted consolidation, %
// Pure function. Ur, by the drains alone, Uv, without drains, U, both, %;  t0, months for U0 with drains, n0, without.
import { sandDrains } from './sandDrains.js';

export function drainedClay({ s, dw, H, ch, cv, t, U0 }) {
  if (!([s, dw, H, ch, cv, t, U0].every((x) => Number.isFinite(x) && x > 0) && U0 < 100)) throw new RangeError('inputs out of range');
  const up = (m) => { const T = (cv * m) / 12 / (H * H); if (T < 0.05) return 200 * Math.sqrt(T / Math.PI); let r = 0; for (let i = 0; i < 12; i++) { const M = (Math.PI * (2 * i + 1)) / 2; r += (2 / (M * M)) * Math.exp(-M * M * T); } return 100 * (1 - r); };
  const at = (m) => { const Uv = up(m); const d = sandDrains({ s, dw, ch, t: m, Uv: Math.min(Math.max(Uv, 1e-6), 99.999999) }); return { Uv, Ur: d.Ur, U: d.U }; };
  const when = (f) => { let a = 0; let b = 1; while (f(b) < U0 && b < 1e6) b *= 2; for (let i = 0; i < 50; i++) { const c = (a + b) / 2; if (f(c) < U0) a = c; else b = c; } return b; };
  return { ...at(t), t0: when((m) => at(m).U), n0: when(up) };
}
