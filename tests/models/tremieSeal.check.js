// Stage 3 checks for js/models/tremieSeal.js.
import { tremieSeal } from '../../js/models/tremieSeal.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 x 8, t 2, h 5, 30 kPa: 2354.4; 2256; 1680; 3936/2354.4 = 1.671764; 49.05/23.5 = 2.087234
  const h = tremieSeal({ B: 6, L: 8, t: 2, h: 5, f: 30 });
  near(h.U, 2354.4, 'U', 1e-05); near(h.n, 1.6717635066258918, 'n', 1e-05); near(h.t1, 2.0872340425531912, 't1', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(3, 12), L: u(3, 15), t: u(0.5, 4), h: u(2, 9), f: u(10, 80) }; let r; try { r = tremieSeal(v); } catch { continue; }
    const s = tremieSeal({ ...v, t: r.t1 }); near(s.W, r.U, 'weight equals uplift');
  }
  for (const bad of [{ B: 6, L: 8, t: 0, h: 5, f: 30 }]) { let threw = false; try { tremieSeal(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
