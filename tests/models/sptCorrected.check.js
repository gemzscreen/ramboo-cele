// Stage 3 checks for js/models/sptCorrected.js.
import { sptCorrected } from '../../js/models/sptCorrected.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 18, 72, 0.95, 8 m, 3 m, 17, 19.81: 101; 20.52; 0.99503719; 20.418163; 20 + 17.732435 = 37.732435
  const h = sptCorrected({ N: 18, ER: 72, Cr: 0.95, z: 8, zw: 3, yt: 17, ys: 19.81 });
  near(h.s, 101, 's', 1e-6); near(h.N60, 20.52, 'N60', 1e-6); near(h.N1, 20.418163, 'N1', 1e-6); near(h.phi, 37.732435, 'phi', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { N: u(5, 35), ER: u(45, 85), Cr: u(0.75, 1), z: u(4, 14), zw: u(1, 4), yt: u(15, 18), ys: u(18, 21) }; let r; try { r = sptCorrected(v); } catch { continue; }
    near(r.N1 * r.N1 * r.s, 100 * r.N60 ** 2, 'overburden rule'); near(r.s, v.yt * v.zw + v.ys * (v.z - v.zw) - 9.81 * (v.z - v.zw), 'total less water');
  }
  for (const bad of [{ N: 18, ER: 72, Cr: 0.95, z: 2, zw: 3, yt: 17, ys: 19.81 }]) { let threw = false; try { sptCorrected(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
