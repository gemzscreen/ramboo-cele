// Pipe of wooden boards held by round steel hoops.
//   D  inside diameter, d  diameter of a hoop, mm;  h  head of water, m;  f  allowed stress of the hoops, MPa
// Pure function. p, pressure, kPa;  T, pull across the wall on one side for one meter of pipe, kN;  A, area of a hoop, mm^2;  s, largest spacing, mm.
export function woodPipe({ D, d, h, f }) {
  if (!([D, d, h, f].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const p = 9.81 * h; const T = (p * D) / 2000; const A = (Math.PI * d * d) / 4; return { p, T, A, s: (f * A) / T };
}
