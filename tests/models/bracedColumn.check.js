// Stage 3 checks for js/models/bracedColumn.js.
import { bracedColumn } from '../../js/models/bracedColumn.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, 45 and 15 x 10^6 mm⁴, FS 2.5: strong π²(200)(45)/64 = 1387.913119; weak π²(200)(15)/16 = 1850.550825; safe 555.165248.
  const h = bracedColumn({ L: 8, Ix: 45, Iy: 15, FS: 2.5 });
  near(h.strong, 1387.913119, 'strong'); near(h.weak, 1850.550825, 'weak'); near(h.safe, 555.165248, 'safe');
  for (let i = 0; i < runs; i++) {
    const v = { L: u(3, 12), Ix: u(20, 200), Iy: u(5, 60), FS: u(1.5, 3) }; const r = bracedColumn(v);
    // In N and mm: at the critical load the half-wave y = sin(πz/Le) satisfies EI y'' + P y = 0.
    for (const [P, I, Le] of [[r.strong, v.Ix, v.L * 1000], [r.weak, v.Iy, v.L * 500]]) near((200000 * I * 1e6 * (Math.PI / Le) ** 2) / 1000, P, 'half-wave');
    near(r.weak / r.strong, (4 * v.Iy) / v.Ix, 'ratio'); if (r.safe * v.FS > Math.min(r.strong, r.weak) + 1e-6) failures.push('safe load too high');
  }
  for (const bad of [{ L: 0, Ix: 45, Iy: 15, FS: 2.5 }]) { let threw = false; try { bracedColumn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
