// Stage 3 checks for js/models/hangingPlate.js.
import { hangingPlate } from '../../js/models/hangingPlate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.001 m^2 at 10 m/s: 100 N; half way down: 50 N; sin = 2(100)(0.5)/200 = 0.5
  const h = hangingPlate({ d: 35.68248232305542, V: 10, W: 200, L: 1, y: 0.5 });
  near(h.F, 100, 'F', 1e-05); near(h.P, 50, 'P', 1e-05); near(h.q, 30, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(20, 40), V: u(6, 12), W: u(400, 900), L: u(0.8, 1.5), y: u(0.4, 0.6) }; let r; try { r = hangingPlate(v); } catch { continue; }
    const a = (r.q * Math.PI) / 180; near(r.F * Math.cos(a) * (v.y / Math.cos(a)), v.W * (v.L / 2) * Math.sin(a), 'moments about the hinge');
  }
  for (const bad of [{ d: 100, V: 20, W: 200, L: 1, y: 0.5 }]) { let threw = false; try { hangingPlate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
