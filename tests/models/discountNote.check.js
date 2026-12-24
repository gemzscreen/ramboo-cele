// Stage 3 checks for js/models/discountNote.js.
import { discountNote } from '../../js/models/discountNote.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 000 at 20 percent for a year: 80 000; 25 percent
  const h = discountNote({ F: 100000, d: 20, n: 12 });
  near(h.P, 80000, 'P', 1e-05); near(h.i, 25, 'i', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { F: u(50000, 900000), d: u(8, 24), n: u(3, 18) }; let r; try { r = discountNote(v); } catch { continue; }
    near(r.P * (1 + (r.i * v.n) / 1200), v.F, 'amount repaid');
  }
  for (const bad of [{ F: 100000, d: 100, n: 12 }]) { let threw = false; try { discountNote(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
