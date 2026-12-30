// Stage 3 checks for js/models/flangeHoles.js.
import { flangeHoles } from '../../js/models/flangeHoles.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150 x 10, 30 mm, 500: 360 and 372; 0.9(400)(0.6)(500)/1000 = 108; 75(0.38) = 28.5
  const h = flangeHoles({ b: 150, t: 10, d: 30, S: 500 });
  near(h.n, 360, 'n', 1e-05); near(h.M, 108, 'M', 1e-05); near(h.dm, 28.5, 'dm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(100, 200), t: u(8, 20), d: u(20, 40), S: u(200, 2000) }; let r; try { r = flangeHoles(v); } catch { continue; }
    near((r.M / (0.9 * v.S)) * 1000 * v.b * v.t, 1000 * r.n * 1, 'stress on the gross flange'); near(400 * (v.b - 2 * r.dm), 248 * v.b, 'the limit of no reduction');
  }
  for (const bad of [{ b: 150, t: 10, d: 80, S: 500 }]) { let threw = false; try { flangeHoles(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
