// Stage 3 checks for js/models/ringPull.js.
import { ringPull } from '../../js/models/ringPull.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 mm, 1.5 g, 23 mN, 2 mm: 14.715 + 18.296636 = 33.011636; 8.285/0.25132741 = 32.964967; 131.859868/19.62 = 6.7206864
  const h = ringPull({ D: 40, m: 1.5, F: 23, d: 2 });
  near(h.Fw, 33.011636, 'Fw', 1e-05); near(h.s, 32.964967, 's', 1e-05); near(h.h, 6.7206864, 'h', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(20, 60), m: u(0.5, 2), F: u(20, 40), d: u(0.5, 4) }; let r; try { r = ringPull(v); } catch { continue; }
    near(((r.s / 1000) * Math.PI * v.d) / 1000, (9810 * (r.h / 1000) * Math.PI * (v.d / 1000) ** 2) / 4, 'column in the tube'); near((r.Fw - r.W) / (v.F - r.W), 72.8 / r.s, 'two films');
  }
  for (const bad of [{ D: 40, m: 1.5, F: 10, d: 2 }]) { let threw = false; try { ringPull(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
