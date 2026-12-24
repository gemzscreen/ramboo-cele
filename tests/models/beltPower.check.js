// Stage 3 checks for js/models/beltPower.js.
import { beltPower } from '../../js/models/beltPower.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 360 t/h, 2 m/s, 10 m, 80%: 100(98.1 + 4) = 10.21 kW; 12.7625
  const h = beltPower({ q: 360, v: 2, h: 10, e: 80 });
  near(h.F, 200, 'F', 1e-05); near(h.P, 12.7625, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(50, 900), v: u(1, 5), h: u(1, 20), e: u(60, 95) }; let r; try { r = beltPower(v); } catch { continue; }
    near((r.P * v.e * 10) / r.m - 9.81 * v.h - (v.v * v.v) / 2, (v.v * v.v) / 2, 'half of the speed work is lost in slipping');
  }
  for (const bad of [{ q: 360, v: 2, h: 10, e: 120 }]) { let threw = false; try { beltPower(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
