// Stage 3 checks for js/models/propGap.js.
import { springProp } from '../../js/models/springProp.js';
import { propGap } from '../../js/models/propGap.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, 30 kN/m, EI = 40000: d0 = 40 mm, f = 0.266667; gap 10, 5 kN/mm: R = 30/0.466667 = 64.2857; d = 10 + 12.857; M = 240 - 128.5714
  const h = propGap({ L: 8, w: 30, I: 200, k: 5, g: 10 });
  near(h.d0, 40, 'd0', 1e-05); near(h.R, 64.28571428571428, 'R', 1e-05); near(h.d, 22.857142857142858, 'd', 1e-05); near(h.M, 111.42857142857144, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: 8, w: u(10, 40), I: 200, k: u(1, 40), g: u(0, 30) }; let r; try { r = propGap(v); } catch { continue; }
    near(r.sag(v.L / 2), r.d, 'sag at midspan'); near(r.mom(r.xp), r.Mp, 'largest moment'); if (r.R > 0) near(r.d, v.g + r.R / v.k, 'beam meets the prop'); const o = springProp({ ...v }); const p = propGap({ ...v, g: 0 }); near(p.R, o.R, 'no gap'); near(p.M, o.M, 'no gap');
  }
  for (const bad of [{ L: 8, w: 0, I: 200, k: 5, g: 10 }]) { let threw = false; try { propGap(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
