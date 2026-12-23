// Stage 3 checks for js/models/approachSaturation.js.
import { approachSaturation } from '../../js/models/approachSaturation.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1800, 2, 30, 90, 900: 1200; 0.75; 25
  const h = approachSaturation({ s: 1800, n: 2, g: 30, C: 90, q: 900 });
  near(h.c, 1200, 'c', 1e-05); near(h.X, 0.75, 'X', 1e-05); near(h.gm, 25, 'gm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(1600, 1950), n: Math.round(u(1, 3)), g: u(15, 50), C: u(60, 120), q: u(300, 1500) }; let r; try { r = approachSaturation(v); } catch { continue; }
    near((3600 / v.C) * v.g * ((v.s * v.n) / 3600), r.c, 'cycles in an hour');
  }
  for (const bad of [{ s: 1800, n: 2, g: 100, C: 90, q: 900 }]) { let threw = false; try { approachSaturation(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
