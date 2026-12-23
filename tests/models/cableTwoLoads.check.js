// Stage 3 checks for js/models/cableTwoLoads.js.
import { cableTwoLoads } from '../../js/models/cableTwoLoads.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4, 6, 5 m; 30 and 45 kN; sag 2 m: RA = (330 + 225)/15 = 37; H = 37(4)/2 = 74; y2 = 38(5)/74 = 2.567568; sqrt(38^2 + 74^2) = 83.186537
  const h = cableTwoLoads({ a: 4, b: 6, c: 5, P1: 30, P2: 45, y1: 2 });
  near(h.RA, 37, 'RA', 1e-05); near(h.H, 74, 'H', 1e-05); near(h.y2, 2.5675676, 'y2', 1e-05); near(h.Tmax, 83.186537, 'Tmax', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(2, 8), b: u(2, 8), c: u(2, 8), P1: u(10, 80), P2: u(10, 80), y1: u(1, 3) }; let r; try { r = cableTwoLoads(v); } catch { continue; }
    // The middle part carries what is left of RA after the first load, and joins the two load points.
    near(v.y1 + ((r.RA - v.P1) * v.b) / r.H, r.y2, 'middle part'); near(r.RD / r.H, r.y2 / v.c, 'slope of the right part');
  }
  for (const bad of [{ a: 4, b: 6, c: 5, P1: 30, P2: 45, y1: 0 }]) { let threw = false; try { cableTwoLoads(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
