// Stage 3 checks for js/models/realRate.js.
import { realRate } from '../../js/models/realRate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 15.5 and 5 percent: 1.155/1.05 = 1.10: 10
  const h = realRate({ i: 15.5, f: 5 });
  near(h.real, 10, 'real', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { i: u(8, 30), f: u(2, 7) }; let r; try { r = realRate(v); } catch { continue; }
    near((1 + r.real / 100) * (1 + v.f / 100), 1 + v.i / 100, 'what the money buys');
  }
  for (const bad of [{ i: 15.5, f: 0 }]) { let threw = false; try { realRate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
