// Stage 3 checks for js/models/slurryTrench.js.
import { slurryTrench } from '../../js/models/slurryTrench.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 24 kPa and 16: 6 m; 8 m of difference 6: 96/48 = 2; 1.5: 16 - 8 = 8
  const h = slurryTrench({ c: 24, g: 16, gs: 10, H: 8, F: 1.5 });
  near(h.Hc, 6, 'Hc', 1e-05); near(h.FS, 2, 'FS', 1e-05); near(h.gn, 8, 'gn', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { c: u(15, 30), g: u(16, 19), gs: u(10.3, 12), H: u(10, 20), F: u(1.2, 2) }; let r; try { r = slurryTrench(v); } catch { continue; }
    near(slurryTrench({ ...v, gs: r.gn }).FS, v.F, 'least slurry'); near((v.g * r.Hc ** 2) / 2 - 2 * v.c * r.Hc, 0, 'no push on the empty trench', 1e-6, 1); near(((v.g - v.gs) * v.H ** 2) / 2, (2 * v.c * v.H) / r.FS, 'push balanced');
  }
  for (const bad of [{ c: 24, g: 16, gs: 17, H: 8, F: 1.5 }]) { let threw = false; try { slurryTrench(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
