// Stage 3 checks for js/models/movingHorn.js.
import { movingHorn } from '../../js/models/movingHorn.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 123.48 km/h, 400 Hz: 34.3 m/s; 444.44444 and 363.63636; 18.181818 percent
  const h = movingHorn({ v: 123.48, f: 400 });
  near(h.fa, 444.444444, 'fa', 1e-05); near(h.fb, 363.636364, 'fb', 1e-05); near(h.drop, 18.1818182, 'drop', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { v: u(0, 350), f: u(200, 1000) }; let r; try { r = movingHorn(v); } catch { continue; }
    // Two crests one period apart, timed at a listener 500 m ahead.
    const T = 1 / v.f; const t1 = 500 / 343; const t2 = T + (500 - r.u * T) / 343; near(1 / (t2 - t1), r.fa, 'crests at the listener', 1e-6); near(r.fb * r.lb, 343, 'wave speed behind');
  }
  for (const bad of [{ v: 100, f: 0 }]) { let threw = false; try { movingHorn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
