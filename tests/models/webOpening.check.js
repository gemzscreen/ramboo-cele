// Stage 3 checks for js/models/webOpening.js.
import { webOpening } from '../../js/models/webOpening.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 180/0.45 = 400; 0.6(120)(0.4) = 28.8; 400 000/373.5 = 1070.95
  const h = webOpening({ M: 180, V: 120, z: 0.45, L: 0.8, fy: 415 });
  near(h.N, 400, 'N', 1e-05); near(h.Mt, 28.8, 'Mt', 1e-05); near(h.As, 1070.95046854083, 'As', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(60, 500), V: u(40, 250), z: u(0.3, 0.7), L: u(0.4, 1.2), fy: u(275, 420) }; let r; try { r = webOpening(v); } catch { continue; }
    near((2 * r.Mt) / v.L + 0.4 * v.V, v.V, 'shear of both chords'); near(r.As * 0.9 * v.fy * v.z, 1000 * v.M, 'moment of the chords');
  }
  for (const bad of [{ M: 180, V: 120, z: 0.45, L: 0, fy: 415 }]) { let threw = false; try { webOpening(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
