// Stage 3 checks for js/models/tieBarArea.js.
import { tieBarArea } from '../../js/models/tieBarArea.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3.5 m, 200, 1.5, 180, 12 mm: 25.2; 140; 807.8382
  const h = tieBarArea({ b: 3.5, h: 200, f: 1.5, fs: 180, d: 12 });
  near(h.F, 25.2, 'F', 1e-05); near(h.A, 140, 'A', 1e-05); near(h.s, 807.83816, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(3, 7.5), h: u(150, 300), f: u(1.2, 1.8), fs: u(140, 250), d: u(10, 16) }; let r; try { r = tieBarArea(v); } catch { continue; }
    near((((Math.PI * v.d ** 2) / 4) * v.fs * 1000) / r.s, 24e-6 * v.b * 1000 * v.h * 1000 * v.f, 'force of the bars', 1e-6);
  }
  for (const bad of [{ b: 3.5, h: 0, f: 1.5, fs: 180, d: 12 }]) { let threw = false; try { tieBarArea(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
