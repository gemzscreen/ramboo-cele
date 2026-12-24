// Stage 3 checks for js/models/afterTaxWorth.js.
import { afterTaxWorth } from '../../js/models/afterTaxWorth.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2000, 900 less 400, 8 years, 25%, 10%: D 250, tax 62.5, net 437.5; 437.5(5.334926) - 2000 = 334.03
  const h = afterTaxWorth({ P: 2000, R: 900, C: 400, n: 8, t: 25, i: 10 });
  near(h.net, 437.5, 'net', 1e-05); near(h.W, 334.0302115824179, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(500, 5000), R: u(800, 2000), C: u(100, 700), n: u(4, 12), t: u(15, 35), i: u(6, 16) }; let r; try { r = afterTaxWorth(v); } catch { continue; }
    near(r.net, (v.R - v.C) * (1 - v.t / 100) + (v.t / 100) * r.D, 'tax shield');
  }
  for (const bad of [{ P: 0, R: 900, C: 400, n: 8, t: 25, i: 10 }]) { let threw = false; try { afterTaxWorth(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
