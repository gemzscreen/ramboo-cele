// Stage 3 checks for js/models/vNotchWeir.js.
import { vNotchWeir } from '../../js/models/vNotchWeir.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.3 m, 90°, 0.6: 0.32(4.42944692)(0.0492950302)(1000) = 69.8722; top 0.6, A 0.09
  const h = vNotchWeir({ H: 0.3, th: 90, Cd: 0.6 });
  near(h.Q, 69.8722, 'Q', 1e-05); near(h.top, 0.6, 'top', 1e-05); near(h.A, 0.09, 'A', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(0.05, 0.8), th: u(20, 120), Cd: u(0.55, 0.65) }; let r; try { r = vNotchWeir(v); } catch { continue; }
    // Level strips of the notch, each with the velocity of its own depth.
    const N = 4000; let q = 0; for (let j = 0; j < N; j++) { const h = ((j + 0.5) * v.H) / N; q += (v.Cd * Math.sqrt(19.62 * h) * r.top * (1 - h / v.H) * v.H) / N; } near(1000 * q, r.Q, 'by strips', 1e-4); near(r.flow(v.H), r.Q, 'curve');
  }
  for (const bad of [{ H: 0.3, th: 180, Cd: 0.6 }]) { let threw = false; try { vNotchWeir(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
