// Stage 3 checks for js/models/spiralLength.js.
import { spiralLength } from '../../js/models/spiralLength.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 80 km/h, 250 m: 0.036(512000)/250 = 73.728 m.
  near(spiralLength({ V: 80, R: 250 }).Ls, 73.728, 'Ls');
  for (let i = 0; i < runs; i++) { const v = { V: u(40, 110), R: u(80, 900) }; const r = spiralLength(v); const time = r.Ls / (v.V / 3.6); near(((v.V / 3.6) ** 2 / v.R) / time, r.rate, 'rate'); near(r.rate, 1 / (0.036 * 3.6 ** 3), 'the same rate for all'); near((r.Ls / (2 * v.R)) * (180 / Math.PI), r.S, 'spiral angle'); }
  for (const bad of [{ V: 80, R: 0 }]) { let threw = false; try { spiralLength(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
