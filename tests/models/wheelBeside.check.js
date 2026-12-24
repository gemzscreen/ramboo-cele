// Stage 3 checks for js/models/wheelBeside.js.
import { wheelBeside } from '../../js/models/wheelBeside.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 kN, 1 m deep, 1 m to the side, 18: 18; 23.87324/2^2.5 = 4.220232 kPa; best (47.74648/18)^(1/3) = 1.384267 m
  const h = wheelBeside({ W: 50, z: 1, x: 1, g: 18 });
  near(h.ps, 18, 'ps', 1e-05); near(h.pw, 4.220232731986434, 'pw', 1e-05); near(h.best, 1.3842768640256913, 'best', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(10, 100), z: u(0.3, 4), x: u(-3, 3), g: u(15, 20) }; let r; try { r = wheelBeside(v); } catch { continue; }
    near(wheelBeside({ ...v, x: 0 }).pw, r.over, 'straight above'); for (const k of [0.95, 1.05]) if (wheelBeside({ ...v, x: 0, z: k * r.best }).p < r.least) failures.push('not the least pressure');
  }
  for (const bad of [{ W: 50, z: 0, x: 1, g: 18 }]) { let threw = false; try { wheelBeside(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
