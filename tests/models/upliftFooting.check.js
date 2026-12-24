// Stage 3 checks for js/models/upliftFooting.js.
import { upliftFooting } from '../../js/models/upliftFooting.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 kN, 2 x 2 x 0.4 m, 0.4 m, 2 m, 17: 24(1.6 + 0.256) = 44.544; 17(3.84)(1.6) = 104.448; 1.48992; safety 2: 0.4 + 161.6/69.12 = 2.737963
  const h = upliftFooting({ T: 100, b: 2, t: 0.4, c: 0.4, D: 2, g: 17, F0: 2 });
  near(h.C, 44.544, 'C', 1e-05); near(h.F, 1.48992, 'F', 1e-05); near(h.D2, 2.7379629629629627, 'D2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T: u(60, 300), b: u(1.4, 3.5), t: u(0.3, 0.6), c: u(0.3, 0.6), D: u(1.4, 3.5), g: u(16, 19), F0: u(1.5, 2.5) }; let r; try { r = upliftFooting(v); } catch { continue; }
    if (r.D2 > v.t) near(upliftFooting({ ...v, D: r.D2 }).F, v.F0, 'safety at the new depth');
  }
  for (const bad of [{ T: 100, b: 2, t: 2.4, c: 0.4, D: 2, g: 17, F0: 2 }]) { let threw = false; try { upliftFooting(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
