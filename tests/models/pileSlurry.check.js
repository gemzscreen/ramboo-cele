// Stage 3 checks for js/models/pileSlurry.js.
import { pileSlurry } from '../../js/models/pileSlurry.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 kg, 1150, 20 m, 2 m: 1060/1.02307692 = 1036.09023; 113.909774/0.726190476 = 156.859361; 225.63 - 176.58 = 49.05
  const h = pileSlurry({ mb: 60, r2: 1150, z: 20, zw: 2 });
  near(h.r1, 1036.09023, 'r1', 1e-05); near(h.x, 156.859361, 'x', 1e-05); near(h.dp, 49.05, 'dp', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { mb: u(30, 90), r2: u(1100, 1300), z: u(10, 40), zw: u(0.5, 5) }; let r; try { r = pileSlurry(v); } catch { continue; }
    const V = 1 + r.x / 4200; near((r.r1 + r.x) / V, v.r2, 'mixture'); near((1000 + r.only) / (1 + r.only / 2600), v.r2, 'bentonite alone'); near(1000 / 1000 + v.mb / 2600, (1000 + v.mb) / r.r1, 'volume');
  }
  for (const bad of [{ mb: 60, r2: 1000, z: 20, zw: 2 }]) { let threw = false; try { pileSlurry(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
