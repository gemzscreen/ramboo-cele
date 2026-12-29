// Stage 3 checks for js/models/flatRoof.js.
import { flatRoof } from '../../js/models/flatRoof.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: a clogged roof without a scupper in 100 mm/h holds 100 mm after an hour: 0.981 kPa. Two hours of 100 mm/h on 72 m² bring 2 L/s, and the clean drain then passes all of it with 24.1150 mm (see roofDrain).
  const h = flatRoof({ i: 100, A: 72, c: 100, s: 0, t: 60 }); near(h.y, 100, 'y'); near(h.load, 0.981, 'load'); const d = flatRoof({ i: 100, A: 72, c: 0, s: 0, t: 120 }); near(d.drain, 2, 'steady', 1e-4); near(d.y, 24.1150, 'steady depth', 1e-4);
  for (let k = 0; k < Math.min(runs, 100); k++) { const v = { i: u(25, 300), A: u(30, 300), c: u(0, 100), s: rng() < 0.5 ? 0 : 1, t: 120 }; const r = flatRoof(v); const rise = (r.series[1200][1] - r.series[1199][1]) / 6; const before = flatRoof({ ...v, t: 119.9 }); const out = (q) => q.drain + q.scupper + q.spill; near((out(r) + out(before)) / 2 + rise * v.A, r.rain, 'rain = mean outflow + rise', 2e-2); if (v.s && r.y > 300) failures.push(`over the parapet with a scupper: ${JSON.stringify(v)}`); }
  for (const bad of [{ i: 100, A: 72, c: 120, s: 0, t: 60 }]) { let threw = false; try { flatRoof(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
