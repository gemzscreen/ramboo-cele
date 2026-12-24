// Stage 3 checks for js/models/houseCrews.js.
import { houseCrews } from '../../js/models/houseCrews.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 houses a week, 36 worker-days, 5 workers, 6 days: t = 7.2, need 28.8/6 = 4.8, so 5 crews
  const h = houseCrews({ r: 4, D: 36, c: 5, w: 6 });
  near(h.t, 7.2, 't', 1e-05); near(h.need, 4.8, 'need', 1e-05); near(h.N, 5, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { r: 2 + Math.floor(u(0, 7)), D: u(15, 70), c: 3 + Math.floor(u(0, 5)), w: 6 }; let r; try { r = houseCrews(v); } catch { continue; }
    if (!(r.rate >= v.r - 1e-9 && ((r.N - 1) * v.w) / r.t < v.r)) failures.push('least number of crews');
  }
  for (const bad of [{ r: 0, D: 36, c: 5, w: 6 }]) { let threw = false; try { houseCrews(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
