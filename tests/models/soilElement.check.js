// Stage 3 checks for js/models/soilElement.js.
import { soilElement } from '../../js/models/soilElement.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 140, 60, 30 kPa, 36 degrees: center 100, radius 50: 150, 50; 30 degrees; 0.726543/0.577350 = 1.25841
  const h = soilElement({ s: 140, x: 60, t: 30, f: 36 });
  near(h.a, 150, 'a', 1e-05); near(h.m, 30, 'm', 1e-05); near(h.k, 1.2584085723648188, 'k', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(80, 300), x: u(40, 79), t: u(5, 25), f: u(30, 42) }; let r; try { r = soilElement(v); } catch { continue; }
    near(r.a + r.b, v.s + v.x, 'sum of the stresses'); near(r.a * r.b, v.s * v.x - v.t ** 2, 'product'); let w = 0; for (let i = 1; i < 1800; i++) { const e = (i * Math.PI) / 1800; w = Math.max(w, (r.R * Math.sin(e)) / (r.C + r.R * Math.cos(e))); } near(w, Math.tan((r.m * Math.PI) / 180), 'worst plane', 1e-4);
  }
  for (const bad of [{ s: 140, x: 60, t: 130, f: 36 }]) { let threw = false; try { soilElement(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
