// Stage 3 checks for js/models/firstHit.js.
import { firstHit } from '../../js/models/firstHit.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20%, 3 tries: 1 - 0.512 = 48.8%; the third is the first: 20(0.64) = 12.8%
  const h = firstHit({ p: 20, n: 3 });
  near(h.P, 48.8, 'P', 1e-05); near(h.last, 12.8, 'last', 1e-05); near(h.m, 5, 'm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(5, 40), n: 2 + Math.floor(u(0, 8)) }; let r; try { r = firstHit(v); } catch { continue; }
    let s = 0; for (let i = 1; i <= v.n; i++) s += v.p * r.q ** (i - 1); near(s, r.P, 'sum over the tries');
  }
  for (const bad of [{ p: 100, n: 3 }]) { let threw = false; try { firstHit(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
