// Column of a frame with dead load D, floor live load L and wind W that pushes it down or pulls it up (strength design, NSCP 2015, Section 203.3).
//   D, L, W  kN;  factor on the live load beside the wind 0.5;  s  weight of 1 m^3 of concrete, kN
// Pure function. a, 1.4D, b, 1.2D + 1.6L, c, 1.2D + 1.0W + 0.5L;  Pu, largest compression, U, net uplift 1.0W - 0.9D, kN;  V, concrete that must be added, m^3.
export function windColumn({ D, L, W, s }) {
  if (!([D, L, W, s].every((x) => Number.isFinite(x) && x > 0) && W > 0.9 * D)) throw new RangeError('inputs out of range');
  const a = 1.4 * D; const b = 1.2 * D + 1.6 * L; const c = 1.2 * D + W + 0.5 * L; const U = W - 0.9 * D; return { a, b, c, Pu: Math.max(a, b, c), U, V: U / (0.9 * s) };
}
