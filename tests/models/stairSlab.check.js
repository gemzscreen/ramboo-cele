// Stage 3 checks for js/models/stairSlab.js.
import { stairSlab } from '../../js/models/stairSlab.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: riser 150, tread 200 (slope 1.25), 100 mm: 3 + 1.8 + 1.2 = 6; live 3: 7.2 + 4.8 = 12; 4 m: 24 kN m; d = 75, 21 and 420 MPa: a from 0.9(17.85 x 1000)a(75 - a/2) = 24e6
  const h = stairSlab({ R: 150, T: 200, t: 100, d: 75, L: 4, f: 1.2, q: 3, fc: 21, fy: 420 });
  near(h.D, 6, 'D', 1e-05); near(h.Mu, 24, 'Mu', 1e-05); near(h.As, 1004.9943635411606, 'As', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(150, 180), T: u(260, 300), t: u(130, 200), d: 105, L: u(3, 4.5), f: 1, q: u(1.9, 4.8), fc: 21, fy: 420 }; let r; try { r = stairSlab(v); } catch { continue; }
    const a = (r.As * v.fy) / (0.85 * v.fc * 1000); near((0.9 * r.As * v.fy * (v.d - a / 2)) / 1e6, r.Mu, 'strength of the steel');
  }
  for (const bad of [{ R: 150, T: 200, t: 100, d: 100, L: 4, f: 1.2, q: 3, fc: 21, fy: 420 }]) { let threw = false; try { stairSlab(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
