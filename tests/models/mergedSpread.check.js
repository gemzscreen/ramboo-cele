// Stage 3 checks for js/models/mergedSpread.js.
import { mergedSpread } from '../../js/models/mergedSpread.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 with 28 and 2, 15 with 33 and 3: 31; 36 + 126 = 162; 90 + 60 = 150; sqrt(312/24) = 3.60555
  const h = mergedSpread({ n1: 10, n2: 15, m1: 28, m2: 33, s1: 2, s2: 3 });
  near(h.m, 31, 'm', 1e-05); near(h.s, 3.605551275463989, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n1: Math.round(u(5, 30)), n2: Math.round(u(5, 30)), m1: u(20, 40), m2: u(20, 40), s1: u(1, 5), s2: u(1, 5) }; let r; try { r = mergedSpread(v); } catch { continue; }
    // the same from sums of squares
    const q = (n, a, s) => (n - 1) * s * s + n * a * a; const N = v.n1 + v.n2; near(Math.sqrt((q(v.n1, v.m1, v.s1) + q(v.n2, v.m2, v.s2) - N * r.m * r.m) / (N - 1)), r.s, 'from the sums');
  }
  for (const bad of [{ n1: 1, n2: 15, m1: 28, m2: 33, s1: 2, s2: 3 }]) { let threw = false; try { mergedSpread(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
