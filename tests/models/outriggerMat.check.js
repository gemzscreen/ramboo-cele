// Stage 3 checks for js/models/outriggerMat.js.
import { outriggerMat } from '../../js/models/outriggerMat.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 360 + 90 kN, 70%, 150 kPa: 315 kN; 2.1 m2; 1.449138 m
  const h = outriggerMat({ W: 360, P: 90, s: 70, qa: 150 });
  near(h.R, 315, 'R', 1e-05); near(h.b, 1.449137674618944, 'b', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(200, 700), P: u(20, 200), s: u(50, 85), qa: u(80, 250) }; let r; try { r = outriggerMat(v); } catch { continue; }
    near(r.b * r.b * v.qa * 100, (v.W + v.P) * v.s, 'force on the ground');
  }
  for (const bad of [{ W: 360, P: 90, s: 70, qa: 0 }]) { let threw = false; try { outriggerMat(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
