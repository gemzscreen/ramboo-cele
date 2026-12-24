// Stage 3 checks for js/models/overloadLife.js.
import { overloadLife } from '../../js/models/overloadLife.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 17 years, 10 and 20 t, half: 16; 8.5; 2 years
  const h = overloadLife({ n: 17, w: 10, W: 20, p: 50 });
  near(h.k, 16, 'k', 1e-05); near(h.m, 8.5, 'm', 1e-05); near(h.Y, 2, 'Y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: u(10, 30), w: u(8, 13), W: u(13.5, 20), p: u(5, 60) }; let r; try { r = overloadLife(v); } catch { continue; }
    let sum = 0; for (let i = 0; i < 1000; i++) sum += (i + 0.5) / 10 < v.p ? (v.W ** 4) / (v.w ** 4) : 1; near(v.n / (sum / 1000), r.Y, 'a thousand trucks one by one', 0.02);
  }
  for (const bad of [{ n: 17, w: 10, W: 9, p: 50 }]) { let threw = false; try { overloadLife(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
