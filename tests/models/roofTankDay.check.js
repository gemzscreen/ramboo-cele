// Stage 3 checks for js/models/roofTankDay.js.
import { roofTankDay } from '../../js/models/roofTankDay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand, first hour, 20 persons: 3000 L a day, 1% in the hour = 30 L. The roof tank starts with 1200 L and the pump rests: 1170 L. Supply 5 L/min adds 300 L to 4000 L.
  const h = roofTankDay({ q: 60, n: 20, c: 5, t: 1 }); near(h.roof, 1170, 'roof'); near(h.ground, 4300, 'ground');
  for (let i = 0; i < Math.min(runs, 150); i++) {
    const v = { q: u(20, 120), n: u(5, 60), c: u(0, 30), t: u(0, 24) }; const r = roofTankDay(v);
    for (const s of [r, r.day]) near(s.roof + s.ground + s.used, 5200 + s.taken, 'water in = water out');
    near(r.day.used + r.day.short, 150 * v.n, 'the day of use'); if (r.series.some((s) => s.roof < -1e-9 || s.roof > 2000 + 1e-9 || s.ground < -1e-9 || s.ground > 5000 + 1e-9)) failures.push('a level outside its tank');
  }
  for (const bad of [{ q: 60, n: 20, c: 5, t: 25 }]) { let threw = false; try { roofTankDay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
