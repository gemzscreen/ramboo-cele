// Stage 3 checks for js/models/basementRaft.js.
import { basementRaft } from '../../js/models/basementRaft.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 27000 kN, 12 x 18, 3 m, 18, 6 m: 125; 71; 71(216)/432 = 35.5; 6.944444
  const h = basementRaft({ Q: 27000, B: 12, L: 18, D: 3, G: 18, z: 6 });
  near(h.q, 125, 'q', 1e-05); near(h.net, 71, 'net', 1e-05); near(h.s, 35.5, 's', 1e-05); near(h.D0, 6.944444444444445, 'D0', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(20000, 60000), B: u(10, 16), L: u(12, 24), D: u(1, 4), G: u(16, 20), z: u(2, 12) }; let r; try { r = basementRaft(v); } catch { continue; }
    near(r.s * (v.B + v.z) * (v.L + v.z), v.Q - v.G * v.D * v.B * v.L, 'net load'); near(r.net, v.G * (r.D0 - v.D), 'missing depth');
  }
  for (const bad of [{ Q: 2700, B: 12, L: 18, D: 3, G: 18, z: 6 }]) { let threw = false; try { basementRaft(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
