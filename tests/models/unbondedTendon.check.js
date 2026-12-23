// Stage 3 checks for js/models/unbondedTendon.js.
import { unbondedTendon } from '../../js/models/unbondedTendon.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 by 500, 600 mm2: 0.004; 35 MPa, 1100: 1100 + 70 + 87.5 = 1257.5; a = 754500/8925 = 84.5378151; 0.9(0.7545)(457.731092) = 310.8223; 10 m: 24.8657844
  const h = unbondedTendon({ b: 300, d: 500, A: 600, fc: 35, fe: 1100, L: 10 });
  near(h.fps, 1257.5, 'fps', 1e-6); near(h.a, 84.5378151, 'a', 1e-6); near(h.w, 24.865784, 'w', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 500), d: u(400, 700), A: u(400, 1100), fc: u(28, 42), fe: u(950, 1200), L: u(8, 16) }; let r; try { r = unbondedTendon(v); } catch { continue; }
    near(0.85 * v.fc * v.b * r.a, v.A * r.fps, 'push equals pull'); near((r.w * v.L ** 2) / 8, r.M, 'load'); if (r.fps > v.fe + 420) failures.push('over the limit');
  }
  for (const bad of [{ b: 300, d: 500, A: 6000, fc: 35, fe: 1100, L: 10 }]) { let threw = false; try { unbondedTendon(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
