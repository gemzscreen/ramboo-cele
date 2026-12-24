// Stage 3 checks for js/models/shareFee.js.
import { shareFee } from '../../js/models/shareFee.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 and 8, actual 90, 30%: fee 8 + 3 = 11; 101
  const h = shareFee({ T: 100, f: 8, C: 90, s: 30 });
  near(h.fee, 11, 'fee', 1e-05); near(h.P, 101, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T: u(50, 200), f: u(4, 16), C: u(50, 200), s: u(20, 50) }; let r; try { r = shareFee(v); } catch { continue; }
    near(v.T + v.f - r.P, (r.d * (100 - v.s)) / 100, 'share of the owner');
  }
  for (const bad of [{ T: 100, f: 8, C: 0, s: 30 }]) { let threw = false; try { shareFee(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
