// Stage 3 checks for js/models/gammaSafe.js.
import { gammaSafe } from '../../js/models/gammaSafe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 160 mSv/h, 200 mm, 50 mm, 25: 1/16: 10 000/25 = 400: 20 m; without 80 m
  const h = gammaSafe({ D: 160, t: 200, hv: 50, a: 25 });
  near(h.D1, 10000, 'D1', 1e-05); near(h.d, 20, 'd', 1e-05); near(h.d0, 80, 'd0', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(50, 300), t: u(80, 300), hv: u(40, 60), a: u(5, 25) }; let r; try { r = gammaSafe(v); } catch { continue; }
    near((r.D1 / r.d ** 2), v.a, 'dose rate at the rope');
  }
  for (const bad of [{ D: 0, t: 200, hv: 50, a: 25 }]) { let threw = false; try { gammaSafe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
