// Stage 3 checks for js/models/plainWall.js.
import { plainWall } from '../../js/models/plainWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 0.6 and 2.2 m, 18, 30 degrees: Pa = 48; W = 57.6 + 76.8 = 134.4; (109.44 + 81.92 - 64)/134.4 = 0.947619; e = 0.152381; 61.0909(1.415584) = 86.4793
  const h = plainWall({ H: 4, a: 0.6, b: 2.2, g: 18, f: 30 });
  near(h.Pa, 48, 'Pa', 1e-05); near(h.x, 0.9476190476190477, 'x', 1e-05); near(h.e, 0.1523809523809524, 'e', 1e-05); near(h.toe, 86.47933884297521, 'toe', 1e-05); near(h.heel, 35.70247933884297, 'heel', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 6), a: u(0.4, 0.8), b: u(2.4, 4), g: u(16, 19), f: u(28, 36) }; let r; try { r = plainWall(v); } catch { continue; }
    if (!r.lifts) { near(((r.toe + r.heel) * v.b) / 2, r.W, 'pressure carries the weight'); near((r.heel * v.b * v.b) / 2 + ((r.toe - r.heel) * v.b * v.b) / 6, r.W * r.x, 'moment about the toe'); }
  }
  for (const bad of [{ H: 4, a: 0.6, b: 0.5, g: 18, f: 30 }]) { let threw = false; try { plainWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
