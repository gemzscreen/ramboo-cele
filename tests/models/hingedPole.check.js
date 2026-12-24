// Stage 3 checks for js/models/hingedPole.js.
import { hingedPole } from '../../js/models/hingedPole.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 0.64, 3 m, 300 cm2: x = 4.8; sin q = 0.625, 38.68219 deg; 294.3(4.8 - 3.84) = 282.528
  const h = hingedPole({ L: 6, h: 3, s: 0.64, A: 300 });
  near(h.x, 4.8, 'x', 1e-05); near(h.q, 38.68218745348944, 'q', 1e-05); near(h.T, 282.528, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(3, 9), h: u(0.5, 3), s: u(0.45, 0.85), A: u(80, 500) }; let r; try { r = hingedPole(v); } catch { continue; }
    near((r.B * r.x) / 2, (r.W * v.L) / 2, 'moments about the hinge'); near(r.B - r.W, r.T, 'forces'); near(r.x * Math.sin((r.q * Math.PI) / 180), v.h, 'depth');
  }
  for (const bad of [{ L: 6, h: 5.5, s: 0.64, A: 300 }]) { let threw = false; try { hingedPole(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
