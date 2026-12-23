// Stage 3 checks for js/models/overrunBill.js.
import { overrunBill } from '../../js/models/overrunBill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 and 500 units at 800, 15 and 10 percent: 460(800) + 40(720) = 396800
  const h = overrunBill({ Q: 400, A: 500, p: 800, x: 15, r: 10 });
  near(h.limit, 460, 'limit', 1e-05); near(h.over, 40, 'over', 1e-05); near(h.B, 396800, 'B', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(200, 500), A: u(700, 900), p: u(300, 3000), x: u(5, 25), r: u(5, 20) }; let r; try { r = overrunBill(v); } catch { continue; }
    near(v.A * v.p - r.B, (r.over * v.p * v.r) / 100, 'what the cut saves');
  }
  for (const bad of [{ Q: 400, A: 450, p: 800, x: 15, r: 10 }]) { let threw = false; try { overrunBill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
