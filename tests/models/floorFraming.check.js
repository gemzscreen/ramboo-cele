// Stage 3 checks for js/models/floorFraming.js.
import { floorFraming } from '../../js/models/floorFraming.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2.5 m, 7 m, 4.5 and 3.6 kPa: 11.16 kPa; 27.9; 195.3; 488.25
  const h = floorFraming({ s: 2.5, B: 7, D: 4.5, L: 3.6 });
  near(h.w, 27.9, 'w', 1e-05); near(h.P, 195.3, 'P', 1e-05); near(h.M, 488.25, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(2, 4), B: u(5, 9), D: u(3, 7), L: u(2, 5) }; let r; try { r = floorFraming(v); } catch { continue; }
    near(2 * r.P + (r.qu * v.s * v.B) - 3 * v.s * v.B * r.qu, 0, 'the rest goes to the columns', 1e-9); near(r.P * 1.5 * v.s - r.P * v.s / 2, r.M, 'moment at midspan by statics');
  }
  for (const bad of [{ s: 0, B: 7, D: 4.5, L: 3.6 }]) { let threw = false; try { floorFraming(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
