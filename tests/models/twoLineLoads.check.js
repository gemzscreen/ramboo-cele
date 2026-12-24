// Stage 3 checks for js/models/twoLineLoads.js.
import { twoLineLoads } from '../../js/models/twoLineLoads.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 and 150 kN/m, 3 m apart, 3 m deep: 200/(3 pi) = 21.22066; 300/(3 pi)/4 = 7.957747; 500/(3 pi)/1.5625 = 33.95305
  const h = twoLineLoads({ p: 100, q: 150, s: 3, z: 3 });
  near(h.one, 21.22065907891938, 'one', 1e-05); near(h.two, 29.178406233514146, 'two', 1e-05); near(h.mid, 33.95305452627101, 'mid', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(50, 300), q: u(50, 300), s: u(1, 6), z: u(1, 6) }; let r; try { r = twoLineLoads(v); } catch { continue; }
    let a = 0; const N = 4000; for (let k = 0; k < N; k++) { const t = ((k + 0.5) / N - 0.5) * Math.PI; const y = v.z * Math.tan(t); const R = Math.hypot(y, v.z); a += (((3 * v.p * v.z ** 3) / (2 * Math.PI * R ** 5)) * v.z * Math.PI) / (N * Math.cos(t) ** 2); } near(a, r.one, 'sum of point loads', 1e-4);
  }
  for (const bad of [{ p: 100, q: 150, s: 3, z: 0 }]) { let threw = false; try { twoLineLoads(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
