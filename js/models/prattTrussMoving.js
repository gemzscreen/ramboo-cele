// Four-panel Pratt truss (see prattTruss4) under a truck: two loads a fixed distance apart that move together.
//   s  panel length (m)   h  height (m)   P1  front load, P2  rear load (kN)
//   x  distance of the front load from the left support (m)   d  distance of the rear load behind it (m)
// A load off the span is not counted. The floor system passes each load to the two nearest joints.
// Pure function; tension positive.
import { prattTruss4 } from './prattTruss4.js';

export function prattTrussMoving({ s, h, P1, P2, x, d = 4.3 }) {
  if (![s, h, P1, P2, x, d].every(Number.isFinite) || !(s > 0 && h > 0 && P1 >= 0 && P2 >= 0 && d > 0) || x < 0 || x > 4 * s + d + 1e-9) throw new RangeError('invalid truss input');
  const span = 4 * s; const joint = [0, 0, 0, 0, 0];
  for (const [P, at] of [[P1, x], [P2, x - d]]) {
    if (at < -1e-9 || at > span + 1e-9) continue;
    joint.forEach((_, i) => { joint[i] += P * Math.max(0, 1 - Math.abs(at / s - i)); });
  }
  const [, J1, J2, J3] = joint;
  const left = prattTruss4({ s, h, P1: J1, P2: J2, P3: J3 }); const right = prattTruss4({ s, h, P1: J3, P2: J2, P3: J1 });
  const post = (t) => (-t.R0 * t.diag) / h;
  return {
    d, joint, RA: left.R0 + joint[0], RB: right.R0 + joint[4],
    members: { L0U1: post(left), L0L1: left.bottom, L1L2: left.bottom, U1L1: J1, U1L2: left.web, U1U2: left.top, U2L2: 0, U2U3: left.top, U3L2: right.web, U3L3: J3, L2L3: right.bottom, L3L4: right.bottom, L4U3: post(right) },
  };
}
