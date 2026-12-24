// Stage 3 checks for js/models/ballPlug.js.
import { ballPlug } from '../../js/models/ballPlug.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: R = 0.5, a = 0.3, center 0.4 up: cap 0.1^2(1.4)pi/3 = 0.014/3 pi; ball pi/6: V = 0.162 pi; 4 m: 9810(0.36 - 0.162)pi; s = 2: 9810 pi/3 more
  const h = ballPlug({ D: 1000, d: 600, H: 4, s: 2 });
  near(h.V, 508.93800988154646, 'V', 1e-05); near(h.F, 6102.166738479743, 'F', 1e-05); near(h.P, 16375.174715718365, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(200, 600), d: u(80, 190), H: u(1, 5), s: u(1.2, 7.8) }; let r; try { r = ballPlug(v); } catch { continue; }
    const R = v.D / 2000; let F = 0; const n = 20000; const lo = -r.x; for (let i = 0; i < n; i++) { const z = lo + ((i + 0.5) * (R - lo)) / n; F += 9810 * (v.H - (z - lo)) * 2 * Math.PI * z * ((R - lo) / n); } near(F, r.F, 'pressure over the surface', 1e-4);
  }
  for (const bad of [{ D: 1000, d: 1000, H: 4, s: 2 }]) { let threw = false; try { ballPlug(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
