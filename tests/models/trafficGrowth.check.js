// Stage 3 checks for js/models/trafficGrowth.js.
import { trafficGrowth } from '../../js/models/trafficGrowth.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8000, 9800 after 3 years; after 6 years 8000(1.225)^2 = 12005
  const h = trafficGrowth({ N1: 8000, N2: 9800, t: 3, T: 6 });
  near(h.N, 12005, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N1: u(2000, 9000), N2: u(9100, 14000), t: u(2, 6), T: u(7, 15) }; let r; try { r = trafficGrowth(v); } catch { continue; }
    near(trafficGrowth({ ...v, T: v.t }).N, v.N2, 'second count'); near(r.N / v.N1, (v.N2 / v.N1) ** (v.T / v.t), 'power form'); if (!(r.N > r.line)) failures.push('below the straight line');
  }
  for (const bad of [{ N1: 8000, N2: 7000, t: 3, T: 6 }]) { let threw = false; try { trafficGrowth(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
