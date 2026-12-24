// Stage 3 checks for js/models/chartAlarm.js.
import { chartAlarm } from '../../js/models/chartAlarm.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 mm, shift 4 mm, 4 cubes: 2.5; z = 1.4; 8.07567%
  const h = chartAlarm({ s: 5, D: 4, n: 4 });
  near(h.e, 2.5, 'e', 1e-05); near(h.z, 1.4, 'z', 1e-05); near(h.P, 8.075665923377109, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(2, 10), D: u(1, 8), n: 2 + Math.floor(u(0, 8)) }; let r; try { r = chartAlarm(v); } catch { continue; }
    let a = 0; if (r.z > 8) continue; const w = (9 - r.z) / 4000; for (let i = 0; i < 4000; i++) a += (Math.exp(-((r.z + (i + 0.5) * w) ** 2) / 2) * w) / Math.sqrt(2 * Math.PI); near(100 * a, r.P, 'area under the curve', 1e-4);
  }
  for (const bad of [{ s: 0, D: 4, n: 4 }]) { let threw = false; try { chartAlarm(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
