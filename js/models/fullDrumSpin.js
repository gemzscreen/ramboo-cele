// Closed round tank full of water, turned about its upright axis. No pressure at the center of the lid.
//   D  diameter, H  height, m;  N  speed, rpm
// Pure function. w, rad/s;  top, pressure at the rim of the lid, low, at the wall on the bottom, kPa;  F, upward force of the water on the lid, kN.
export function fullDrumSpin({ D, H, N }) {
  if (!([D, H, N].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const w = (2 * Math.PI * N) / 60; const R = D / 2; const top = (w * w * R * R) / 2; return { w, R, top, low: top + 9.81 * H, F: (Math.PI * R * R * top) / 2 };
}
