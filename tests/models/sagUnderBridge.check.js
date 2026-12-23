// Stage 3 checks for js/models/sagUnderBridge.js.
import { sagUnderBridge } from '../../js/models/sagUnderBridge.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 and 2 percent, 20, 26.1, 4.9 m: e 1.2; 960/5 = 192
  const h = sagUnderBridge({ g1: 3, g2: 2, zi: 20, zb: 26.1, c: 4.9 });
  near(h.e, 1.2, 'e', 1e-05); near(h.L, 192, 'L', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { g1: u(1, 5), g2: u(1, 5), zi: u(10, 20), zb: u(26, 30), c: u(4.5, 5.5) }; let r; try { r = sagUnderBridge(v); } catch { continue; }
    // Elevation of the parabola half a curve after its start.
    const h = r.L / 2; const start = v.zi + (v.g1 / 100) * h; near(start - (v.g1 / 100) * h + ((r.A / 100) * h * h) / (2 * r.L), v.zb - v.c, 'curve under the bridge');
  }
  for (const bad of [{ g1: 3, g2: 2, zi: 20, zb: 24, c: 4.9 }]) { let threw = false; try { sagUnderBridge(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
