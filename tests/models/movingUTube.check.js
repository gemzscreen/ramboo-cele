// Stage 3 checks for js/models/movingUTube.js.
import { movingUTube } from '../../js/models/movingUTube.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.3 m apart, 0.3 m deep, 3 m/s^2, 80 rpm: 900/9.81 = 91.743119; w = 8.37758041, (2.51327412)^2/19.62 = 0.32194461; sqrt(11.772)/0.3 = 11.4367954 rad/s = 109.2134 rpm
  const h = movingUTube({ b: 0.3, y: 0.3, a: 3, N: 80 });
  near(h.d1, 91.743119, 'd1', 1e-05); near(h.d2, 321.9446, 'd2', 1e-05); near(h.Nmax, 109.2134, 'Nmax', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(0.15, 0.6), y: u(0.2, 0.6), a: u(1, 6), N: u(20, 100) }; let r; try { r = movingUTube(v); } catch { continue; }
    // Pressure along the base from the pull of each slice of water, and the levels at the limit.
    let p = 0; for (let i = 0; i < 1000; i++) { const x = ((i + 0.5) * v.b) / 1000; p += (r.w * r.w * x * v.b) / 1000; } near((1000 * p) / 9.81, r.d2, 'turning, slice by slice', 1e-6); const lim = v.N * Math.sqrt((2000 * v.y) / r.d2); near(lim, r.Nmax, 'the difference grows with the square of the speed');
  }
  for (const bad of [{ b: 0.5, y: 0.1, a: 6, N: 80 }]) { let threw = false; try { movingUTube(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
