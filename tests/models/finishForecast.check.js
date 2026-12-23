// Stage 3 checks for js/models/finishForecast.js.
import { finishForecast } from '../../js/models/finishForecast.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300, 120 days, 32 percent: 40; 0.8; 375; 75
  const h = finishForecast({ D: 300, t: 120, p: 32 });
  near(h.PV, 40, 'PV', 1e-05); near(h.SPI, 0.8, 'SPI', 1e-05); near(h.F, 375, 'F', 1e-05); near(h.late, 75, 'late', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(150, 600), t: u(50, 140), p: u(15, 60) }; let r; try { r = finishForecast(v); } catch { continue; }
    near((r.F * v.p) / 100, v.t, 'same pace to the end');
  }
  for (const bad of [{ D: 0, t: 120, p: 32 }]) { let threw = false; try { finishForecast(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
