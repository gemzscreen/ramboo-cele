// Stage 3 checks for js/models/earPlug.js.
import { earPlug } from '../../js/models/earPlug.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 105 dBA, rating 27: 95 dBA: 4 h; without: 1 h
  const h = earPlug({ LA: 105, R: 27 });
  near(h.L, 95, 'L', 1e-05); near(h.t, 4, 't', 1e-05); near(h.t0, 1, 't0', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { LA: u(95, 115), R: u(10, 33) }; let r; try { r = earPlug(v); } catch { continue; }
    near(r.t / r.t0, 2 ** ((v.R - 7) / 10), 'gain of the plugs');
  }
  for (const bad of [{ LA: 105, R: 5 }]) { let threw = false; try { earPlug(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
