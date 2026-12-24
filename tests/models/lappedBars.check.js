// Stage 3 checks for js/models/lappedBars.js.
import { lappedBars } from '../../js/models/lappedBars.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 m of 12 m bars, lap 0.8: 49.2/11.2 = 4.39, so 5; 53.2 m; 20 mm: 0.785 pi = 2.466150 kg/m; 4 bars: 524.7968 kg
  const h = lappedBars({ L: 50, l: 12, p: 800, d: 20, n: 4 });
  near(h.k, 5, 'k', 1e-05); near(h.W, 524.7967695968678, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(20, 90), l: 12, p: u(500, 1200), d: 20, n: 4 }; let r; try { r = lappedBars(v); } catch { continue; }
    if (r.k * v.l - (r.k - 1) * (v.p / 1000) < v.L - 1e-6 || (r.k - 1) * v.l - (r.k - 2) * (v.p / 1000) >= v.L + 1e-6) failures.push('number of bars');
  }
  for (const bad of [{ L: 50, l: 12, p: 12000, d: 20, n: 4 }]) { let threw = false; try { lappedBars(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
