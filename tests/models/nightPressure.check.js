// Stage 3 checks for js/models/nightPressure.js.
import { nightPressure } from '../../js/models/nightPressure.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 L/s, 200 mm, 1200 m, 0.02: V = 1.59155; hf = 120(2.53303)/19.62 = 15.4925; 12 + 15.2905 + 15.4925 = 42.783; 150 + 151.98 = 301.98
  const h = nightPressure({ Q: 50, D: 200, L: 1200, f: 0.02, z: 12, p: 150 });
  near(h.hf, 15.492535725128096, 'hf', 1e-05); near(h.E, 42.78305560280394, 'E', 1e-05); near(h.night, 301.98177546350666, 'night', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(20, 80), D: u(150, 300), L: u(500, 3000), f: u(0.015, 0.03), z: u(3, 20), p: u(70, 200) }; let r; try { r = nightPressure(v); } catch { continue; }
    near(8 * v.f * v.L * (v.Q / 1000) ** 2 / (Math.PI ** 2 * 9.81 * (v.D / 1000) ** 5), r.hf, 'loss from the flow'); near(r.night - v.p, 9.81 * r.hf, 'the loss comes back at night');
  }
  for (const bad of [{ Q: 50, D: 0, L: 1200, f: 0.02, z: 12, p: 150 }]) { let threw = false; try { nightPressure(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
