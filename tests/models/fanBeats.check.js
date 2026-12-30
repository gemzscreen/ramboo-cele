// Stage 3 checks for js/models/fanBeats.js.
import { fanBeats } from '../../js/models/fanBeats.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1200, 6 blades, 4 beats: 120 Hz; 1200 - 40 = 1160
  const h = fanBeats({ r: 1200, b: 6, k: 4 });
  near(h.f, 120, 'f', 1e-05); near(h.S, 1160, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { r: u(600, 3000), b: u(3, 12), k: u(1, 8) }; let r; try { r = fanBeats(v); } catch { continue; }
    near(r.f - (r.S * v.b) / 60, v.k, 'beats');
  }
  for (const bad of [{ r: 1200, b: 6, k: 400 }]) { let threw = false; try { fanBeats(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
