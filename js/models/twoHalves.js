// Round tank of two half-spheres bolted together at mid-height, full of water, with an open pipe on top.
//   D  diameter, h  water level above the top of the tank, m;  G  weight of the upper half, kN;  N  bolts
// Pure function. p, pressure at the joint, kPa;  F, upward force of the water on the upper half, T, pull in one bolt, kN.
export function twoHalves({ D, h, G, N }) {
  if (!(Number.isInteger(N) && N > 0 && [D, h, G].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const R = D / 2; const p = 9.81 * (R + h); const W = (9.81 * 2 * Math.PI * R ** 3) / 3; const F = p * Math.PI * R * R - W; if (F <= G) throw new RangeError('no pull'); return { p, W, F, T: (F - G) / N };
}
