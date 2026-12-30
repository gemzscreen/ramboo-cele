// Stage 3 checks for js/models/twoSpanLine.js.
import { twoSpanLine } from '../../js/models/twoSpanLine.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, 64 kN at 4 m: 64(4)(48)/256 = 48; 512/10.3923 = 49.2673; 32 + 12 = 44
  const h = twoSpanLine({ L: 8, P: 64, x: 4 });
  near(h.M, 48, 'M', 1e-05); near(h.Mm, 49.26722297084807, 'Mm', 1e-05); near(h.B, 44, 'B', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(4, 15), P: u(10, 200), x: u(0.5, 4) }; let r; try { r = twoSpanLine(v); } catch { continue; }
    const f = (z) => twoSpanLine({ ...v, x: z }).M; near(f(r.xm), r.Mm, 'moment at the worst position'); if (f(r.xm * 1.02) > r.Mm || f(r.xm * 0.98) > r.Mm) failures.push('not the largest'); const RA = v.P - r.B + r.U; near(RA * v.L - v.P * (v.L - v.x), -r.M, 'moment from the left');
    const k = (z) => (z <= v.x ? (z * (v.L - v.x)) / v.L : (v.x * (v.L - z)) / v.L); let a = 0; for (let i = 0; i < 2000; i++) { const z = ((i + 0.5) * v.L) / 2000; a += (k(z) * z) / v.L * (v.L / 2000); } near((v.P * a) / ((2 * v.L) / 3), r.M, 'unit load method', 1e-5);
  }
  for (const bad of [{ L: 8, P: 64, x: 9 }]) { let threw = false; try { twoSpanLine(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
