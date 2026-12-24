// Stage 3 checks for js/models/lateSettlement.js.
import { lateSettlement } from '../../js/models/lateSettlement.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 1.0, 200 mm, 0.02, 2 to 20 years: ep = 0.9; 0.02(3.8)/1.9 = 40 mm
  const h = lateSettlement({ H: 4, e: 1, S: 200, C: 0.02, t: 2, T: 20 });
  near(h.ep, 0.9, 'ep', 1e-05); near(h.s, 40, 's', 1e-05); near(h.all, 240, 'all', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(2, 10), e: u(0.7, 2), S: u(50, 400), C: u(0.005, 0.05), t: u(1, 5), T: u(10, 50) }; let r; try { r = lateSettlement(v); } catch { continue; }
    near(v.H / (1 + v.e), r.Hp / (1 + r.ep), 'solids stay'); let sum = 0; const N = 4000; for (let i = 0; i < N; i++) { const a = Math.log10(v.t) + ((i + 0.5) / N) * Math.log10(v.T / v.t); sum += ((r.ten * Math.LOG10E) / 10 ** a) * (10 ** a * Math.LN10 * Math.log10(v.T / v.t)) / N; } near(sum, r.s, 'small steps', 1e-4);
  }
  for (const bad of [{ H: 4, e: 1, S: 200, C: 0.02, t: 2, T: 1 }]) { let threw = false; try { lateSettlement(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
