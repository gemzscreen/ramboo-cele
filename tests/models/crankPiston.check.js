// Stage 3 checks for js/models/crankPiston.js.
import { crankPiston } from '../../js/models/crankPiston.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: r 60, l 100, 90 degrees, 300/pi rpm: w = 10, u = 0.6; the rod drops 60: cos = 0.8, x = 60 + 20 = 80; v = 0.6
  const h = crankPiston({ r: 60, l: 100, q: 90, N: 95.49296585513721 });
  near(h.u, 0.6, 'u', 1e-05); near(h.x, 80, 'x', 1e-05); near(h.v, 0.6, 'v', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { r: u(30, 80), l: u(120, 300), q: u(20, 160), N: u(200, 1200) }; let r; try { r = crankPiston(v); } catch { continue; }
    const e = 1e-4; const b = crankPiston({ ...v, q: v.q + e }); near(((b.x - r.x) * r.w * 180) / (e * Math.PI) / 1000, r.v, 'from the travel', 1e-4);
  }
  for (const bad of [{ r: 100, l: 100, q: 90, N: 300 }]) { let threw = false; try { crankPiston(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
