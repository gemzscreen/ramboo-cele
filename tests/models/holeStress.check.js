// Stage 3 checks for js/models/holeStress.js.
import { holeStress } from '../../js/models/holeStress.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1200 mm2: 66.6667(2.55) = 170; 297.6/2.55; 297.6
  const h = holeStress({ b: 120, d: 20, t: 12, K: 2.55, P: 80 });
  near(h.s, 170, 's', 1e-05); near(h.Y, 116.70588235, 'Y', 1e-05); near(h.U, 297.6, 'U', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { b: u(60, 300), d: u(10, 50), t: u(5, 30), K: u(2, 3), P: u(10, 400) }; let r; try { r = holeStress(v); } catch { continue; }
    used++;
    near(r.s * r.Y, 248 * v.P, 'stress goes with the load');
    near(r.U / r.Y, v.K, 'ratio');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ b: 50, d: 60, t: 10, K: 2.5, P: 10 }]) { let threw = false; try { holeStress(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
