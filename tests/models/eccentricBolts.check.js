// Stage 3 checks for js/models/eccentricBolts.js.
import { eccentricBolts } from '../../js/models/eccentricBolts.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120 kN at 150 mm, 140 by 80: J = 29400 + 25600 = 55000; fx 26.1818182, fy 22.9090909; R 50.2660689
  const h = eccentricBolts({ P: 120, e: 150, g: 140, p: 80 });
  near(h.J, 55, 'J', 1e-05); near(h.fx, 26.1818182, 'fx', 1e-05); near(h.R, 50.2660689, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(40, 250), e: u(100, 350), g: u(80, 200), p: u(60, 110) }; let r; try { r = eccentricBolts(v); } catch { continue; }
    // All six bolts: their turning forces balance the moment, and none is loaded more.
    let M = 0; let most = 0; for (const x of [-v.g / 2, v.g / 2]) for (const y of [-v.p, 0, v.p]) { const X = (r.M * y) / (1000 * r.J); const Y = (r.M * x) / (1000 * r.J); M += X * y + Y * x; most = Math.max(most, Math.hypot(X, Y + r.direct)); } near(M, r.M, 'moment'); near(most, r.R, 'most loaded bolt');
  }
  for (const bad of [{ P: 120, e: 0, g: 140, p: 80 }]) { let threw = false; try { eccentricBolts(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
