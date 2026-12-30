// Stage 3 checks for js/models/crossPanel.js.
import { crossPanel } from '../../js/models/crossPanel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 m, 6 m, 80 kN: 120(7.81025)/6 = 156.205; 320(5)/6 = 266.667; 260(5)/6 = 216.667
  const h = crossPanel({ p: 5, h: 6, P: 80 });
  near(h.T, 156.20499351813308, 'T', 1e-05); near(h.U, 266.6666666666667, 'U', 1e-05); near(h.C, 216.66666666666666, 'C', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(3, 8), h: u(3, 9), P: u(20, 300) }; let r; try { r = crossPanel(v); } catch { continue; }
    near(r.B + (r.T * v.p) / r.l, r.U, 'level forces, one diagonal'); near(r.B + ((r.T / 2) * v.p) / r.l, r.C, 'half of the diagonal force');
  }
  for (const bad of [{ p: 5, h: 0, P: 80 }]) { let threw = false; try { crossPanel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
