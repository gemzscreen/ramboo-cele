// Stage 3 checks for js/models/gerberBeam.js.
import { gerberBeam } from '../../js/models/gerberBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 and 6 m, 20 kN/m, 40 kN: C = 80; A = 60 + 80 = 140; M = 90 + 240 = 330
  const h = gerberBeam({ a: 3, b: 6, w: 20, P: 40 });
  near(h.C, 80, 'C', 1e-05); near(h.A, 140, 'A', 1e-05); near(h.M, 330, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(1, 5), b: u(3, 9), w: u(5, 50), P: u(10, 100) }; let r; try { r = gerberBeam(v); } catch { continue; }
    const T = v.w * (v.a + v.b) + v.P; near(r.A + r.C, T, 'forces'); near(r.M + r.C * (v.a + v.b), (v.w * (v.a + v.b) ** 2) / 2 + v.P * (v.a + v.b / 2), 'moments about A');
  }
  for (const bad of [{ a: 0, b: 6, w: 20, P: 40 }]) { let threw = false; try { gerberBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
