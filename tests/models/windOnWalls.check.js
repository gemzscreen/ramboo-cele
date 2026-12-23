// Stage 3 checks for js/models/windOnWalls.js.
import { windOnWalls } from '../../js/models/windOnWalls.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: V = 252 (70 m/s), Kz = 1, Kd = 0.85, G = 0.85, 20 x 12 m: q = 0.613(0.85)(4900) = 2553.145 Pa; net = 2.553145(1.105) = 2.8212252 kPa; F = 677.09405 kN; M = 4062.5643 kN.m.
  const h = windOnWalls({ V: 252, Kz: 1, Kd: 0.85, G: 0.85, B: 20, H: 12 });
  near(h.q, 2.553145, 'q'); near(h.net, 2.8212252, 'net'); near(h.F, 677.09405, 'F'); near(h.M, 4062.5643, 'M');
  for (let i = 0; i < runs; i++) {
    const v = { V: u(150, 320), Kz: u(0.6, 1.3), Kd: 0.85, G: 0.85, B: u(8, 50), H: u(5, 25) }; const r = windOnWalls(v);
    let M = 0; const n = 400; for (let k = 0; k < n; k++) { const z = ((k + 0.5) * v.H) / n; M += (r.q * v.G * 0.8 + r.q * v.G * 0.5) * v.B * (v.H / n) * z; } near(r.M, M, 'M', 1e-5);
    near(windOnWalls({ ...v, V: 2 * v.V }).F, 4 * r.F, 'square of the speed'); near(r.F * (v.H / 2), r.M, 'arm');
  }
  for (const bad of [{ V: 0, Kz: 1, Kd: 0.85, G: 0.85, B: 20, H: 12 }]) { let threw = false; try { windOnWalls(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
