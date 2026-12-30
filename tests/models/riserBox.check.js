// Stage 3 checks for js/models/riserBox.js.
import { riserBox } from '../../js/models/riserBox.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 by 3 m, 1.5 m, 5 m, 40 kN: 765.18; 588.6; 176.58; 216.58
  const h = riserBox({ L: 4, B: 3, c: 1.5, h: 5, G: 40 });
  near(h.F, 765.18, 'F', 1e-05); near(h.U, 588.6, 'U', 1e-05); near(h.N, 216.58, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(1, 6), B: u(1, 5), c: u(0.5, 3), h: u(1, 8), G: u(5, 100) }; let r; try { r = riserBox(v); } catch { continue; }
    near(r.F - r.U + v.G, r.N, 'forces on the box');
  }
  for (const bad of [{ L: 4, B: 3, c: 1.5, h: 0, G: 40 }]) { let threw = false; try { riserBox(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
