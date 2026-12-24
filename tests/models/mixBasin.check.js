// Stage 3 checks for js/models/mixBasin.js.
import { mixBasin } from '../../js/models/mixBasin.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 14 400 m3/day, 20 min: 200 m3; G 45: 405 W; 0.5 m/s: 405/112.5 = 3.6 m2
  const h = mixBasin({ Q: 14400, t: 20, G: 45, u: 0.5 });
  near(h.V, 200, 'V', 1e-05); near(h.N, 405, 'N', 1e-05); near(h.A, 3.6, 'A', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(2000, 30000), t: u(15, 40), G: u(20, 70), u: u(0.3, 0.7) }; let r; try { r = mixBasin(v); } catch { continue; }
    near(Math.sqrt((900 * r.A * v.u ** 3) / (0.001 * r.V)), v.G, 'gradient from the paddles');
  }
  for (const bad of [{ Q: 0, t: 20, G: 45, u: 0.5 }]) { let threw = false; try { mixBasin(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
