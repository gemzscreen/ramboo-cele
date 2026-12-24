// Stage 3 checks for js/models/solarLamp.js.
import { solarLamp } from '../../js/models/solarLamp.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 W, 10 h: 2000 Wh; 5 h, 80%: 500 W; 2 nights, 50%: 8000 Wh
  const h = solarLamp({ P: 200, t: 10, h: 5, n: 80, d: 2, u: 50 });
  near(h.W, 500, 'W', 1e-05); near(h.B, 8000, 'B', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(50, 500), t: u(6, 12), h: u(3, 5.5), n: u(60, 85), d: 2, u: 50 }; let r; try { r = solarLamp(v); } catch { continue; }
    near((r.W * v.h * v.n) / 100, v.P * v.t, 'energy of a day');
  }
  for (const bad of [{ P: 200, t: 10, h: 0, n: 80, d: 2, u: 50 }]) { let threw = false; try { solarLamp(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
