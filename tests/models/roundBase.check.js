// Stage 3 checks for js/models/roundBase.js.
import { roundBase } from '../../js/models/roundBase.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 10 m, 800 kN, 20 kN: e = 0.25; 200/pi = 63.66198; 1.5 times: 95.49297; 2 m; 8
  const h = roundBase({ D: 4, z: 10, P: 800, H: 20 });
  near(h.q, 95.4929658551372, 'q', 1e-05); near(h.Dm, 2, 'Dm', 1e-05); near(h.F, 8, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(4, 9), z: u(3, 12), P: u(500, 2500), H: u(5, 60) }; let r; try { r = roundBase(v); } catch { continue; }
    const I = (Math.PI * v.D ** 4) / 64; near(r.p + (v.H * v.z * v.D) / 2 / I, r.q, 'by the moment of inertia');
  }
  for (const bad of [{ D: 4, z: 10, P: 80, H: 20 }]) { let threw = false; try { roundBase(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
