// Stage 3 checks for js/models/wheelGrip.js.
import { wheelGrip } from '../../js/models/wheelGrip.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 and 20 t, 60%, 0.5, 40 N/kN: 29.43/294.3 = 10%; less 4% = 6%
  const h = wheelGrip({ m: 10, W: 20, d: 60, u: 0.5, f: 40 });
  near(h.P, 29.43, 'P', 1e-05); near(h.G, 6, 'G', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(6, 20), W: u(8, 40), d: u(50, 100), u: u(0.3, 0.6), f: u(20, 80) }; let r; try { r = wheelGrip(v); } catch { continue; }
    near(r.R + (r.w * r.G) / 100, r.P, 'pull balances the resistance');
  }
  for (const bad of [{ m: 10, W: 20, d: 120, u: 0.5, f: 40 }]) { let threw = false; try { wheelGrip(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
