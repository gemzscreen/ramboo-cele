// Stage 3 checks for js/models/ramPump.js.
import { ramPump } from '../../js/models/ramPump.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120 L/min, 3 m, 30 m, 60%: 7.2; 112.8; 9.81(0.12)(30)/0.5 = 70.632 W; 720 h: 50.855 kWh
  const h = ramPump({ Q: 120, h: 3, H: 30, e: 60, ep: 50 });
  near(h.q, 7.2, 'q', 1e-05); near(h.w, 112.8, 'w', 1e-05); near(h.E, 50.85504, 'E', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(50, 300), h: u(1.5, 6), H: u(12, 50), e: u(45, 75), ep: u(45, 70) }; let r; try { r = ramPump(v); } catch { continue; }
    near(r.q + r.w, v.Q, 'balance'); near((r.E * 3.6e6 * v.ep) / 100, 9.81 * r.q * 43200 * v.H, 'work in 30 days');
  }
  for (const bad of [{ Q: 120, h: 30, H: 3, e: 60, ep: 50 }]) { let threw = false; try { ramPump(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
