// Stage 3 checks for js/models/overtimeCost.js.
import { overtimeCost } from '../../js/models/overtimeCost.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 h, 25%, 80%: pay 11.75, output 10.4: 12.98077%
  const h = overtimeCost({ x: 3, p: 25, e: 80 });
  near(h.pay, 11.75, 'pay', 1e-05); near(h.out, 10.4, 'out', 1e-05); near(h.rise, 12.980769230769226, 'rise', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { x: u(1, 4), p: u(20, 40), e: u(50, 100) }; let r; try { r = overtimeCost(v); } catch { continue; }
    near(r.out * (100 + r.rise), 100 * r.pay, 'cost balance'); const s = overtimeCost({ x: v.x, p: v.p, e: 100 }); if (r.rise < s.rise - 1e-9) failures.push('lost output must cost more');
  }
  for (const bad of [{ x: 0, p: 25, e: 80 }]) { let threw = false; try { overtimeCost(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
