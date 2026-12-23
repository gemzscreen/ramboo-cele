// Stage 3 checks for js/models/divingBell.js.
import { divingBell } from '../../js/models/divingBell.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2.5 m, 10 m, 4 m2: 10.05x^2 - 226.925x + 251.25 = 0, x = 1.1675668; 101.3 + 10.05(8.8324332) = 190.06595; 1005/101.3 = 9.9210267
  const h = divingBell({ H: 2.5, d: 10, A: 4 });
  near(h.x, 1.1675668, 'x', 1e-5); near(h.p, 190.06595, 'p', 1e-5); near(h.V, 9.9210267, 'V', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(1.5, 4), d: u(4, 30), A: u(2, 10) }; let r; try { r = divingBell(v); } catch { continue; }
    near(r.p * (v.H - r.x), 101.3 * v.H, 'Boyle'); near((101.3 * (v.A * v.H + r.V)) / (v.A * v.H), r.full, 'air at the rim'); if (!(r.x > 0 && r.x < v.H)) failures.push('water level');
  }
  for (const bad of [{ H: 2.5, d: 1, A: 4 }]) { let threw = false; try { divingBell(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
