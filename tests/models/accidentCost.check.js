// Stage 3 checks for js/models/accidentCost.js.
import { accidentCost } from '../../js/models/accidentCost.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 thousand, 4, 75%, 5%: 50 + 800 = 850; 17 000
  const h = accidentCost({ D: 200, k: 4, q: 75, m: 5 });
  near(h.L, 850, 'L', 1e-05); near(h.W, 17000, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(50, 500), k: u(1, 6), q: u(0, 100), m: u(3, 12) }; let r; try { r = accidentCost(v); } catch { continue; }
    near((r.W * v.m) / 100 - v.k * v.D + (v.q * v.D) / 100, v.D, 'profit pays the rest');
  }
  for (const bad of [{ D: 200, k: 4, q: 175, m: 5 }]) { let threw = false; try { accidentCost(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
