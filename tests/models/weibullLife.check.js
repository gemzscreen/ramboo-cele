// Stage 3 checks for js/models/weibullLife.js.
import { weibullLife } from '../../js/models/weibullLife.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: shape 2, scale 10, 5 years: exp(-0.25) = 77.88008%
  const h = weibullLife({ e: 10, t: 5, b: 2 });
  near(h.R, 77.8800783071405, 'R', 1e-05); near(h.t10, 3.245928459745012, 't10', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { e: u(5, 25), t: u(2, 10), b: u(1, 4) }; let r; try { r = weibullLife(v); } catch { continue; }
    near(weibullLife({ ...v, t: r.t10 }).R, 90, 'one in ten');
  }
  for (const bad of [{ e: 0, t: 5, b: 2 }]) { let threw = false; try { weibullLife(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
