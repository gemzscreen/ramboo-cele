// Stage 3 checks for js/models/tankWall.js.
import { tankWall } from '../../js/models/tankWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 10 kN/m3: 16; 640/15 = 42.6667; 42.6667/2.23607 = 19.0811
  const h = tankWall({ H: 4, g: 10 });
  near(h.R, 16, 'R', 1e-05); near(h.M, 42.666666666666664, 'M', 1e-05); near(h.S, 19.081113407998203, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(2, 8), g: u(9, 13) }; let r; try { r = tankWall(v); } catch { continue; }
    near((r.R * v.H ** 3) / 3, (v.g * v.H ** 5) / 30, 'the top does not move'); near((v.g * v.H ** 3) / 6 - r.R * v.H, r.M, 'moment at the base'); let q = 0; for (let i = 0; i <= 5000; i++) { const z = (i * v.H) / 5000; q = Math.max(q, r.R * z - (v.g * z ** 3) / 6); } near(q, r.S, 'largest moment', 1e-5);
  }
  for (const bad of [{ H: 0, g: 10 }]) { let threw = false; try { tankWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
