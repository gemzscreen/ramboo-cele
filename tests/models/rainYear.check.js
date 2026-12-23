// Stage 3 checks for js/models/rainYear.js.
import { rainYear } from '../../js/models/rainYear.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 m2, all caught, 300 mm in each of six wet months, then six dry months; 1 m3 per day is added and 0.5 m3 used; tank 60 m3.
  // The dry half needs 90 m3, so the tank gives 60 m3 in 120 days and is dry for 60 days. Caught 180, used 90 + 60 = 150, spilled 30.
  const h = rainYear({ A: 100, C: 1, V: 60, use: 0.5, rain: [300, 300, 300, 300, 300, 300, 0, 0, 0, 0, 0, 0] });
  near(h.caught, 180, 'caught'); near(h.used, 150, 'used'); near(h.spilled, 30, 'spilled'); near(h.dry, 60, 'dry'); near(h.low, 0, 'low');
  for (let i = 0; i < runs; i++) {
    const v = { A: u(50, 800), C: u(0.6, 0.95), V: u(10, 400), use: u(0.1, 4), rain: Array.from({ length: 12 }, () => u(0, 400)) }; const r = rainYear(v);
    near(r.caught, r.used + r.spilled, 'water balance', 1e-5); if (r.low < 0 || Math.max(...r.level) > v.V + 1e-9) failures.push('level outside the tank'); if (r.dry === 0) near(r.used, 360 * v.use, 'use');
    if (rainYear({ ...v, V: v.V * 1.5 }).dry > r.dry) failures.push('a larger tank gives more dry days');
  }
  for (const bad of [{ A: 100, C: 1, V: 0, use: 1, rain: Array(12).fill(1) }, { A: 100, C: 1, V: 5, use: 1, rain: [1] }]) { let threw = false; try { rainYear(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
