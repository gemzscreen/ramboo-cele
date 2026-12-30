// Stage 3 checks for js/models/rubberPad.js.
import { rubberPad } from '../../js/models/rubberPad.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 m, 25, 300 x 400 x 40, 0.9 MPa, 15 kN: 8.775; 108(8.775)/40 = 23.6925; 63.18
  const h = rubberPad({ L: 30, T: 25, a: 300, b: 400, t: 40, G: 0.9, F: 15 });
  near(h.e, 8.775, 'e', 1e-05); near(h.H, 23.6925, 'H', 1e-05); near(h.k, 63.18, 'k', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(10, 60), T: u(10, 40), a: u(150, 500), b: u(200, 600), t: u(20, 90), G: u(0.6, 1.3), F: u(5, 60) }; let r; try { r = rubberPad(v); } catch { continue; }
    const q = rubberPad({ ...v, t: r.k }); near(q.H, v.F, 'force with the new thickness');
  }
  for (const bad of [{ L: 30, T: 25, a: 300, b: 400, t: 0, G: 0.9, F: 15 }]) { let threw = false; try { rubberPad(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
