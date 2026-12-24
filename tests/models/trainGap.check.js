// Stage 3 checks for js/models/trainGap.js.
import { trainGap } from '../../js/models/trainGap.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 m, 1 and 0.8 m/s^2, 72 km/h: 20 s and 25 s; 40 + 20 + 15 + 25 = 100; 36
  const h = trainGap({ L: 200, a: 1, d: 0.8, V: 72, w: 40, m: 15 });
  near(h.h, 100, 'h', 1e-05); near(h.N, 36, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(80, 250), a: u(0.6, 1.2), d: u(0.6, 1.2), V: u(40, 90), w: u(20, 60), m: u(5, 30) }; let r; try { r = trainGap(v); } catch { continue; }
    near((v.a * r.tl ** 2) / 2, v.L, 'platform cleared'); near(v.d * r.tb * 3.6, v.V, 'braked from full speed');
  }
  for (const bad of [{ L: 200, a: 1, d: 0, V: 72, w: 40, m: 15 }]) { let threw = false; try { trainGap(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
