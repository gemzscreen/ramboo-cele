// Slip of a clay slope along a circular arc, undrained (friction angle zero), per meter of slope.
//   c  undrained shear strength, kPa;  R  radius, m;  th  central angle of the arc, degrees;  W  weight of the sliding soil, kN/m;  x  its distance from the vertical through the center, m;  y  the same for a line load on the crest, m
// Pure function. Mr and Md, resisting and driving moment, kN.m/m;  FS;  P, line load that brings the factor of safety down to 1.2, kN/m.
export function undrainedSlip({ c, R, th, W, x, y }) {
  if (!([c, R, th, W, x, y].every((x) => Number.isFinite(x) && x > 0) && x < R && y < R && th < 180)) throw new RangeError('inputs out of range');
  const arc = (R * th * Math.PI) / 180; const Mr = c * arc * R; const Md = W * x; const P = (Mr / 1.2 - Md) / y; if (P <= 0) throw new RangeError('the factor of safety is already below 1.2'); return { arc, Mr, Md, FS: Mr / Md, P };
}

// A slope drawn to scale around such a slip, for the figure and for a likely weight. Coordinates in m from the center, down positive.
// a and b, lower and upper end of the arc;  brow, edge of the crest;  area, m^2.
export function slipShape({ R, th, x, y }) {
  const t = (th * Math.PI) / 180; const end = t / 2 + Math.asin(x / (0.85 * R)); const at = (q) => [R * Math.sin(q), R * Math.cos(q)]; const a = at(end - t); const b = at(end); const brow = [y - 0.2 * R, b[1]];
  const cross = (p, q) => p[0] * q[1] - p[1] * q[0]; // the segment of the circle plus the triangle a, brow, b
  return { a, b, brow, area: (R * R * (t - Math.sin(t))) / 2 + Math.abs(cross(a, brow) + cross(brow, b) + cross(b, a)) / 2 };
}
