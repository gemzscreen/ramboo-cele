// Straight steel strip wound on a drum, E = 200 GPa.
//   t, b  thickness and width of the strip, D  diameter of the drum, mm;  Y  yield stress, MPa
// Pure function. s, bending stress, MPa;  M, moment that bends it, N m;  d, least drum without yielding, mm.
export function drumStrip({ t, b, D, Y }) {
  if (!([t, b, D, Y].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const s = (200000 * t) / (D + t); return { s, M: (s * b * t * t) / 6000, d: (200000 * t) / Y - t };
}
