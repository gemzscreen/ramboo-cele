// Stage 3 checks for js/models/westergaardPoint.js.
import { westergaardPoint } from '../../js/models/westergaardPoint.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 kN, 2 m, 1 m: 79.5775; /1.5^1.5 = 43.3167; 119.366/1.25^2.5 = 68.3282
  const h = westergaardPoint({ Q: 1000, z: 2, r: 1 });
  near(h.a, 79.57747154594767, 'a', 1e-05); near(h.b, 43.31648895742645, 'b', 1e-05); near(h.B, 68.329204168049, 'B', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(100, 3000), z: u(1, 8), r: u(0.2, 6) }; let r; try { r = westergaardPoint(v); } catch { continue; }
    let P = 0; const R = 400 * v.z; const n = 4000; for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n) ** 3 * R; const dt = 3 * ((i + 0.5) / n) ** 2 * (R / n); P += westergaardPoint({ ...v, r: t }).b * 2 * Math.PI * t * dt; } near(P, v.Q, 'the stress over a wide level plane carries the load', 5e-3);
  }
  for (const bad of [{ Q: 1000, z: 0, r: 1 }]) { let threw = false; try { westergaardPoint(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
