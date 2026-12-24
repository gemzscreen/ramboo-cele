// Equilibrium of every joint for a truck of two loads anywhere on the deck or partly off it.
import { prattTrussMoving } from '../../js/models/prattTrussMoving.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what) => { if (Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(b)) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved, front load alone (the rear one not yet on the span, or zero): s = 4, h = 3, P = 60 at midspan: R = 30, L0L1 = 40, U1U2 = -80, U1L2 = +50, L0U1 = -50.
  const h = prattTrussMoving({ s: 4, h: 3, P1: 60, P2: 0, x: 8 });
  near(h.RA, 30, 'RA'); near(h.members.L0L1, 40, 'L0L1'); near(h.members.U1U2, -80, 'U1U2'); near(h.members.U1L2, 50, 'U1L2'); near(h.members.L0U1, -50, 'L0U1');
  // Hand-solved: front 40 at 12.3 m, rear 100 at 8 m of a 16 m span, h = 4: RB = (40 x 12.3 + 100 x 8)/16 = 80.75, RA = 59.25, moment at L2 = 59.25 x 8 = 474, U1U2 = -118.5.
  const t = prattTrussMoving({ s: 4, h: 4, P1: 40, P2: 100, x: 12.3 });
  near(t.RB, 80.75, 'RB, truck'); near(t.RA, 59.25, 'RA, truck'); near(t.members.U1U2, -118.5, 'U1U2, truck');
  // A wheel that has not come on, or has left, adds nothing.
  near(prattTrussMoving({ s: 4, h: 4, P1: 40, P2: 100, x: 4 }).RA, 30, 'rear wheel before the span'); near(prattTrussMoving({ s: 4, h: 4, P1: 40, P2: 100, x: 18.3 }).RA, 12.5, 'front wheel past the span');
  for (let i = 0; i < runs; i++) {
    const v = { s: u(2, 7), h: u(2, 7), P1: u(0, 200), P2: u(1, 200), d: u(1, 6) }; v.x = u(0, 4 * v.s + v.d);
    const r = prattTrussMoving(v); const on = [[v.P1, v.x], [v.P2, v.x - v.d]].filter(([, at]) => at >= 0 && at <= 4 * v.s);
    near(r.RB, on.reduce((sum, [P, at]) => sum + (P * at) / (4 * v.s), 0), 'RB'); near(r.RA + r.RB, on.reduce((sum, [P]) => sum + P, 0), 'sum of reactions');
    const at = { L0: [0, 0], L1: [1, 0], L2: [2, 0], L3: [3, 0], L4: [4, 0], U1: [1, 1], U2: [2, 1], U3: [3, 1] };
    const sum = Object.fromEntries(Object.keys(at).map((j) => [j, [0, 0]]));
    for (const [name, F] of Object.entries(r.members)) {
      const [p, q] = [name.slice(0, 2), name.slice(2)]; const dx = (at[q][0] - at[p][0]) * v.s; const dy = (at[q][1] - at[p][1]) * v.h; const L = Math.hypot(dx, dy);
      sum[p][0] += (F * dx) / L; sum[p][1] += (F * dy) / L; sum[q][0] -= (F * dx) / L; sum[q][1] -= (F * dy) / L;
    }
    r.joint.forEach((load, k) => { sum[`L${k}`][1] -= load; });
    sum.L0[1] += r.RA; sum.L4[1] += r.RB;
    for (const [j, [x, y]] of Object.entries(sum)) { near(x, 0, `${j} horizontal`); near(y, 0, `${j} vertical`); }
  }
  return failures;
}
