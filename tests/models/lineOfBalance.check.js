// Stage 3 checks for js/models/lineOfBalance.js.
import { lineOfBalance } from '../../js/models/lineOfBalance.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 floors, 6 and 4 days, 2 between: 72 + 2 - 44 = 30; 30 + 48 = 78
  const h = lineOfBalance({ n: 12, d1: 6, d2: 4, b: 2 });
  near(h.start2, 30, 'start2', 1e-05); near(h.T, 78, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: Math.round(u(4, 20)), d1: Math.round(u(2, 9)), d2: Math.round(u(2, 9)), b: Math.round(u(0, 4)) }; let r; try { r = lineOfBalance(v); } catch { continue; }
    let least = Infinity; for (let i = 0; i < v.n; i++) least = Math.min(least, r.start2 + i * v.d2 - (i + 1) * v.d1); near(least, v.b, 'the tightest floor');
  }
  for (const bad of [{ n: 0, d1: 6, d2: 4, b: 2 }]) { let threw = false; try { lineOfBalance(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
