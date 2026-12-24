// Stage 3 checks for js/models/armSprinkler.js.
import { armSprinkler } from '../../js/models/armSprinkler.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.2 pi L/s, 10 mm nozzles, 0.3 m: 4 m/s; 0.7539822 N m; friction half of it: 2/0.3 rad/s = 63.66198 rpm
  const h = armSprinkler({ Q: 0.6283185307179586, d: 10, R: 0.3, f: 0.3769911184307752 });
  near(h.V, 4, 'V', 1e-05); near(h.T, 0.7539822368615503, 'T', 1e-05); near(h.s, 63.66197723675813, 's', 1e-05); near(h.s0, 127.32395447351627, 's0', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(0.3, 1.5), d: u(6, 14), R: u(0.15, 0.4), f: u(0.05, 0.4) }; let r; try { r = armSprinkler(v); } catch { continue; }
    const w = (r.s * Math.PI) / 30; near(v.Q * (r.V - w * v.R) * v.R, v.f, 'torque of the water while it turns');
  }
  for (const bad of [{ Q: 0.1, d: 10, R: 0.3, f: 5 }]) { let threw = false; try { armSprinkler(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
