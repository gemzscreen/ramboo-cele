// Stage 3 checks for js/models/rodDensity.js.
import { rodDensity } from '../../js/models/rodDensity.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 L, 3 and 19.25 kg, 2.6, 1500, 10 percent: 1625; 37.5; 618.75
  const h = rodDensity({ V: 10, M0: 3, M1: 19.25, G: 2.6, s: 1500, x: 10 });
  near(h.d, 1625, 'd', 1e-05); near(h.e, 37.5, 'e', 1e-05); near(h.S, 618.75, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(8, 15), M0: u(2, 5), M1: u(16, 24), G: u(2.5, 2.8), s: u(1400, 1650), x: u(0, 20) }; let r; try { r = rodDensity(v); } catch { continue; }
    near(r.d / (1000 * v.G) + r.e / 100, 1, 'solids and voids');
  }
  for (const bad of [{ V: 10, M0: 3, M1: 2, G: 2.6, s: 1500, x: 10 }]) { let threw = false; try { rodDensity(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
