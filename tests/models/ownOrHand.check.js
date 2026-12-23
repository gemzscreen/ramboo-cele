// Stage 3 checks for js/models/ownOrHand.js.
import { ownOrHand } from '../../js/models/ownOrHand.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400, 30, 8 years, 10%, 9 and 25: 400(0.18744402) + 30 = 104.97761; /16 = 6561.1004
  const h = ownOrHand({ P: 400, F: 30, n: 8, i: 10, m: 9, h: 25 });
  near(h.year, 104.97761, 'year', 1e-05); near(h.N, 6561.1004, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(100, 900), F: u(5, 60), n: u(4, 12), i: u(6, 15), m: u(3, 12), h: u(16, 40) }; let r; try { r = ownOrHand(v); } catch { continue; }
    let pw = 0; for (let k = 1; k <= v.n; k++) pw += 1 / (1 + v.i / 100) ** k; const n = Math.floor(v.n); let q = 0; for (let k = 1; k <= n; k++) q += r.crf / (1 + v.i / 100) ** k; if (v.n === n) near(q, 1, 'recovery'); near((r.N * v.h) / 1000, (r.N * v.m) / 1000 + r.year, 'equal cost');
  }
  for (const bad of [{ P: 400, F: 30, n: 8, i: 10, m: 25, h: 25 }]) { let threw = false; try { ownOrHand(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
