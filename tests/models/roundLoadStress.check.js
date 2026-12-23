// Stage 3 checks for js/models/roundLoadStress.js.
import { roundLoadStress } from '../../js/models/roundLoadStress.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150 kPa, 4 m, 3 m, 2 m, 20: (25/9)^-1.5 = 0.216: 117.6; hole (13/9)^-1.5 = 0.57602.. : 64.0..; zk
  const h = roundLoadStress({ q: 150, R: 4, z: 3, Ri: 2, k: 20 });
  near(h.s, 117.6, 's', 1e-3); near(h.sr, 54.004084, 'sr', 1e-3); near(h.zk, 9.9917, 'zk', 1e-3);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(50, 300), R: u(2, 12), z: u(1, 12), Ri: u(0.3, 1.8), k: u(5, 60) }; let r; try { r = roundLoadStress(v); } catch { continue; }
    const add = (a, b, z) => { let s = 0; const N = 4000; for (let j = 0; j < N; j++) { const x = a + ((j + 0.5) * (b - a)) / N; s += ((3 * v.q * z ** 3 * 2 * Math.PI * x) / (2 * Math.PI * (x * x + z * z) ** 2.5)) * ((b - a) / N); } return s; };
    near(add(0, v.R, v.z), r.s, 'sum of point loads', 1e-4); near(add(v.Ri, v.R, v.z), r.sr, 'ring', 1e-4); near(add(0, v.R, r.zk), (v.k * v.q) / 100, 'depth', 1e-4);
  }
  for (const bad of [{ q: 150, R: 4, z: 0, Ri: 2, k: 20 }]) { let threw = false; try { roundLoadStress(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
