// Stage 3 checks for js/models/sandVibrated.js.
import { sandVibrated } from '../../js/models/sandVibrated.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 15 kN/m3, 2.65, 0.85 and 0.45, 5 m, 80 percent: e = 25.9965/15 - 1 = 0.7331; 29.225; 0.53; 5000(0.2031)/1.7331 = 585.94426
  const h = sandVibrated({ gd: 15, Gs: 2.65, emax: 0.85, emin: 0.45, H: 5, Dr2: 80 });
  near(h.e, 0.7331, 'e', 1e-05); near(h.Dr, 29.225, 'Dr', 1e-05); near(h.s, 585.94426, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { gd: u(14, 16), Gs: u(2.6, 2.7), emax: u(0.8, 1), emin: u(0.35, 0.5), H: u(2, 8), Dr2: u(65, 95) }; let r; try { r = sandVibrated(v); } catch { continue; }
    // The solids of a column stay the same: dry unit weight times height.
    near(v.gd * v.H, ((9.81 * v.Gs) / (1 + r.e2)) * (v.H - r.s / 1000), 'solids kept');
  }
  for (const bad of [{ gd: 15, Gs: 2.65, emax: 0.45, emin: 0.85, H: 5, Dr2: 80 }]) { let threw = false; try { sandVibrated(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
