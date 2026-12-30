// Pressure gauge above a pipe, joined to it by a thin line.
//   z  height of the gauge above the axis of the pipe, m;  p  reading with the line full of water, kPa;  c  length of the upper part of the line that air fills later, m
// Pure function. P, pressure in the pipe, kPa;  h, rise of water in an open tube above the gauge, m;  A, reading with this air in the line, kPa.
export function gaugeLine({ z, p, c }) {
  if (!([z, p, c].every((x) => Number.isFinite(x) && x > 0) && c < z)) throw new RangeError('inputs out of range');
  const P = p + 9.81 * z; return { P, h: p / 9.81, A: p + 9.81 * c, H: P / 9.81 };
}
