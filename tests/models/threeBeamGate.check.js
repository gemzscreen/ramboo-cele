// Stage 3 checks for js/models/threeBeamGate.js.
import { threeBeamGate } from '../../js/models/threeBeamGate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4.5 x 4 m: 397.305/3 = 132.435; y1 = 2(4.5)/(3 sqrt 3) = 1.732051; y3 = 1.732051(5.196152 - 2.828427) = 4.10102
  const h = threeBeamGate({ H: 4.5, b: 4 });
  near(h.F, 132.435, 'F', 1e-05); near(h.y1, 1.7320508075688774, 'y1', 1e-05); near(h.y3, 4.101020514433644, 'y3', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(1.5, 9), b: u(1, 8) }; let r; try { r = threeBeamGate(v); } catch { continue; }
    near((r.y1 + r.y2 + r.y3) / 3, (2 * v.H) / 3, 'center of the whole pressure'); near((9.81 * v.b * (r.d2 ** 2 - r.d1 ** 2)) / 2, r.F, 'middle part');
  }
  for (const bad of [{ H: 0, b: 4 }]) { let threw = false; try { threeBeamGate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
