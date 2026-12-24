// Stage 3 checks for js/models/coverPlates.js.
import { coverPlates } from '../../js/models/coverPlates.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200, 400, 180 x 12, 300 kN m, 150 kN: add 183.37536; 383.37536; 300(212)/383.37536 = 165.8949; 150(444960)/383375.36 = 174.0957
  const h = coverPlates({ I0: 200, d: 400, b: 180, t: 12, M: 300, V: 150 });
  near(h.I, 383.37536, 'I', 1e-05); near(h.s, 165.89485563182777, 's', 1e-05); near(h.q, 174.09569566494832, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { I0: u(80, 800), d: u(250, 650), b: u(120, 300), t: u(8, 25), M: u(50, 800), V: u(40, 500) }; let r; try { r = coverPlates(v); } catch { continue; }
    const T = (v.b * ((v.d / 2 + v.t) ** 3 - (v.d / 2) ** 3) * 2) / 3 / 1e6; near(r.add, T, 'plates by difference of cubes'); near((r.s * r.I) / (v.d / 2 + v.t), v.M, 'moment');
  }
  for (const bad of [{ I0: 200, d: 400, b: 0, t: 12, M: 300, V: 150 }]) { let threw = false; try { coverPlates(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
