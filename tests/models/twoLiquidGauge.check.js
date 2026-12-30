// Stage 3 checks for js/models/twoLiquidGauge.js.
import { twoLiquidGauge } from '../../js/models/twoLiquidGauge.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120 mm, 900 and 1100, 60 and 9 mm: k = 0.0225; 2.7; 9.81(0.12)(220.25) = 259.278; 26.43
  const h = twoLiquidGauge({ h: 120, p: 900, q: 1100, D: 60, d: 9 });
  near(h.y, 2.7, 'y', 1e-05); near(h.P, 259.2783, 'P', 1e-05); near(h.H, 26.43, 'H', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(20, 300), p: u(780, 1000), q: u(1050, 1600), D: u(30, 100), d: u(4, 20) }; let r; try { r = twoLiquidGauge(v); } catch { continue; }
    const zi = 0; const up = 500; const left = up - r.y; near((9.81 / 1000) * (v.p * (up - (zi + v.h)) + v.q * v.h - v.p * (left - zi)), r.P, 'pressures along the tube');
  }
  for (const bad of [{ h: 120, p: 1100, q: 900, D: 60, d: 9 }]) { let threw = false; try { twoLiquidGauge(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
