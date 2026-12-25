// Stage 3 checks for js/models/tideBuoy.js.
import { tideBuoy } from '../../js/models/tideBuoy.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: section pi: 2/pi; 10.05525 pi(0.8); 20/(10.05525 pi)
  const h = tideBuoy({ D: 2, H: 3, m: 2050, t: 0.8, T: 20 });
  near(h.d, 0.6366197723675814, 'd', 1e-05); near(h.P, 25.271599272748812, 'P', 1e-05); near(h.x, 0.6331217407, 'x', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { D: u(1, 3), H: u(1.5, 4), m: u(500, 5000), t: u(0.1, 1), T: u(5, 60) }; let r; try { r = tideBuoy(v); } catch { continue; }
    used++;
    near(1.025 * 9.81 * r.a * (r.d + v.t), (v.m * 9.81) / 1000 + r.P, 'balance');
    near(r.x / v.t, v.T / r.P, 'proportion');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ D: 1, H: 1, m: 2000, t: 0.3, T: 10 }]) { let threw = false; try { tideBuoy(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
