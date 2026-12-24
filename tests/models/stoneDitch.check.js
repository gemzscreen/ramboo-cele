// Stage 3 checks for js/models/stoneDitch.js.
import { stoneDitch } from '../../js/models/stoneDitch.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 Pa, 1%, 3 to 1, 0.035: 0.509684 m; 0.779334 m^2; 3.223525 m; 0.241764; 0.864
  const h = stoneDitch({ s: 50, S: 1, z: 3, n: 0.035 });
  near(h.y, 0.5096839959225281, 'y', 1e-05); near(h.Q, 0.8641385402902291, 'Q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(20, 120), S: u(0.5, 6), z: u(1.5, 5), n: u(0.025, 0.05) }; let r; try { r = stoneDitch(v); } catch { continue; }
    near((9810 * r.y * v.S) / 100, v.s, 'shear on the bottom'); near((r.Q * v.n) / (r.A * Math.sqrt(v.S / 100)), (r.A / r.P) ** (2 / 3), 'Manning');
  }
  for (const bad of [{ s: 50, S: 0, z: 3, n: 0.035 }]) { let threw = false; try { stoneDitch(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
