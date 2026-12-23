// Stage 3 checks for js/models/ringVolume.js.
import { ringVolume } from '../../js/models/ringVolume.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5, 3, 2 m: 3; 6; 36 pi = 113.0973355
  const h = ringVolume({ R: 5, a: 3, h: 2 });
  near(h.rc, 6, 'rc', 1e-05); near(h.V, 113.0973355, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(2, 20), a: u(1, 8), h: u(0.5, 5) }; let r; try { r = ringVolume(v); } catch { continue; }
    let V = 0; const N = 4000; for (let j = 0; j < N; j++) { const x = ((j + 0.5) * v.a) / N; V += (2 * Math.PI * (v.R + x) * v.h * (1 - x / v.a) * v.a) / N; } near(V, r.V, 'shells', 1e-6);
  }
  for (const bad of [{ R: 5, a: 0, h: 2 }]) { let threw = false; try { ringVolume(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
