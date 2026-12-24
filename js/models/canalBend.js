// Bend of a rectangular canal in slow flow: the water stands higher at the outside.
//   Q  m^3/s;  b  width, y  mean depth, R  radius of the center line, F  freeboard, m;  D  allowed difference of level, mm
// Pure function. d, difference of level across the canal, h, height of the outside wall, Rm, least radius for D, m.
export function canalBend({ Q, b, y, R, F, D }) {
  if (!([Q, b, y, R, F, D].every((x) => Number.isFinite(x) && x > 0) && b < 2 * R)) throw new RangeError('inputs out of range');
  const V = Q / (b * y); const d = (V * V * b) / (9.81 * R); return { V, Fr: V / Math.sqrt(9.81 * y), d, h: y + d / 2 + F, Rm: (V * V * b) / ((9.81 * D) / 1000) };
}
