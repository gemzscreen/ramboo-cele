// Closed tank full of liquid, open to the air only through a small hole at the top of its front end, speeding up on a level road.
//   L, H, b  length, height, width, m;  G  specific gravity;  a  acceleration, m/s^2
// Pure function. pt, pressure at the top rear, pb, bottom rear, kPa;  F, force on the rear wall, Ff, front wall, kN.
export function fullMovingTank({ L, H, b, G, a }) {
  if (!([L, H, b, G].every((x) => Number.isFinite(x) && x > 0) && a >= 0)) throw new RangeError('inputs out of range');
  const pt = G * a * L; const pb = pt + 9.81 * G * H; return { pt, pb, F: ((pt + pb) / 2) * H * b, Ff: (9.81 * G * H * H * b) / 2 };
}
