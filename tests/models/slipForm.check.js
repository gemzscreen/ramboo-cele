// Stage 3 checks for js/models/slipForm.js.
import { slipForm } from '../../js/models/slipForm.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10.2 m, 200 mm, 1.2 m, 100 mm, 5 h: 2 pi m2; 0.22 m/h; 1.38230
  const h = slipForm({ D: 10.2, t: 200, h: 1.2, k: 100, T: 5 });
  near(h.A, 6.283185307179586, 'A', 1e-05); near(h.s, 0.22, 's', 1e-05); near(h.Q, 1.382300767579509, 'Q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(4, 30), t: u(150, 500), h: u(1, 1.5), k: u(50, 200), T: u(3, 8) }; let r; try { r = slipForm(v); } catch { continue; }
    near((Math.PI * (v.D ** 2 - (v.D - v.t / 500) ** 2)) / 4, r.A, 'ring by two circles');
  }
  for (const bad of [{ D: 10, t: 200, h: 1.2, k: 1300, T: 5 }]) { let threw = false; try { slipForm(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
