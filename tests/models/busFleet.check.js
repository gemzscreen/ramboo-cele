// Stage 3 checks for js/models/busFleet.js.
import { busFleet } from '../../js/models/busFleet.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 900 passengers, 60 places, 85%, 12 km, 18 km/h, 8 min: 96 min; 17.64706 an hour; 28.23529, so 29
  const h = busFleet({ P: 900, c: 60, f: 85, L: 12, v: 18, t: 8 });
  near(h.T, 96, 'T', 1e-05); near(h.q, 17.647058823529413, 'q', 1e-05); near(h.N, 29, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(300, 2000), c: u(30, 80), f: u(70, 95), L: u(5, 25), v: u(12, 30), t: u(4, 12) }; let r; try { r = busFleet(v); } catch { continue; }
    if ((r.N * 60 * v.c * v.f) / 100 / r.T < v.P - 1e-6 || ((r.N - 1) * 60 * v.c * v.f) / 100 / r.T >= v.P) failures.push('least number of buses');
  }
  for (const bad of [{ P: 900, c: 60, f: 120, L: 12, v: 18, t: 8 }]) { let threw = false; try { busFleet(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
