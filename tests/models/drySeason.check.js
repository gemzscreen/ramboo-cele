// Stage 3 checks for js/models/drySeason.js.
import { drySeason } from '../../js/models/drySeason.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.5 + 0.1 against 0.4, 0.2, 0.3: worst 0.4 x 2.592 = 1.0368; 0.9 x 2.592 = 2.3328; river 1.35: 0.75 spare, 27/0.75 = 36 days
  const h = drySeason({ D: 0.5, e: 0.1, q1: 0.4, q2: 0.2, q3: 0.3, q4: 1.35 });
  near(h.a, 1.0368, 'a', 1e-05); near(h.S, 2.3328, 'S', 1e-05); near(h.d, 36, 'd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.4, 1.5), e: u(0.05, 0.3), q1: u(0.1, 0.5), q2: u(0.1, 0.5), q3: u(0.1, 0.5), q4: u(2, 5) }; let r; try { r = drySeason(v); } catch { continue; }
    let s = 0; for (const q of [v.q1, v.q2, v.q3]) for (let i = 0; i < 30; i++) s += (r.N - q) * 0.0864; near(s, r.S, 'day by day'); near(r.d * 0.0864 * (v.q4 - r.N), r.S, 'filled again');
  }
  for (const bad of [{ D: 0.5, e: 0.1, q1: 0.7, q2: 0.2, q3: 0.3, q4: 1.35 }]) { let threw = false; try { drySeason(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
