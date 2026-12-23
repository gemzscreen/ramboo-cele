// Stage 3 checks for js/models/reducedLiveLoad.js.
import { reducedLiveLoad } from '../../js/models/reducedLiveLoad.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 x 6 m, 3 floors, 5 and 2.4 kPa: AI = 432; 0.25 + 4.57/20.7846097 = 0.46987400; L = 1.12769759; P = 6.12769759(108) = 661.791340; Pu = 7.80431615(108) = 842.866144.
  const h = reducedLiveLoad({ s1: 6, s2: 6, n: 3, D: 5, Lo: 2.4 });
  near(h.L, 1.1276976, 'L'); near(h.P, 661.79134, 'P'); near(h.Pu, 842.86614, 'Pu');
  near(reducedLiveLoad({ s1: 9, s2: 9, n: 8, D: 5, Lo: 2 }).L, 0.8, 'lower limit'); near(reducedLiveLoad({ s1: 3, s2: 3, n: 1, D: 5, Lo: 2 }).L, 2, 'no reduction for a small area');
  for (let i = 0; i < runs; i++) {
    const v = { s1: u(4, 9), s2: u(4, 9), n: 1 + Math.floor(u(0, 6)), D: u(3, 8), Lo: u(1.9, 4.8) }; const r = reducedLiveLoad(v);
    near(r.Pu, 1.2 * v.D * r.At + 1.6 * (r.P - v.D * r.At), 'combination'); if (r.factor === r.formula) near((r.L / v.Lo - 0.25) ** 2 * 4 * v.n * v.s1 * v.s2, 4.57 ** 2, 'formula', 1e-6);
  }
  for (const bad of [{ s1: 6, s2: 6, n: 2.5, D: 5, Lo: 2.4 }]) { let threw = false; try { reducedLiveLoad(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
