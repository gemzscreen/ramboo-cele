// Flight of a stair in a building, a sloping slab that rests on a beam at each end, for 1 m of width.
//   n  treads;  R  riser, T  tread, t  slab, mm.  Finish 1.0 kPa, live load 4.8 kPa, 21 MPa concrete, 12 mm bars of 420 MPa, cover 20 mm, not over 300 mm apart (NSCP 2015, Section 424.3.2).
// Pure function. L, level span, climb, with n + 1 risers, m;  slope, degrees;  comfort, 2R + T, mm;  D, wu, kPa on the level;  Mu, kN.m;  gap, main bars apart, mm (null when the slab is too thin);  least, thickness L/20 (NSCP 2015, Section 407.3.1), mm.
import { stripSteel } from './stripSteel.js';

export function stairFlight({ n, R, T, t }) {
  if (!([n, R, T, t].every((x) => Number.isFinite(x) && x > 0) && t > 40)) throw new RangeError('inputs out of range');
  const L = (n * T) / 1000; const D = 0.024 * t * (Math.hypot(R, T) / T) + 0.012 * R + 1; const wu = 1.2 * D + 7.68; const Mu = (wu * L * L) / 8; const { need } = stripSteel({ Mu, b: 1000, d: t - 26, fc: 21 });
  const As = need === null ? null : Math.max(need, 1.8 * t); return { L, climb: ((n + 1) * R) / 1000, slope: (Math.atan2(R, T) * 180) / Math.PI, comfort: 2 * R + T, D, wu, Mu, As, gap: As === null ? null : Math.min(3 * t, 300, (36000 * Math.PI) / As), least: 50 * L };
}
