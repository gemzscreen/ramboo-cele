// Stage 3 checks for js/models/rainyMonths.js.
import { rainyMonths } from '../../js/models/rainyMonths.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 days, 6 a week, 25%: 80; 93.33333
  const h = rainyMonths({ W: 60, w: 6, p: 25 });
  near(h.s, 80, 's', 1e-05); near(h.D, 93.33333333333333, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(20, 150), w: 6, p: u(5, 45) }; let r; try { r = rainyMonths(v); } catch { continue; }
    near((r.D / 7) * v.w * (1 - v.p / 100), v.W, 'dry working days in that time');
  }
  for (const bad of [{ W: 60, w: 8, p: 25 }]) { let threw = false; try { rainyMonths(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
