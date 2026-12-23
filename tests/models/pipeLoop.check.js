// Stage 3 checks for js/models/pipeLoop.js.
import { pipeLoop } from '../../js/models/pipeLoop.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 L/s, 60 assumed, K 500 and 800: 1.8 - 1.28 = 0.52; slope 2(30 + 32) = 124; correction 4.19354839; 55.8064516
  const h = pipeLoop({ Qin: 100, Qa: 60, K1: 500, K2: 800 });
  near(h.net, 0.52, 'net', 1e-05); near(h.dQ, 4.19354839, 'dQ', 1e-05); near(h.Qb, 55.8064516, 'Qb', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Qin: u(60, 220), Qa: u(20, 55), K1: u(100, 1500), K2: u(100, 1500) }; let r; try { r = pipeLoop(v); } catch { continue; }
    // One Newton step on the same loop equation, with the slope found numerically.
    const f = (q) => v.K1 * (q / 1000) ** 2 - v.K2 * ((v.Qin - q) / 1000) ** 2; const s = (f(v.Qa + 0.01) - f(v.Qa - 0.01)) / 0.02; near(v.Qa - f(v.Qa) / s, r.Qb, 'Newton step');
    near(f(r.exact), 0, 'exact split'); if (Math.abs(r.Qb - r.exact) > Math.abs(v.Qa - r.exact) + 1e-9 && r.dQ < 0.2 * v.Qa) failures.push('the correction made it worse');
  }
  for (const bad of [{ Qin: 100, Qa: 160, K1: 500, K2: 800 }]) { let threw = false; try { pipeLoop(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
