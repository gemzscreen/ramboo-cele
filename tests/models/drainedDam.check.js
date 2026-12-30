// Stage 3 checks for js/models/drainedDam.js.
import { drainedDam } from '../../js/models/drainedDam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m, 16 m, 4 m, 25%, 4500, 0.7: 1569.6; 98.1(4 + 4) = 784.8; 1962; 0.7(3715.2)/1962 = 1.32550
  const h = drainedDam({ H: 20, B: 16, d: 4, k: 25, W: 4500, f: 0.7 });
  near(h.U, 1569.6, 'U', 1e-05); near(h.D, 784.8, 'D', 1e-05); near(h.S, 1.3255045871559632, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(8, 40), B: u(8, 35), d: u(2, 7), k: u(20, 50), W: u(3000, 30000), f: u(0.6, 0.8) }; let r; try { r = drainedDam(v); } catch { continue; }
    const q = v.k / 100; near(r.p * (((1 + q) / 2) * v.d + (q / 2) * (v.B - v.d)), r.D, 'two parts of the uplift');
  }
  for (const bad of [{ H: 20, B: 16, d: 17, k: 25, W: 4500, f: 0.7 }]) { let threw = false; try { drainedDam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
