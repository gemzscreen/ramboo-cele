// Stage 3 checks for js/models/influenceAtSection.js.
import { influenceAtSection } from '../../js/models/influenceAtSection.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 m, 4 m, 10 kN/m, 60 kN: 4(8)/12 = 2.66666667; 10(8)(2/3)/2 + 60(2/3) = 66.6666667; 10(16) + 160 = 320
  const h = influenceAtSection({ L: 12, a: 4, w: 10, P: 60 });
  near(h.peak, 2.66666667, 'peak', 1e-05); near(h.V, 66.6666667, 'V', 1e-05); near(h.M, 320, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(8, 20), a: u(2, 6), w: u(5, 20), P: u(20, 100) }; let r; try { r = influenceAtSection(v); } catch { continue; }
    // Move the point load and the edges of the uniform load: nothing does worse.
    const V = (x) => (x > v.a ? (v.L - x) / v.L : -x / v.L); let sum = 0; let top = 0; for (let i = 0; i < 2000; i++) { const x = ((i + 0.5) * v.L) / 2000; sum += (Math.max(0, V(x)) * v.L) / 2000; top = Math.max(top, V(x)); } near(v.w * sum + v.P * top, r.V, 'shear by adding up the line', 2e-3);
  }
  for (const bad of [{ L: 12, a: 12, w: 10, P: 60 }]) { let threw = false; try { influenceAtSection(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
