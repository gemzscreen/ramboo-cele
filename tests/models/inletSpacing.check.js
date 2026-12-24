// Stage 3 checks for js/models/inletSpacing.js.
import { inletSpacing } from '../../js/models/inletSpacing.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 L/s, 0.9, 100 mm/h, 8 m: 0.2 L/s per m, 200 m; 80%: 160 m
  const h = inletSpacing({ Q: 40, C: 0.9, i: 100, w: 8, E: 80 });
  near(h.q, 0.2, 'q', 1e-05); near(h.L1, 200, 'L1', 1e-05); near(h.L, 160, 'L', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(15, 60), C: u(0.7, 0.95), i: u(60, 200), w: u(4, 15), E: u(60, 95) }; let r; try { r = inletSpacing(v); } catch { continue; }
    let f = v.Q; for (let k = 0; k < 4; k++) f = f * (1 - v.E / 100) + r.q * r.L; near(f, v.Q, 'the gutter is full again at each inlet');
  }
  for (const bad of [{ Q: 40, C: 0.9, i: 0, w: 8, E: 80 }]) { let threw = false; try { inletSpacing(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
