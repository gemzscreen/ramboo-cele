// Stage 3 checks for js/models/stairFlight.js.
import { stairFlight } from '../../js/models/stairFlight.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 10 treads of 300 with risers of 160 (3-4-5 family 8:15:17): c = 340/300; D = 0.024·150·1.13333 + 1.92 + 1 = 7.0 kPa; wu = 16.08; Mu = 16.08·9/8 = 18.09 kN.m; climb 1.76 m
  const h = stairFlight({ n: 10, R: 160, T: 300, t: 150 }); near(h.D, 7, 'dead'); near(h.Mu, 18.09, 'moment'); near(h.climb, 1.76, 'climb'); near(h.least, 150, 'least');
  for (let i = 0; i < runs; i++) { const v = { n: Math.round(u(6, 16)), R: u(120, 200), T: u(250, 330), t: u(100, 250) }; const r = stairFlight(v); near(Math.tan((r.slope * Math.PI) / 180) * v.T, v.R, 'slope'); if (r.gap !== null && (r.gap > 3 * v.t + 1e-9 || r.gap > 300)) failures.push('bars too far apart'); }
  let threw = false; try { stairFlight({ n: 0, R: 1, T: 1, t: 100 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
