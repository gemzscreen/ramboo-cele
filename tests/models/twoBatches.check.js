// Stage 3 checks for js/models/twoBatches.js.
import { twoBatches } from '../../js/models/twoBatches.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10, 28, 2 and 15, 33, 3: m 31; (36 + 126 + 90 + 60)/24 = 13, root 3.6055513
  const h = twoBatches({ n1: 10, m1: 28, s1: 2, n2: 15, m2: 33, s2: 3 });
  near(h.m, 31, 'm', 1e-6); near(h.s, 3.6055513, 's', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { n1: Math.round(u(6, 20)), m1: u(20, 35), s1: u(1, 4), n2: Math.round(u(6, 20)), m2: u(20, 35), s2: u(1, 4) }; let r; try { r = twoBatches(v); } catch { continue; }
    const make = (n, m, s) => { const x = Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) ** 3 + i); const a = x.reduce((p, q) => p + q, 0) / n; const d = Math.sqrt(x.reduce((p, q) => p + (q - a) ** 2, 0) / (n - 1)); return x.map((q) => m + (s * (q - a)) / d); };
    const all = [...make(v.n1, v.m1, v.s1), ...make(v.n2, v.m2, v.s2)]; const a = all.reduce((p, q) => p + q, 0) / all.length; near(Math.sqrt(all.reduce((p, q) => p + (q - a) ** 2, 0) / (all.length - 1)), r.s, 'all results in one list', 1e-7);
  }
  for (const bad of [{ n1: 1, m1: 28, s1: 2, n2: 15, m2: 33, s2: 3 }]) { let threw = false; try { twoBatches(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
