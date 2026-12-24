// Stage 3 checks for js/models/gateHinges.js.
import { gateHinges } from '../../js/models/gateHinges.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 N, 300 N, 3 m, 1.8 m: M = 900 + 900 = 1800; H = 1000; B = sqrt(1000^2 + 900^2) = 1345.362; F = 300
  const h = gateHinges({ W: 600, w: 300, b: 3, h: 1.8 });
  near(h.H, 1000, 'H', 1e-05); near(h.B, 1345.362404707371, 'B', 1e-05); near(h.F, 300, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(300, 1500), w: u(200, 900), b: u(1.5, 4), h: u(0.8, 2) }; let r; try { r = gateHinges(v); } catch { continue; }
    near((v.W * v.b) / 2 + v.w * v.b - r.F * v.b, (r.H / 2) * v.h, 'with the wheel');
  }
  for (const bad of [{ W: 600, w: 300, b: 3, h: 0 }]) { let threw = false; try { gateHinges(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
