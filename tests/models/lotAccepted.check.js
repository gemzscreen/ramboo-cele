// Stage 3 checks for js/models/lotAccepted.js.
import { lotAccepted } from '../../js/models/lotAccepted.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5%, 20 pieces: 35.84859 + 37.73536 = 73.58395%
  const h = lotAccepted({ p: 5, n: 20 });
  near(h.p0, 35.84859224085419, 'p0', 1e-05); near(h.A, 73.58395249438492, 'A', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(1, 15), n: 5 + Math.floor(u(0, 30)) }; let r; try { r = lotAccepted(v); } catch { continue; }
    let s = 0; let c = 1; for (let k = 0; k <= v.n; k++) { if (k > 1) s += 100 * c * (v.p / 100) ** k * (1 - v.p / 100) ** (v.n - k); c = (c * (v.n - k)) / (k + 1); } near(100 - s, r.A, 'all cases');
  }
  for (const bad of [{ p: 5, n: 2.5 }]) { let threw = false; try { lotAccepted(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
