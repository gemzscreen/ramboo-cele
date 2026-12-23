// Stage 3 checks for js/models/ditchPeak.js.
import { ditchPeak } from '../../js/models/ditchPeak.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 m, 0.02, 0.4, 25 ha, 5000/(t + 30): 12.114752; 118.72324; 3.2978679
  const h = ditchPeak({ L: 600, S: 0.02, C: 0.4, A: 25, a: 5000, b: 30 });
  near(h.t, 12.114752, 't', 1e-5); near(h.Q, 3.2978679, 'Q', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(300, 1500), S: u(0.005, 0.05), C: u(0.3, 0.7), A: u(5, 60), a: u(3000, 8000), b: u(15, 40) }; let r; try { r = ditchPeak(v); } catch { continue; }
    near((r.t / 0.0195) ** (1 / 0.77), v.L / Math.sqrt(v.S), 'Kirpich', 1e-5); near((r.Q * 3600) / (v.A * 1e4), (v.C * r.i) / 1000, 'depth in one hour');
  }
  for (const bad of [{ L: 600, S: 0, C: 0.4, A: 25, a: 5000, b: 30 }]) { let threw = false; try { ditchPeak(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
