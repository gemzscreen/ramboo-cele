// Stage 3 checks for js/models/jointShare.js.
import { jointShare } from '../../js/models/jointShare.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.5 + 0.5 + 2 = 3: 10, 5, 60/60
  const h = jointShare({ a: 8, c: 6, h: 4, n: 2, M: 60, E: 20 });
  near(h.C, 10, 'C', 1e-05); near(h.A, 5, 'A', 1e-05); near(h.q, 1, 'q', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { a: u(2, 10), c: u(2, 10), h: u(2, 6), n: u(0.3, 4), M: u(10, 300), E: u(10, 80) }; let r; try { r = jointShare(v); } catch { continue; }
    used++;
    near(r.C + 2 * r.A + (v.M * r.kd) / r.k, v.M, 'balance of the joint');
    near(((2 * r.A - r.A / 2) * v.a) / (3 * v.E), r.q, 'turn from beam AB');
    near((r.C * v.c) / (3 * v.E), r.q, 'turn from beam BC');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ a: 0, c: 4, h: 3, n: 1, M: 50, E: 30 }]) { let threw = false; try { jointShare(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
