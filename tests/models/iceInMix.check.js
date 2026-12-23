// Stage 3 checks for js/models/iceInMix.js.
import { iceInMix } from '../../js/models/iceInMix.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 180 kg, 30 to 10: 180(83.8)/(334 + 125.7) = 32.812704; 18.229280
  const h = iceInMix({ W: 180, T1: 30, T2: 10 });
  near(h.x, 32.812704, 'x', 1e-6); near(h.share, 18.22928, 'share', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(100, 250), T1: u(20, 38), T2: u(2, 15) }; let r; try { r = iceInMix(v); } catch { continue; }
    near((v.W - r.x) * 4.19 * (v.T1 - v.T2), r.x * (334 + 4.19 * v.T2), 'heat given and taken');
  }
  for (const bad of [{ W: 180, T1: 10, T2: 10 }]) { let threw = false; try { iceInMix(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
