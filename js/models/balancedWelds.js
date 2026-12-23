// Angle welded by one leg to a gusset, fillet welds of E70 (482 MPa), balanced about the centroid of the angle. LRFD, phi = 0.75, the same strength for every weld.
//   b  welded leg, mm;  y  centroid from the heel, mm;  T  factored force, kN;  w  weld leg, mm
// Pure function. q, kN/mm;  total, L1 (heel), L2 (toe), mm;  L1e, L2e, the same with a third weld across the end of the angle.
export function balancedWelds({ b, y, T, w }) {
  if (!([b, y, T, w].every((x) => Number.isFinite(x) && x > 0) && y < b / 2)) throw new RangeError('inputs out of range');
  const q = (0.75 * 0.6 * 482 * 0.707 * w) / 1000; const total = T / q; const L1 = (total * (b - y)) / b; const L2 = total - L1; const L1e = L1 - b / 2; const L2e = L2 - b / 2; if (L2e <= 0) throw new RangeError('no weld needed along the toe'); return { q, total, L1, L2, L1e, L2e };
}
