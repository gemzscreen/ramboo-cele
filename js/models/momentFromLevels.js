// Bending moment in a beam from the measured deflections of three points at equal distances: M = EI (2 y2 - y1 - y3)/h^2.
//   K  EI, MN m^2;  h  m;  y1, y2, y3  downward deflections, mm
// Pure function. d, second difference, mm;  M, kN m.
export function momentFromLevels({ K, h, y1, y2, y3 }) {
  if (!([K, h, y1, y2, y3].every((x) => Number.isFinite(x) && x > 0) && 2 * y2 > y1 + y3)) throw new RangeError('inputs out of range');
  const d = 2 * y2 - y1 - y3; return { d, M: (K * d) / (h * h) };
}
