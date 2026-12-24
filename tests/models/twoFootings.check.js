// Stage 3 checks for js/models/twoFootings.js.
import { twoFootings } from '../../js/models/twoFootings.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 kN on 2 m, 10 MPa: 0.615(400)/20 = 12.3; 900 kN: 4.5 m; same pressure 3 m: 0.615(900)/30 = 18.45
  const h = twoFootings({ P1: 400, P2: 900, B: 2, E: 10 });
  near(h.S, 12.3, 'S', 1e-05); near(h.B2, 4.5, 'B2', 1e-05); near(h.Sp, 18.45, 'Sp', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P1: u(300, 800), P2: u(500, 1600), B: u(1.2, 2.5), E: u(8, 30) }; let r; try { r = twoFootings(v); } catch { continue; }
    near((0.615 * v.P2) / (r.B2 * v.E), r.S, 'equal'); near((0.615 * v.P2) / (r.Bp * v.E), r.Sp, 'same pressure');
  }
  for (const bad of [{ P1: 400, P2: 900, B: 0, E: 10 }]) { let threw = false; try { twoFootings(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
