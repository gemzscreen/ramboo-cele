// Stage 3 checks for js/models/slopeStake.js.
import { slopeStake } from '../../js/models/slopeStake.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 m, 4 m, 2, 10 percent: 13/0.8 = 16.25; 5.625
  const h = slopeStake({ b: 10, h: 4, s: 2, g: 10 });
  near(h.x, 16.25, 'x', 1e-05); near(h.hs, 5.625, 'hs', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(8, 16), h: u(1, 8), s: u(1, 2.5), g: u(0, 25) }; let r; try { r = slopeStake(v); } catch { continue; }
    near(v.b / 2 + v.s * r.hs, r.x, 'side slope meets the ground');
  }
  for (const bad of [{ b: 10, h: 4, s: 2, g: 50 }]) { let threw = false; try { slopeStake(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
