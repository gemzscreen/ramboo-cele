// Stage 3 checks for js/models/steamHeat.js.
import { steamHeat } from '../../js/models/steamHeat.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 t, 0.9, 28 to 60 degrees, 50%: 144 MJ; 2257 + 167.6 = 2424.6; 118.783
  const h = steamHeat({ M: 5, c: 0.9, a: 28, b: 60, e: 50 });
  near(h.Q, 144, 'Q', 1e-05); near(h.S, 118.78247958426132, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(1, 12), c: u(0.8, 1.1), a: u(20, 35), b: u(45, 80), e: u(30, 90) }; let r; try { r = steamHeat(v); } catch { continue; }
    near((r.S * v.e * (2257 + 419 - 4.19 * v.b)) / 1e5, r.Q, 'heat balance');
  }
  for (const bad of [{ M: 5, c: 0.9, a: 60, b: 28, e: 50 }]) { let threw = false; try { steamHeat(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
