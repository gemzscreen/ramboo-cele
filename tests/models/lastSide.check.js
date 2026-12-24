// Stage 3 checks for js/models/lastSide.js.
import { lastSide } from '../../js/models/lastSide.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 north, 80 east, 40 south: N 60, E 80: 100 m
  const h = lastSide({ a: 100, b: 80, c: 40, A: 0, B: 90, C: 180 });
  near(h.N, 60, 'N', 1e-05); near(h.E, 80, 'E', 1e-05); near(h.L, 100, 'L', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(50, 150), b: u(50, 150), c: u(50, 150), A: u(5, 40), B: u(80, 120), C: u(170, 210) }; let r; try { r = lastSide(v); } catch { continue; }
    const q = Math.PI / 180; near(r.N + r.L * Math.cos(r.z * q), 0, 'closes north'); near(r.E + r.L * Math.sin(r.z * q), 0, 'closes east');
  }
  for (const bad of [{ a: 100, b: 0, c: 40, A: 0, B: 90, C: 180 }]) { let threw = false; try { lastSide(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
