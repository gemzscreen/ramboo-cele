// Stage 3 checks for js/models/floodedWall.js.
import { floodedWall } from '../../js/models/floodedWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 17, 20, 30 degrees, 3 m: 102; 61.14 + 176.58 = 237.72; 25.5 + 51 + 15.285 + 44.145 = 135.93
  const h = floodedWall({ H: 6, y: 17, ys: 20, q: 30, z: 3 });
  near(h.P1, 102, 'P1', 1e-05); near(h.P2, 237.72, 'P2', 1e-05); near(h.P3, 135.93, 'P3', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 9), y: u(15, 18), ys: u(19, 21), q: u(28, 40), z: u(0.5, 2.5) }; let r; try { r = floodedWall(v); } catch { continue; }
    const k = Math.sin((v.q * Math.PI) / 180); let s = 0; const N = 2000; for (let j = 0; j < N; j++) { const x = ((j + 0.5) * v.H) / N; const w = Math.max(0, x - v.z); const e = v.y * Math.min(x, v.z) + v.ys * w - 9.81 * w; s += (((e * (1 - k)) / (1 + k) + 9.81 * w) * v.H) / N; } near(s, r.P3, 'strips', 1e-3);
  }
  for (const bad of [{ H: 6, y: 17, ys: 20, q: 30, z: 7 }]) { let threw = false; try { floodedWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
