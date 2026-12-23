// Four-panel Pratt truss (see prattTruss4) with one load P anywhere on the deck.
//   s  panel length (m)   h  height (m)   P  load (kN)   x  its distance from the left support (m)
// The floor system passes the load to the two nearest joints. Pure function; tension positive.
import { prattTruss4 } from './prattTruss4.js';

export function prattTrussMoving({ s, h, P, x }) {
  if (![s, h, P, x].every(Number.isFinite) || !(s > 0 && h > 0 && P >= 0) || x < 0 || x > 4 * s + 1e-9) throw new RangeError('invalid truss input');
  const joint = [0, 1, 2, 3, 4].map((i) => P * Math.max(0, 1 - Math.abs(x / s - i)));
  const [, P1, P2, P3] = joint;
  const left = prattTruss4({ s, h, P1, P2, P3 }); const right = prattTruss4({ s, h, P1: P3, P2, P3: P1 });
  const post = (t) => (-t.R0 * t.diag) / h;
  return {
    joint, RA: left.R0 + joint[0], RB: right.R0 + joint[4],
    members: { L0U1: post(left), L0L1: left.bottom, L1L2: left.bottom, U1L1: P1, U1L2: left.web, U1U2: left.top, U2L2: 0, U2U3: left.top, U3L2: right.web, U3L3: P3, L2L3: right.bottom, L3L4: right.bottom, L4U3: post(right) },
  };
}
