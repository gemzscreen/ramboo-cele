// Stage 3 checks for js/models/forcedSteady.js.
import { forcedSteady } from '../../js/models/forcedSteady.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 kg, 180 kN/m, 500 N, 20 rad/s: wn 30; 500/(180 - 80) = 5 mm
  const h = forcedSteady({ m: 200, k: 180, F: 500, w: 20 });
  near(h.wn, 30, 'wn', 1e-05); near(h.X, 5, 'X', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(50, 500), k: u(200, 600), F: u(100, 900), w: u(5, 18) }; let r; try { r = forcedSteady(v); } catch { continue; }
    near(-v.m * r.X * v.w ** 2 * 1e-3 + v.k * r.X, v.F, 'equation of motion'); near(r.st / (1 - (v.w / r.wn) ** 2), r.X, 'magnifier');
  }
  for (const bad of [{ m: 200, k: 180, F: 500, w: 30 }]) { let threw = false; try { forcedSteady(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
