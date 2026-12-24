// Water in a pond from the areas inside four contours, by average end areas.
//   A0, A1, A2, A3  areas from the bottom to the top, m^2;  c  contour interval, m
// Pure function. V, volume, m^3.
export function contourPond({ A0, A1, A2, A3, c }) {
  if (!([A0, A1, A2, A3, c].every((x) => Number.isFinite(x) && x > 0) && A0 < A1 && A1 < A2 && A2 < A3)) throw new RangeError('inputs out of range');
  return { V: c * (A0 / 2 + A1 + A2 + A3 / 2) };
}
