// Stage 3 checks for js/models/ramStore.js.
import { ramStore } from '../../js/models/ramStore.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 mm, 314.159 kN, 5 m, 50 s, 80%: 10 000 kPa; 1019.37 m; 1570.80 kJ; 25.1327 kW
  const h = ramStore({ D: 200, W: 100 * Math.PI, s: 5, t: 50, E: 80 });
  near(h.p, 10000, 'p', 1e-05); near(h.h, 1019.367991845056, 'h', 1e-05); near(h.P, 25.132741228718345, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(100, 500), W: u(50, 1500), s: u(1, 8), t: u(10, 120), E: u(50, 95) }; let r; try { r = ramStore(v); } catch { continue; }
    const Q = ((Math.PI * (v.D / 1000) ** 2) / 4) * (v.s / v.t); near((r.p * Q * v.E) / 100, r.P, 'power as pressure times flow');
  }
  for (const bad of [{ D: 200, W: 0, s: 5, t: 50, E: 80 }]) { let threw = false; try { ramStore(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
