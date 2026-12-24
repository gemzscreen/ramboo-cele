// Stage 3 checks for js/models/inclinedTube.js.
import { inclinedTube } from '../../js/models/inclinedTube.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 degrees, 5 on 50 mm, 0.8: 7.848(100)(0.51) = 400.248; 0.01/0.51; sine 0.25 for 7.848(0.26)
  const h = inclinedTube({ q: 30, L: 100, d: 5, D: 50, s: 0.8, u: 2.04048 });
  near(h.p, 400.248, 'p', 1e-05); near(h.er, 1.9607843137254901, 'er', 1e-05); near(h.qn, 14.477512185929925, 'qn', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(8, 30), L: u(50, 300), d: u(4, 8), D: u(30, 80), s: u(0.8, 0.95), u: u(1.5, 3) }; let r; try { r = inclinedTube(v); } catch { continue; }
    near(inclinedTube({ ...v, q: r.qn, L: 1 }).p, v.u, 'slope for u'); const fall = (v.L * v.d ** 2) / v.D ** 2; near(9.81 * v.s * (v.L * r.S + fall), r.p, 'same volume');
  }
  for (const bad of [{ q: 30, L: 100, d: 60, D: 50, s: 0.8, u: 2 }]) { let threw = false; try { inclinedTube(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
