// Stage 3 checks for js/models/pileInSand.js.
import { pileInSand } from '../../js/models/pileInSand.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.4, 14, 6 m, 17, 1.2, 24 deg, 50: s 102; 1.2(0.44522869)(1.6)(306 + 816) = 959.13... ; 816
  const h = pileInSand({ b: 0.4, L: 14, zc: 6, y: 17, K: 1.2, dl: 24, Nq: 50 });
  near(h.s, 102, 's', 1e-5); near(h.Qs, 959.13386, 'Qs', 1e-5); near(h.Qp, 816, 'Qp', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(0.25, 0.5), L: u(10, 20), zc: u(4, 9), y: u(15, 19), K: u(0.8, 1.6), dl: u(18, 30), Nq: u(25, 80) }; let r; try { r = pileInSand(v); } catch { continue; }
    let q = 0; const N = 8000; for (let j = 0; j < N; j++) { const z = ((j + 0.5) * v.L) / N; q += (v.K * v.y * Math.min(z, v.zc) * Math.tan((v.dl * Math.PI) / 180) * 4 * v.b * v.L) / N; } near(q, r.Qs, 'slice by slice', 1e-4);
  }
  for (const bad of [{ b: 0.4, L: 4, zc: 6, y: 17, K: 1.2, dl: 24, Nq: 50 }]) { let threw = false; try { pileInSand(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
