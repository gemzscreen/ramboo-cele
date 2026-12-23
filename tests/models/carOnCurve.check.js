// Stage 3 checks for js/models/carOnCurve.js.
import { carOnCurve } from '../../js/models/carOnCurve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 80 km/h, 200 m, 8%, 0.14: 6400/25400 = 0.2519685; less 0.08; sqrt(2032) = 45.0777; sqrt(5588) = 74.7529
  const h = carOnCurve({ V: 80, R: 200, e: 8, f: 0.14 });
  near(h.pull, 0.2519685, 'pull', 1e-05); near(h.need, 0.1719685, 'need', 1e-05); near(h.free, 45.0776996, 'free', 1e-05); near(h.top, 74.7529264, 'top', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(20, 140), R: u(50, 600), e: u(0, 12), f: u(0.05, 0.5) }; let r; try { r = carOnCurve(v); } catch { continue; }
    near(carOnCurve({ ...v, V: r.top }).need, v.f, 'at the top speed'); if (v.e > 0) near(carOnCurve({ ...v, V: r.free }).need, 0, 'at the free speed');
    // The exact balance on the slope gives nearly the same friction for these gentle slopes.
    const a = Math.atan(v.e / 100); const c = (v.V / 3.6) ** 2 / (9.81 * v.R); const exact = (c * Math.cos(a) - Math.sin(a)) / (Math.cos(a) + c * Math.sin(a)); if (c < 0.6 && Math.abs(exact - r.need) > 0.05) failures.push(`exact balance: ${exact} vs ${r.need}`);
  }
  for (const bad of [{ V: 80, R: 0, e: 8, f: 0.14 }]) { let threw = false; try { carOnCurve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
