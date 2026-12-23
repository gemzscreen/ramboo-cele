// Stage 3 checks for js/models/oneSampleT.js.
import { oneSampleT } from '../../js/models/oneSampleT.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 26.5, 2.5, 16 against 28: 1.5/0.625 = 2.4
  const h = oneSampleT({ mean: 26.5, s: 2.5, n: 16, mu: 28 });
  near(h.t, 2.4, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { mean: u(20, 30), s: u(1, 4), n: 5 + Math.floor(20 * rng()), mu: u(20, 30) }; let r; try { r = oneSampleT(v); } catch { continue; }
    near(oneSampleT({ ...v, n: 4 * v.n }).t, 2 * r.t, 'four times the sample');
  }
  for (const bad of [{ mean: 26.5, s: 2.5, n: 1, mu: 28 }]) { let threw = false; try { oneSampleT(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
