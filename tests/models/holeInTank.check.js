// Stage 3 checks for js/models/holeInTank.js.
import { holeInTank } from '../../js/models/holeInTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: H 3, hole at 1, bottom at 1, Cv 1: reach = 2√(2·2) = 4; v = √(4g) = 6.2642; best = 1
  const h = holeInTank({ H: 3, y: 1, a: 1, Cv: 1 });
  near(h.X, 4, 'X'); near(h.v, 6.264184, 'v'); near(h.best, 1, 'best'); near(h.t, 0.638551, 't', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(1, 3), y: 0, a: u(0, 2), Cv: u(0.9, 1) }; v.y = u(0, v.H); const r = holeInTank(v);
    near(r.v * r.t, r.X, 'speed times time'); near(r.at(0), r.X, 'path'); for (let j = 0; j <= 50; j++) if (holeInTank({ ...v, y: (j * v.H) / 50 }).X > r.Xbest + 1e-9) failures.push('a farther jet'); if (r.twin !== null) near(holeInTank({ ...v, y: r.twin }).X, r.X, 'twin');
    let x = 0; let z = v.y + v.a; let q = 0; const dt = r.t / 4000; for (let j = 0; j < 4000; j++) { x += r.v * dt; z -= (q + 4.905 * dt) * dt; q += 9.81 * dt; } near(x, r.X, 'step x', 1e-6); near(z, 0, 'step z', 1e-6);
  }
  for (const bad of [{ H: 3, y: 3.5, a: 1, Cv: 1 }, { H: 3, y: 1, a: 1, Cv: 1.2 }]) { let threw = false; try { holeInTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
