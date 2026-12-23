// Stage 3 checks for js/models/vaneShear.js.
import { vaneShear } from '../../js/models/vaneShear.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 65 mm, 40 and 8 N.m, PI 40: K = pi(7/6)(0.065)^3 = 0.00100656; su = 39.7393; sensitivity 5; mu = 0.83488766; 33.1779
  const h = vaneShear({ d: 65, T: 40, Tr: 8, PI: 40 });
  near(h.su, 39.7393, 'su', 0.0001); near(h.sensitivity, 5, 'sensitivity', 0.0001); near(h.design, 33.1779, 'design', 0.0001);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(40, 90), T: u(20, 90), Tr: u(2, 19), PI: u(20, 80) }; let r; try { r = vaneShear(v); } catch { continue; }
    // Torque from the side and from the two ends, added up in rings.
    const D = v.d / 1000; const side = r.su * 1000 * Math.PI * D * 2 * D * (D / 2); let ends = 0; const N = 200; for (let j = 0; j < N; j++) { const a = ((j + 0.5) * D) / 2 / N; ends += 2 * r.su * 1000 * 2 * Math.PI * a * a * (D / 2 / N); } near(side + ends, v.T, 'torque', 1e-4);
  }
  for (const bad of [{ d: 65, T: 40, Tr: 80, PI: 40 }]) { let threw = false; try { vaneShear(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
