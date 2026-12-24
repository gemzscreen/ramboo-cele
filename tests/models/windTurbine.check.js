// Stage 3 checks for js/models/windTurbine.js.
import { windTurbine } from '../../js/models/windTurbine.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m, 10 m/s: 0.6(100 pi)(1000)/1000 = 60 pi; 40% and 75%: 18 pi
  const h = windTurbine({ D: 20, v: 10, c: 40, n: 75 });
  near(h.Pw, 188.49555921538757, 'Pw', 1e-05); near(h.N, 56.548667764616276, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(5, 90), v: u(5, 14), c: u(25, 45), n: u(70, 95) }; let r; try { r = windTurbine(v); } catch { continue; }
    near(windTurbine({ ...v, v: 2 * v.v }).N, 8 * r.N, 'cube of the wind'); near(((1.2 * (Math.PI / 4) * v.D ** 2 * v.v * v.v ** 2) / 2000) * (v.c / 100) * (v.n / 100), r.N, 'mass flow');
  }
  for (const bad of [{ D: 20, v: 10, c: 60, n: 75 }]) { let threw = false; try { windTurbine(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
