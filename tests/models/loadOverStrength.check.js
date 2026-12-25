// Stage 3 checks for js/models/loadOverStrength.js.
import { loadOverStrength } from '../../js/models/loadOverStrength.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10/5 = 2: 0.02275
  const h = loadOverStrength({ R: 50, a: 3, S: 40, b: 4 });
  near(h.z, 2, 'z', 1e-05); near(h.p, 2.275013, 'p', 1e-05); near(h.s, 5, 's', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { R: u(45, 70), a: u(2, 8), S: u(20, 44), b: u(2, 9) }; let r; try { r = loadOverStrength(v); } catch { continue; }
    used++;
    { let p = 0; const N = 4000; const lo = -r.z - 9; const dx = (-r.z - lo) / N; for (let j = 0; j < N; j++) p += Math.exp(-((lo + (j + 0.5) * dx) ** 2) / 2) * dx; near(r.p, (100 * p) / Math.sqrt(2 * Math.PI), 'area under the curve', 1e-4); }
    near(r.z * Math.sqrt(v.a * v.a + v.b * v.b), v.R - v.S, 'margin', 0.06);
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ R: 40, a: 3, S: 50, b: 4 }]) { let threw = false; try { loadOverStrength(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
