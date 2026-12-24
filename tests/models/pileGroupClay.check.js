// Stage 3 checks for js/models/pileGroupClay.js.
import { pileGroupClay } from '../../js/models/pileGroupClay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3000 kN, 2.5 x 3 m, 12 and 20 m, 18, 0.25, 0.9: 400; 3000/76.5 = 39.21569; 114.66; 1578.947(0.127758) = 201.724 mm
  const h = pileGroupClay({ Q: 3000, b: 2.5, l: 3, L: 12, T: 20, g: 18, Cc: 0.25, e: 0.9 });
  near(h.q, 400, 'q', 1e-05); near(h.ds, 39.21568627450981, 'ds', 1e-05); near(h.S, 201.72326120089707, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(1000, 5000), b: u(2, 4), l: u(2, 6), L: u(9, 18), T: u(19, 28), g: u(16, 19), Cc: u(0.15, 0.4), e: u(0.7, 1.4) }; let r; try { r = pileGroupClay(v); } catch { continue; }
    near(r.s0 * 10 ** ((r.S * (1 + v.e)) / (1000 * v.Cc * r.Hc)), r.s0 + r.ds, 'final stress'); near(r.D + 2 * r.z, v.T, 'bottom of the clay');
  }
  for (const bad of [{ Q: 3000, b: 2.5, l: 3, L: 22, T: 20, g: 18, Cc: 0.25, e: 0.9 }]) { let threw = false; try { pileGroupClay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
