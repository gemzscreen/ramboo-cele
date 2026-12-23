// Stage 3 checks for js/models/roofTruss.js.
import { roofTruss } from '../../js/models/roofTruss.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 4.5 m, 20 kN: sin 0.6, cos 0.8; 30; 50; 40; 16.6666667; 20
  const h = roofTruss({ p: 3, h: 4.5, P: 20 });
  near(h.top, 50, 'top', 1e-05); near(h.chord, 40, 'chord', 1e-05); near(h.strut, 16.6666667, 'strut', 1e-05); near(h.post, 20, 'post', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(1.5, 4), h: u(1, 5), P: u(5, 40) }; let r; try { r = roofTruss(v); } catch { continue; }
    const s = v.h / Math.hypot(v.h, 2 * v.p); const c = (2 * v.p) / Math.hypot(v.h, 2 * v.p); near(100 + r.top * s - r.upper * s + r.strut * s - v.P, 100, 'upper joint, up'); near(100 + r.top * c - r.upper * c - r.strut * c, 100, 'upper joint, across'); near(2 * r.upper * s - v.P - r.post + 100, 100, 'ridge'); near(r.R * 2 * v.p - v.P * v.p, r.upper * c * v.h, 'section, moments about the middle');
  }
  for (const bad of [{ p: 3, h: 0, P: 20 }]) { let threw = false; try { roofTruss(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
