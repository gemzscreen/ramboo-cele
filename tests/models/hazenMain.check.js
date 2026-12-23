// Stage 3 checks for js/models/hazenMain.js.
import { hazenMain } from '../../js/models/hazenMain.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 mm, 80 L/s, 1500 m, 130 and 100: see the logarithms ln hf = ln 16005 - 1.852(2.5257286 + 4.8675345) + 4.87(1.2039728)
  const h = hazenMain({ D: 300, Q: 80, L: 1500, C: 130, Co: 100 });
  near(h.hf, 6.37052, 'hf', 0.002); near(h.Qo, 61.5384615, 'Qo', 0.002);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(100, 600), Q: u(10, 300), L: u(200, 4000), C: u(110, 145), Co: u(70, 105) }; let r; try { r = hazenMain(v); } catch { continue; }
    // The velocity form V = 0.8492 C R^0.63 S^0.54 gives the same flow.
    const V = 0.8492 * v.C * (v.D / 4000) ** 0.63 * (r.hf / v.L) ** 0.54; near((V * Math.PI * (v.D / 1000) ** 2) / 4, v.Q / 1000, 'velocity form', 4e-3); const again = hazenMain({ ...v, Q: r.Qo }); near(again.ho, r.hf, 'old pipe at the lower flow');
  }
  for (const bad of [{ D: 300, Q: 80, L: 1500, C: 100, Co: 130 }]) { let threw = false; try { hazenMain(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
