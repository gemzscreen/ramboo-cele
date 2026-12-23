// Stage 3 checks for js/models/spiralColumn.js.
import { spiralColumn } from '../../js/models/spiralColumn.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 450 mm, 8 of 25, spiral 10, 28: Ag 159043.128, Ast 3926.99082; P = 0.6375(3691764.07 + 1649336.14)/1000 = 3404.95138; rho = 0.03(1.47918188 - 1) = 0.0143754565; s = 57.4681583
  const h = spiralColumn({ D: 450, n: 8, db: 25, ds: 10, fc: 28 });
  near(h.P, 3404.95138, 'P', 1e-05); near(h.rho, 0.0143754565, 'rho', 1e-05); near(h.s, 57.4681583, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(350, 700), n: 6 + Math.floor(rng() * 7), db: u(16, 32), ds: u(8, 14), fc: u(21, 42) }; let r; try { r = spiralColumn(v); } catch { continue; }
    // Steel of one turn over the concrete of one pitch.
    near((r.Asp * Math.PI * (r.Dc - v.ds)) / (r.Ach * r.s), r.rho, 'volume ratio'); near(((r.P * 1000) / 0.6375 - 420 * r.Ast) / (0.85 * v.fc) + r.Ast, r.Ag, 'areas');
  }
  for (const bad of [{ D: 90, n: 8, db: 25, ds: 10, fc: 28 }]) { let threw = false; try { spiralColumn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
