// Stage 3 checks for js/models/twoMixes.js.
import { twoMixes } from '../../js/models/twoMixes.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 and 200 kg, 12 and 18 min, 12 t, 10 h, 600 and 500 pesos: x = 20, y = 20; 12000 + 10000 = 22000
  const h = twoMixes({ c1: 400, c2: 200, t1: 12, t2: 18, C: 12, H: 10, p1: 600, p2: 500 });
  near(h.x, 20, 'x', 1e-05); near(h.y, 20, 'y', 1e-05); near(h.Z, 22000, 'Z', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { c1: u(350, 450), c2: u(180, 260), t1: u(8, 14), t2: u(15, 22), C: u(8, 16), H: u(8, 12), p1: u(400, 900), p2: u(400, 900) }; let r; try { r = twoMixes(v); } catch { continue; }
    let best = 0; for (let i = 0; i <= 4000; i++) { const x = ((r.K / v.c1) * i) / 4000; const y = Math.min((r.K - v.c1 * x) / v.c2, (r.M - v.t1 * x) / v.t2); if (y >= 0) best = Math.max(best, x * v.p1 + y * v.p2); } if (best > r.Z + 1e-6 || best < 0.998 * r.Z) failures.push('search along the limits');
  }
  for (const bad of [{ c1: 0, c2: 200, t1: 12, t2: 18, C: 12, H: 10, p1: 600, p2: 500 }]) { let threw = false; try { twoMixes(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
