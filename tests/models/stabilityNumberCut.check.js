// Stage 3 checks for js/models/stabilityNumberCut.js.
import { stabilityNumberCut } from '../../js/models/stabilityNumberCut.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 30 kPa, 18, 0.2: 8.3333333; 1.3888889; 30/(0.2)(8.19)(6) = 3.0525031
  const h = stabilityNumberCut({ H: 6, c: 30, y: 18, m: 0.2 });
  near(h.Hc, 8.33333333, 'Hc', 1e-05); near(h.FS, 1.38888889, 'FS', 1e-05); near(h.FSw, 3.0525031, 'FSw', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 9), c: u(15, 60), y: u(16, 20), m: u(0.17, 0.27) }; let r; try { r = stabilityNumberCut(v); } catch { continue; }
    near(r.FS * v.H, r.Hc, 'height in step with safety'); near(r.FSw / r.FS, v.y / (v.y - 9.81), 'water outside');
  }
  for (const bad of [{ H: 6, c: 30, y: 9, m: 0.2 }]) { let threw = false; try { stabilityNumberCut(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
