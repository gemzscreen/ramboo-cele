// Stage 3 checks for js/models/roadMirror.js.
import { roadMirror } from '../../js/models/roadMirror.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: R = 2, 19 m away, 3 m high: f = 1; 0.95 m; 150 mm
  const h = roadMirror({ R: 2, d: 19, h: 3 });
  near(h.q, 0.95, 'q', 1e-05); near(h.y, 150, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(1, 4), d: u(5, 40), h: u(1.4, 4) }; let r; try { r = roadMirror(v); } catch { continue; }
    near(1 / v.d - 1 / r.q, -1 / r.f, 'mirror equation');
  }
  for (const bad of [{ R: 0, d: 19, h: 3 }]) { let threw = false; try { roadMirror(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
