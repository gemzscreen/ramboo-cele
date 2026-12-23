// Stage 3 checks for js/models/partWetSlope.js.
import { partWetSlope } from '../../js/models/partWetSlope.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 degrees, 4 m with 2 m of water, 18 and 20, c 6, 30 degrees: S = 76; 76 sin 20 cos 20 = 24.426; 9.81(2)cos^2 20 = 17.325
  const h = partWetSlope({ b: 20, H: 4, hw: 2, g: 18, gs: 20, c: 6, f: 30 });
  near(h.t, 24.425929168088494, 't', 1e-05); near(h.u, 17.324895986997177, 'u', 1e-05); near(h.FS, 1.4223927088009336, 'FS', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(10, 35), H: u(3, 8), hw: u(0.5, 2.5), g: u(16, 19), gs: u(19, 21), c: u(0, 15), f: u(22, 38) }; let r; try { r = partWetSlope(v); } catch { continue; }
    // equilibrium of a block 1 m long along the slope
    const C = Math.cos((v.b * Math.PI) / 180); const W = r.S * C; near(W * Math.sin((v.b * Math.PI) / 180), r.t, 'weight along the slope'); near(W * C, r.s + r.u, 'weight across the slope'); near(partWetSlope({ ...v, hw: 0 }).FS, r.dry, 'no water');
  }
  for (const bad of [{ b: 20, H: 4, hw: 5, g: 18, gs: 20, c: 6, f: 30 }]) { let threw = false; try { partWetSlope(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
