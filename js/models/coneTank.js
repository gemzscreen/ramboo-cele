// Round tank with a conical bottom that narrows to an outlet, full of water.
//   D  diameter of the upright part, d  of the outlet, H  water in the upright part, h  height of the cone, m
// Pure function. p, pressure at the outlet, kPa;  U, volume of the upright part, C, of the cone, m^3;  W, weight of all water, F, downward force on the cone, kN.
export function coneTank({ D, d, H, h }) {
  if (!([D, d, H, h].every((x) => Number.isFinite(x) && x > 0) && d < D)) throw new RangeError('inputs out of range');
  const p = 9.81 * (H + h); const U = (Math.PI * D * D * H) / 4; const C = (Math.PI * h * (D * D + D * d + d * d)) / 12; const W = 9.81 * (U + C); return { p, U, C, W, F: W - (p * Math.PI * d * d) / 4 };
}
