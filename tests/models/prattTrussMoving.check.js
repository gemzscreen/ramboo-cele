// Equilibrium of every joint for a load anywhere on the deck.
import { prattTrussMoving } from '../../js/models/prattTrussMoving.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what) => { if (Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(b)) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: s = 4, h = 3, P = 60 at midspan: R = 30, L0L1 = 40, U1U2 = -80, U1L2 = +50, L0U1 = -50.
  const h = prattTrussMoving({ s: 4, h: 3, P: 60, x: 8 });
  near(h.RA, 30, 'RA'); near(h.members.L0L1, 40, 'L0L1'); near(h.members.U1U2, -80, 'U1U2'); near(h.members.U1L2, 50, 'U1L2'); near(h.members.L0U1, -50, 'L0U1');
  for (let i = 0; i < runs; i++) {
    const v = { s: u(2, 7), h: u(2, 7), P: u(1, 200) }; v.x = u(0, 4 * v.s);
    const r = prattTrussMoving(v);
    near(r.RB, (v.P * v.x) / (4 * v.s), 'RB'); near(r.RA + r.RB, v.P, 'sum of reactions');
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
