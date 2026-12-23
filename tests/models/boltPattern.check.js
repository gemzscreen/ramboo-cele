// Stage 3 checks for js/models/boltPattern.js.
import { boltPattern } from '../../js/models/boltPattern.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 rows at 80, gauge 120, 150 kN at 200 mm: J = 6(60²) + 4(80²) = 47200; fx = 30000(80)/47200 = 50.85; fy = 25 + 38.14 = 63.14; 81.07 kN
  const h = boltPattern({ n: 3, p: 80, g: 120, e: 200, P: 150, d: 20 });
  near(h.J, 47200, 'J'); near(h.Fmax, 81.0698, 'Fmax', 1e-4); near(h.stress, 258.053, 'stress', 1e-3); near(h.ic, 39.3333, 'ic', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { n: 1 + Math.floor(u(1, 5)), p: u(60, 100), g: u(80, 200), e: u(5, 400), P: u(20, 300), d: 20 }; const r = boltPattern(v);
    // Balance of forces and moments, and every force square to the line from the still point
    near(r.bolts.reduce((a, b) => a + b.fy, 0), -v.P, 'vertical'); near(r.bolts.reduce((a, b) => a + b.fx, 0), 0, 'horizontal'); near(r.bolts.reduce((a, b) => a + b.fx * b.y - b.fy * b.x, 0), v.P * v.e, 'moment'); for (const b of r.bolts) near((b.x + r.ic) * b.fx + b.y * b.fy, 0, 'square', 1e-4);
  }
  for (const bad of [{ n: 0, p: 80, g: 120, e: 200, P: 150, d: 20 }]) { let threw = false; try { boltPattern(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
