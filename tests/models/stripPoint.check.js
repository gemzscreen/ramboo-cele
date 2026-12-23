// Stage 3 checks for js/models/stripPoint.js.
import { stripPoint } from '../../js/models/stripPoint.js';
import { longLoad } from '../../js/models/longLoad.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 kPa, 4 m, 2 m below the center: 100(1.570796 + 1)/pi = 81.831
  near(stripPoint({ q: 100, B: 4, x: 0, z: 2 }).s, 81.83098861837907, 'hand', 1e-9);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(50, 300), B: u(1, 6), x: u(-10, 10), z: u(0.5, 12) }; const r = stripPoint(v); const c = longLoad(v);
    near(stripPoint({ ...v, x: 0 }).s, c.mid, 'center'); near(stripPoint({ ...v, x: v.B / 2 }).s, c.edge, 'edge'); near(stripPoint({ ...v, x: -v.x }).s, r.s, 'mirror');
    let t = 0; const N = 3000; for (let k = 0; k < N; k++) { const e = v.x - v.B * ((k + 0.5) / N - 0.5); t += (2 * v.q * v.B * v.z ** 3) / (N * Math.PI * (e * e + v.z * v.z) ** 2); } near(t, r.s, 'line loads', 1e-4);
  }
  for (const bad of [{ q: 100, B: 4, x: 0, z: 0 }, { q: 100, B: 0, x: 0, z: 1 }]) { let threw = false; try { stripPoint(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
