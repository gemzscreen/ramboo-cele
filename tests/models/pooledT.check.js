// Stage 3 checks for js/models/pooledT.js.
import { pooledT } from '../../js/models/pooledT.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 and 15, 31 and 28, 2 and 3: √(162/23) = 2.653957; × √(1/6) = 1.083473; 2.768874
  const h = pooledT({ n1: 10, n2: 15, m1: 31, m2: 28, s1: 2, s2: 3 });
  near(h.sp, 2.6539552107881486, 'sp', 1e-05); near(h.t, 2.7688746209726918, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n1: Math.round(u(4, 20)), n2: Math.round(u(4, 20)), m1: u(20, 40), m2: u(20, 40), s1: u(1, 5), s2: u(1, 5) }; let r; try { r = pooledT(v); } catch { continue; }
    // the same t from the correlation of the results with the group they belong to
    const m = (v.n1 * v.m1 + v.n2 * v.m2) / (v.n1 + v.n2); const between = v.n1 * (v.m1 - m) ** 2 + v.n2 * (v.m2 - m) ** 2; const within = (v.n1 - 1) * v.s1 ** 2 + (v.n2 - 1) * v.s2 ** 2; near(Math.sqrt((between * r.df) / within), r.t, 'analysis of variance');
  }
  for (const bad of [{ n1: 1, n2: 15, m1: 31, m2: 28, s1: 2, s2: 3 }]) { let threw = false; try { pooledT(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
