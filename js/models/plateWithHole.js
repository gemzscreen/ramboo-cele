// Rectangular plate with one round hole on its vertical center line.
//   b, h  width and height, mm;  d  hole diameter, mm;  y  center of the hole above the bottom edge, mm
// Pure function. ybar in mm from the bottom edge; Ibase (about that edge) and Ic (about the level centroidal axis) in 10^6 mm^4.
export function plateWithHole({ b, h, d, y }) {
  if (!([b, h, d, y].every((x) => Number.isFinite(x) && x > 0) && d < b && y + d / 2 < h && y > d / 2)) throw new RangeError('inputs out of range');
  const hole = (Math.PI * d * d) / 4; const A = b * h - hole; const ybar = ((b * h * h) / 2 - hole * y) / A;
  const Ihole = (Math.PI * d ** 4) / 64; const Ibase = ((b * h ** 3) / 3 - Ihole - hole * y * y) / 1e6; return { hole, A, ybar, Ihole, Ibase, Ic: Ibase - (A * ybar ** 2) / 1e6 };
}
