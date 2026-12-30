// Stage 3 checks for js/models/unevenCable.js.
import { unevenCable } from '../../js/models/unevenCable.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 m, 5 m, 4 m, 10 kN/m: 100(2)/5 = 40; 16 000/8 = 2000; hypot(2000, 600) = 2088.06
  const h = unevenCable({ L: 100, c: 5, s: 4, w: 10 });
  near(h.x, 40, 'x', 1e-05); near(h.H, 2000, 'H', 1e-05); near(h.T, 2088.06130178211, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(30, 200), c: u(1, 10), s: u(2, 15), w: u(1, 40) }; let r; try { r = unevenCable(v); } catch { continue; }
    near((v.w * (v.L - r.x) ** 2) / (2 * r.H), v.s + v.c, 'depth below A'); near((v.w * v.L ** 2) / 2 - r.H * v.c, v.L * v.w * r.x, 'moment about A');
  }
  for (const bad of [{ L: 100, c: 5, s: 0, w: 10 }]) { let threw = false; try { unevenCable(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
