// Stage 3 checks for js/models/twoPipeGauge.js.
import { twoPipeGauge } from '../../js/models/twoPipeGauge.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.6, 0.5, 0.25 m, 0.85, 100 and 20 kPa: 9.81(3.4 + 0.7225 - 0.6) = 34.55573; x = 20/248.6835 = 0.0804235; 0.410847 m
  const h = twoPipeGauge({ a: 0.6, z: 0.5, h: 0.25, s: 0.85, pB: 100, dp: 20 });
  near(h.d, 34.555725, 'd', 1e-05); near(h.h2, 0.4108470204094763, 'h2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(0.4, 1), z: u(0.3, 1.2), h: u(0.1, 0.5), s: u(0.75, 0.92), pB: u(50, 300), dp: u(5, 40) }; let r; try { r = twoPipeGauge(v); } catch { continue; }
    const n = twoPipeGauge({ ...v, a: v.a + r.x, h: r.h2 }); near(n.pA, r.pA + v.dp, 'gauge read again after the rise');
  }
  for (const bad of [{ a: 0.6, z: 0.5, h: 1.25, s: 0.85, pB: 100, dp: 20 }]) { let threw = false; try { twoPipeGauge(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
