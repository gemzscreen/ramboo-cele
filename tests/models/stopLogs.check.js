// Stage 3 checks for js/models/stopLogs.js.
import { stopLogs } from '../../js/models/stopLogs.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 9.81(1.9)(0.4) = 7.4556; /4; 0.5(39.24) + 10
  const h = stopLogs({ b: 2, H: 2, c: 200, f: 0.5, G: 10 });
  near(h.F, 7.4556, 'F', 1e-05); near(h.M, 1.8639, 'M', 1e-05); near(h.P, 29.62, 'P', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { b: u(1, 8), H: u(1, 6), c: u(100, 500), f: u(0.2, 0.7), G: u(1, 50) }; let r; try { r = stopLogs(v); } catch { continue; }
    used++;
    { const w = (z) => 4.905 * v.b * z * z; near(r.F, w(v.H) - w(v.H - v.c / 1000), 'difference of two triangles'); near((r.P - v.G) / v.f, w(v.H), 'all logs'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ b: 2, H: 0.1, c: 200, f: 0.5, G: 10 }]) { let threw = false; try { stopLogs(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
