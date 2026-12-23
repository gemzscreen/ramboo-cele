// Stage 3 checks for js/models/stressOnPlane.js.
import { stressOnPlane } from '../../js/models/stressOnPlane.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 and 100 kPa, 50°, 10 kPa, 28°: 200 + 100 cos 100° = 182.635182; 100 sin 100° = 98.4807753; (10 + 182.635182(0.53170943))/98.4807753 = 1.08761176
  const h = stressOnPlane({ s1: 300, s3: 100, a: 50, c: 10, phi: 28 });
  near(h.sn, 182.635182, 'sn', 1e-05); near(h.t, 98.4807753, 't', 1e-05); near(h.FS, 1.08761176, 'FS', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s1: u(200, 500), s3: u(60, 180), a: u(20, 70), c: u(5, 30), phi: u(20, 35) }; let r; try { r = stressOnPlane(v); } catch { continue; }
    // Balance of a wedge with a sloping face of unit area.
    const q = (v.a * Math.PI) / 180; const V = v.s1 * Math.cos(q); const H = v.s3 * Math.sin(q); near(V * Math.cos(q) + H * Math.sin(q), r.sn, 'wedge, normal'); near(V * Math.sin(q) - H * Math.cos(q), r.t, 'wedge, shear');
  }
  for (const bad of [{ s1: 100, s3: 300, a: 50, c: 10, phi: 28 }]) { let threw = false; try { stressOnPlane(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
