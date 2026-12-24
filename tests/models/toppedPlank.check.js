// Stage 3 checks for js/models/toppedPlank.js.
import { toppedPlank } from '../../js/models/toppedPlank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 900 kN, 40, 1200 x 150 + 75, 7 m: 26.46 and 13.23 kN m; 5 + 8 = 13; 13 - 5.88 = 7.12; 4.18; S 10.125e6: 42.3225; 5.758163 kPa
  const h = toppedPlank({ P: 900, e: 40, b: 1200, h: 150, t: 75, L: 7 });
  near(h.s1, 7.12, 's1', 1e-05); near(h.s2, 4.18, 's2', 1e-05); near(h.q, 5.7581632653061225, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(500, 1500), e: u(20, 50), b: 1200, h: u(120, 220), t: u(50, 90), L: u(5, 10) }; let r; try { r = toppedPlank(v); } catch { continue; }
    near(r.p - ((r.M1 + r.M2) * 1e6) / r.Z - (((r.q * v.b * v.L * v.L) / 8000) * 1e6) / r.S, 0, 'no stress at the bottom', 1e-6);
  }
  for (const bad of [{ P: 900, e: 40, b: 1200, h: 0, t: 75, L: 7 }]) { let threw = false; try { toppedPlank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
