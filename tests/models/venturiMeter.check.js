// Stage 3 checks for js/models/venturiMeter.js.
import { venturiMeter } from '../../js/models/venturiMeter.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 and 100 mm, 30 kPa, C 0.98: h = 3.05810398; V2 = sqrt(60/0.9375) = 8; Q = 0.98(0.00785398163)(8)(1000) = 61.575216
  const h = venturiMeter({ D1: 200, D2: 100, dp: 30, C: 0.98 });
  near(h.h, 3.05810398, 'h', 1e-05); near(h.V2, 8, 'V2', 1e-05); near(h.Q, 61.575216, 'Q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D1: u(150, 400), D2: u(60, 145), dp: u(5, 80), C: u(0.9, 1) }; let r; try { r = venturiMeter(v); } catch { continue; }
    const V1 = r.V2 * (v.D2 / v.D1) ** 2; near((r.V2 ** 2 - V1 ** 2) / 2, v.dp, 'energy'); near((v.C * V1 * Math.PI * v.D1 ** 2) / 4000, r.Q, 'continuity');
  }
  for (const bad of [{ D1: 100, D2: 200, dp: 30, C: 0.98 }]) { let threw = false; try { venturiMeter(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
