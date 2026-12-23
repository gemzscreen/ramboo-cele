// Stage 3 checks for js/models/busDrag.js.
import { busDrag } from '../../js/models/busDrag.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m2, 1 to 10, 40 m/s, 48 N, 90 km/h: 48/76.8 = 0.625; 0.6(0.625)(8)(625) = 1875; 46.875
  const h = busDrag({ A: 8, n: 10, Vm: 40, Fm: 48, V: 90 });
  near(h.Cd, 0.625, 'Cd', 1e-05); near(h.F, 1875, 'F', 1e-05); near(h.P, 46.875, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(5, 10), n: u(5, 20), Vm: u(30, 60), Fm: u(10, 200), V: u(60, 110) }; let r; try { r = busDrag(v); } catch { continue; }
    near(r.F, v.Fm * v.n ** 2 * (r.u / v.Vm) ** 2, 'ratio of forces'); near((r.P * 1000 * 3600) / (v.V * 1000), r.F, 'energy in one hour');
  }
  for (const bad of [{ A: 8, n: 0, Vm: 40, Fm: 48, V: 90 }]) { let threw = false; try { busDrag(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
