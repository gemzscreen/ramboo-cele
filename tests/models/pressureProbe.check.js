// Stage 3 checks for js/models/pressureProbe.js.
import { pressureProbe } from '../../js/models/pressureProbe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 535 + 155 = 690; 2.66(690)(250)/80 = 5735.63; 550/5.5 = 100; 144 and 58.86: 41.14/85.14
  const h = pressureProbe({ V0: 535, V1: 115, V2: 195, p1: 100, p2: 350, pl: 650, z: 8, zw: 2, w: 18 });
  near(h.E, 5735.625, 'E', 1e-05); near(h.cu, 100, 'cu', 1e-05); near(h.K, 0.48320413436692505, 'K', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V0: u(500, 560), V1: u(80, 140), V2: u(170, 260), p1: u(90, 180), p2: u(300, 500), pl: u(600, 1200), z: u(5, 10), zw: u(1, 4), w: u(17, 20) }; let r; try { r = pressureProbe(v); } catch { continue; }
    near((r.E / 2.66) * ((v.V2 - v.V1) / r.Vm), v.p2 - v.p1, 'slope of the straight part'); near(r.K * (r.st - r.uw) + r.uw, v.p1, 'total side pressure');
  }
  for (const bad of [{ V0: 535, V1: 195, V2: 115, p1: 100, p2: 350, pl: 650, z: 8, zw: 2, w: 18 }]) { let threw = false; try { pressureProbe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
