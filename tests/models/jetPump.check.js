// Stage 3 checks for js/models/jetPump.js.
import { jetPump } from '../../js/models/jetPump.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 and 50 mm, 20 and 4 m/s: a = 0.25: V = 5 + 3 = 8; 100 + 12 - 64 = 48 kPa; A = 0.0025 pi: (2000 + 48)/2 - 8(48 + 32) = 384: 0.96 pi kW
  const h = jetPump({ D: 100, d: 50, V1: 20, V2: 4 });
  near(h.V, 8, 'V', 1e-05); near(h.dp, 48, 'dp', 1e-05); near(h.W, 3.015928947446201, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(80, 200), d: u(25, 60), V1: u(10, 30), V2: u(1, 4) }; let r; try { r = jetPump(v); } catch { continue; }
    near(r.dp, r.a * (1 - r.a) * (v.V1 - v.V2) ** 2, 'closed form'); if (r.W < 0) failures.push('mixing never gives energy');
  }
  for (const bad of [{ D: 100, d: 100, V1: 20, V2: 4 }]) { let threw = false; try { jetPump(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
