// Stage 3 checks for js/models/targetProfit.js.
import { targetProfit } from '../../js/models/targetProfit.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300, 25, 17, 90, 25%: 120; 420 000/8 = 52 500
  const h = targetProfit({ F: 300, p: 25, c: 17, G: 90, t: 25 });
  near(h.before, 120, 'before', 1e-05); near(h.n, 52500, 'n', 1e-05); near(h.n0, 37500, 'n0', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { F: u(100, 500), p: u(20, 30), c: u(10, 18), G: u(40, 200), t: u(20, 30) }; let r; try { r = targetProfit(v); } catch { continue; }
    const gross = r.n * (v.p - v.c) - 1000 * v.F; near(gross * (1 - v.t / 100), 1000 * v.G, 'profit after tax');
  }
  for (const bad of [{ F: 300, p: 15, c: 17, G: 90, t: 25 }]) { let threw = false; try { targetProfit(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
