// Stage 3 checks for js/models/jetHole.js.
import { jetHole } from '../../js/models/jetHole.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 mm, 2 m, 2.4 m, 0.75 m, 7.6 L/s: 2.4/(2 sqrt 1.5) = 0.979796; 0.617904; 0.630645; 0.08
  const h = jetHole({ d: 50, h: 2, x: 2.4, y: 0.75, Q: 7.6 });
  near(h.Cv, 0.9797958971132713, 'Cv', 1e-05); near(h.Cd, 0.6179014336873777, 'Cd', 1e-05); near(h.l, 0.08, 'l', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(20, 80), h: u(1, 4), x: u(1, 3), y: u(0.5, 2), Q: u(1, 10) }; let r; try { r = jetHole(v); } catch { continue; }
    near((v.x / r.v) ** 2 * 9.81 / 2, v.y, 'free fall'); near((r.Cc * Math.PI * v.d ** 2 * r.v) / 4000, v.Q, 'flow through the narrowest section'); near(r.v ** 2 / 19.62 + r.l, v.h, 'energy');
  }
  for (const bad of [{ d: 50, h: 0, x: 2.4, y: 0.75, Q: 7.6 }]) { let threw = false; try { jetHole(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
