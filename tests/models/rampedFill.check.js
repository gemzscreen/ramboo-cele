// Stage 3 checks for js/models/rampedFill.js.
import { rampedFill } from '../../js/models/rampedFill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 500 mm, 4 m, 2 m2/year, 6 months, after 15: 2/16 = 0.125; 39.89423%; 300.5289 mm; 81.408 + 3 = 84.408 months
  const h = rampedFill({ S: 500, H: 4, cv: 2, tc: 6, t: 15 });
  near(h.Tv, 0.125, 'Tv', 1e-05); near(h.U, 39.89422804014327, 'U', 1e-05); near(h.d, 300.5288597992836, 'd', 1e-05); near(h.t90, 84.408, 't90', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { S: u(200, 900), H: u(2, 6), cv: u(0.8, 4), tc: u(3, 9), t: u(10, 24) }; let r; try { r = rampedFill(v); } catch { continue; }
    near((Math.PI / 4) * (r.U / 100) ** 2, r.Tv, 'time factor');
  }
  for (const bad of [{ S: 500, H: 4, cv: 2, tc: 6, t: 5 }]) { let threw = false; try { rampedFill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
