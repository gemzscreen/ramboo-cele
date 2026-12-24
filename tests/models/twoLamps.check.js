// Stage 3 checks for js/models/twoLamps.js.
import { twoLamps } from '../../js/models/twoLamps.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 800 and 100 cd, 30 m: cube roots 2 to 1: x = 20; 800/400 + 100/100 = 3
  const h = twoLamps({ I1: 800, I2: 100, d: 30 });
  near(h.x, 20, 'x', 1e-05); near(h.E, 3, 'E', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { I1: u(200, 2000), I2: u(100, 1000), d: u(10, 60) }; let r; try { r = twoLamps(v); } catch { continue; }
    const f = (x) => v.I1 / x ** 2 + v.I2 / (v.d - x) ** 2; if (f(r.x * 0.99) <= r.E || f(r.x * 1.01) <= r.E) failures.push('not the darkest point');
  }
  for (const bad of [{ I1: 800, I2: 0, d: 30 }]) { let threw = false; try { twoLamps(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
