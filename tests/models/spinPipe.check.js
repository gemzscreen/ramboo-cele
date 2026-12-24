// Stage 3 checks for js/models/spinPipe.js.
import { spinPipe } from '../../js/models/spinPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.6 m, 0.5 m, 50 mm, 200 rpm, 200 kPa: 20.94395 rad/s; 4.905 + 78.95684 = 83.86184; 164.6623 N; sqrt(390.19)/0.6 = 32.92213 rad/s = 314.3832
  const h = spinPipe({ r: 0.6, z: 0.5, d: 50, N: 200, pm: 200 });
  near(h.p, 83.86183520871488, 'p', 1e-05); near(h.F, 164.66232838016032, 'F', 1e-05); near(h.N2, 314.38238120720035, 'N2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { r: u(0.3, 1.2), z: u(0.2, 1), d: u(25, 100), N: u(60, 400), pm: u(50, 400) }; let r; try { r = spinPipe(v); } catch { continue; }
    near(spinPipe({ ...v, N: r.N2 }).p, v.pm, 'pressure at the new speed');
  }
  for (const bad of [{ r: 0.6, z: 0.5, d: 50, N: 200, pm: 4 }]) { let threw = false; try { spinPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
