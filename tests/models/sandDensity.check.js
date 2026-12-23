// Stage 3 checks for js/models/sandDensity.js.
import { sandDensity } from '../../js/models/sandDensity.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: Gs = 2.65, gd = 16.5: e = 25.9965/16.5 - 1 = 0.575545; Dr = (0.8 - 0.575545)/0.4 = 56.11%; S = 10(2.65)/0.575545 = 46.04%.
  const h = sandDensity({ Gs: 2.65, gd: 16.5, w: 10, emax: 0.8, emin: 0.4 });
  near(h.e, 0.575545, 'e', 1e-5); near(h.Dr, 56.1136, 'Dr', 1e-4); near(h.S, 46.0434, 'S', 1e-4);
  for (let i = 0; i < runs; i++) {
    const v = { Gs: u(2.6, 2.75), gd: u(14, 18), w: u(2, 15), emin: u(0.3, 0.45), emax: u(0.7, 1) }; const r = sandDensity(v);
    const solids = v.gd / (v.Gs * 9.81); const voids = 1 - solids; const water = (v.gd * v.w) / 100 / 9.81; // volumes in 1 m^3
    near(r.e, voids / solids, 'e'); near(r.n, voids, 'n'); near(r.S, (100 * water) / voids, 'S');
    near(sandDensity({ ...v, gd: (v.Gs * 9.81) / (1 + v.emin) }).Dr, 100, 'densest state');
  }
  for (const bad of [{ Gs: 0, gd: 16, w: 5, emax: 0.8, emin: 0.4 }, { Gs: 2.6, gd: 30, w: 5, emax: 0.8, emin: 0.4 }, { Gs: 2.6, gd: 16, w: 5, emax: 0.4, emin: 0.8 }]) { let threw = false; try { sandDensity(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
