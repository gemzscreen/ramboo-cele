// Stage 3 checks for js/models/towerHeightError.js.
import { towerHeightError } from '../../js/models/towerHeightError.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 m, 45 deg, 30 mm, 20 s: 30 and 200000(9.696274e-5) = 19.39255; root 35.72208 mm
  const h = towerHeightError({ D: 100, q: 45, eD: 30, eq: 20 });
  near(h.a, 30, 'a', 1e-05); near(h.b, 19.39254724438144, 'b', 1e-05); near(h.E, 35.72213443546684, 'E', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(40, 200), q: u(15, 60), eD: u(5, 40), eq: u(5, 60) }; let r; try { r = towerHeightError(v); } catch { continue; }
    const H = (D, q) => 1000 * D * Math.tan((q * Math.PI) / 180); near(H(v.D + v.eD / 1000, v.q) - H(v.D, v.q), r.a, 'moved distance', 1e-3); near((H(v.D, v.q + v.eq / 3600) - H(v.D, v.q - v.eq / 3600)) / 2, r.b, 'moved angle', 1e-3);
  }
  for (const bad of [{ D: 100, q: 90, eD: 30, eq: 20 }]) { let threw = false; try { towerHeightError(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
