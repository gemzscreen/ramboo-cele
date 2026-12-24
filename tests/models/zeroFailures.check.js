// Stage 3 checks for js/models/zeroFailures.js.
import { zeroFailures } from '../../js/models/zeroFailures.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 percent: 0.5^n is 12.5 percent or less: 3 parts for 87.5; 0.9 and 95: 28.4: 29
  const h = zeroFailures({ R: 90, C: 95 });
  near(h.n, 29, 'n', 1e-05); near(h.x, 28.43315880574342, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(80, 99), C: u(80, 99) }; let r; try { r = zeroFailures(v); } catch { continue; }
    const p = (n) => (v.R / 100) ** n; if (p(r.n) > 1 - v.C / 100 + 1e-9 || p(r.n - 1) <= 1 - v.C / 100 - 1e-9) failures.push('not the least number');
  }
  for (const bad of [{ R: 100, C: 95 }]) { let threw = false; try { zeroFailures(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
