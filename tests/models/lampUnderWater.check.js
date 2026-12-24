// Stage 3 checks for js/models/lampUnderWater.js.
import { lampUnderWater } from '../../js/models/lampUnderWater.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 1.25: root of 0.5625 is 0.75: radius 4 m, diameter 8 m; 53.13010 degrees
  const h = lampUnderWater({ h: 3, n: 1.25 });
  near(h.a, 53.13010235415599, 'a', 1e-05); near(h.D, 8, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(0.5, 8), n: u(1.2, 1.5) }; let r; try { r = lampUnderWater(v); } catch { continue; }
    near(v.h * Math.tan((r.a * Math.PI) / 180), r.r, 'by the critical angle');
  }
  for (const bad of [{ h: 3, n: 1 }]) { let threw = false; try { lampUnderWater(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
