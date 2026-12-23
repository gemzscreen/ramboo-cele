// Stage 3 checks for js/models/fullDrumSpin.js.
import { fullDrumSpin } from '../../js/models/fullDrumSpin.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 m, 1.2 m, 120 rpm: 157.91367(0.25)/2 = 19.739209; 31.511209; 0.78539816(19.739209)/2 = 7.7515692
  const h = fullDrumSpin({ D: 1, H: 1.2, N: 120 });
  near(h.top, 19.739209, 'top', 1e-05); near(h.low, 31.511209, 'low', 1e-05); near(h.F, 7.7515692, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.4, 2), H: u(0.5, 3), N: u(60, 240) }; let r; try { r = fullDrumSpin(v); } catch { continue; }
    let s = 0; const K = 2000; for (let j = 0; j < K; j++) { const x = ((j + 0.5) * r.R) / K; s += ((r.w * x) ** 2 / 2) * 2 * Math.PI * x * (r.R / K); } near(s, r.F, 'rings', 1e-4); near(r.top / 9.81, (r.w * r.R) ** 2 / 19.62, 'velocity head at the wall');
  }
  for (const bad of [{ D: 1, H: 1.2, N: 0 }]) { let threw = false; try { fullDrumSpin(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
