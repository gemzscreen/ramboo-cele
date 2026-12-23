// Column of two equal channels, backs toward each other.
//   A  area of one, mm^2;  Ix, Iy  its moments of inertia, 10^6 mm^4;  x  centroid from the back, mm
// Pure function. r, radius of gyration about the axis across the webs, mm;  I0, moment of inertia about the other axis with the backs in contact, 10^6 mm^4;  s, gap between the backs that makes both equal, mm.
export function twoChannels({ A, Ix, Iy, x }) {
  if (!([A, Ix, Iy, x].every((x) => Number.isFinite(x) && x > 0) && Ix > Iy)) throw new RangeError('inputs out of range');
  return { r: Math.sqrt((1e6 * Ix) / A), I0: 2 * (Iy + (A * x * x) / 1e6), s: 2 * (Math.sqrt((1e6 * (Ix - Iy)) / A) - x) };
}
