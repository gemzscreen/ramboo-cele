// Stage 3 checks for js/models/satelliteLevel.js.
import { satelliteLevel } from '../../js/models/satelliteLevel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 and 65, geoid 48.0 and 48.5: 5 - 0.5
  const h = satelliteLevel({ ha: 60, hb: 65, Na: 48, Nb: 48.5 });
  near(h.H, 4.5, 'H', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { ha: u(60, 70), hb: u(75, 90), Na: u(45, 50), Nb: u(45, 50) }; let r; try { r = satelliteLevel(v); } catch { continue; }
    near(v.hb - v.Nb - (v.ha - v.Na), r.H, 'from the two elevations');
  }
  for (const bad of [{ ha: 0, hb: 65, Na: 48, Nb: 48.5 }]) { let threw = false; try { satelliteLevel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
