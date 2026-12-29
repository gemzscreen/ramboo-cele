// Stage 3 checks for js/models/backSiphon.js.
import { backSiphon } from '../../js/models/backSiphon.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: main at 0 kPa, faucet 4.5 m up: hold 39.24, head -4 m; 1 + 0.03(9.5)/0.019 = 16; V = -sqrt(78.48/16) = -2.214723; area 2.835287e-4: -37.676292 L/min
  const h = backSiphon({ p: 0, h: 4.5, b: 0 }); near(h.hold, 39.24, 'hold'); near(h.V, -2.214723, 'V', 1e-5); near(h.Q, -37.676292, 'Q', 1e-5); near(backSiphon({ p: 0, h: 4.5, b: 1 }).Q, 0, 'breaker');
  for (let i = 0; i < runs; i++) { const v = { p: u(-60, 200), h: u(1, 10), b: 0 }; const r = backSiphon(v); near(r.hold + 9.81 * Math.sign(r.V) * ((r.V * r.V) / 19.62) * (1 + (0.03 * (v.h + 5)) / 0.019), v.p, 'energy'); }
  for (const bad of [{ p: 0, h: 0, b: 0 }]) { let threw = false; try { backSiphon(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
