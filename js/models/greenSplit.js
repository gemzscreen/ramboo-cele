// Green time of a phase in proportion to its flow ratio.
//   C  cycle, l  lost time of a phase, s;  y1, y2, y3  critical flow ratios of three phases
// Pure function. Y;  G, all effective green, g, effective green of the first phase, s;  X, degree of saturation of each phase.
export function greenSplit({ C, l, y1, y2, y3 }) {
  if (!([C, l, y1, y2, y3].every((x) => Number.isFinite(x) && x > 0) && 3 * l < C && y1 + y2 + y3 < 1)) throw new RangeError('inputs out of range');
  const Y = y1 + y2 + y3; const G = C - 3 * l; const g = (G * y1) / Y; return { Y, G, g, X: (y1 * C) / g };
}
