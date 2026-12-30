// Stage 3 checks for js/models/mixerCount.js.
import { mixerCount } from '../../js/models/mixerCount.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 48 m3 in 8 h, 300 L in 4 min, 80%: 3.6 m3/h; 48/28.8 = 1.6667: 2
  const h = mixerCount({ V: 48, H: 8, b: 300, c: 4, e: 80 });
  near(h.o, 3.6, 'o', 1e-05); near(h.N, 2, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(20, 200), H: u(4, 12), b: u(150, 600), c: u(2, 6), e: u(60, 95) }; let r; try { r = mixerCount(v); } catch { continue; }
    if (r.N * r.o * v.H < v.V * (1 - 1e-9) || (r.N - 1) * r.o * v.H >= v.V) failures.push('not the least number');
  }
  for (const bad of [{ V: 48, H: 8, b: 300, c: 4, e: 180 }]) { let threw = false; try { mixerCount(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
