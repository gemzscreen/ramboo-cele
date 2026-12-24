// Stage 3 checks for js/models/townPump.js.
import { townPump } from '../../js/models/townPump.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6000 people, 120 L, 20%: 720/0.8 = 900 m3; 10 h: 25 L/s; 1 m/s: sqrt(0.1/pi) = 178.4124 mm
  const h = townPump({ N: 6000, q: 120, p: 20, h: 10, v: 1 });
  near(h.Q, 900, 'Q', 1e-05); near(h.s, 25, 's', 1e-05); near(h.D, 178.4124116152771, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: u(2000, 15000), q: u(100, 180), p: u(10, 35), h: u(6, 20), v: u(0.8, 1.8) }; let r; try { r = townPump(v); } catch { continue; }
    near(((Math.PI * (r.D / 1000) ** 2) / 4) * v.v * 3600 * v.h * (1 - v.p / 100), (v.N * v.q) / 1000, 'water used in a day');
  }
  for (const bad of [{ N: 6000, q: 120, p: 100, h: 10, v: 1 }]) { let threw = false; try { townPump(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
