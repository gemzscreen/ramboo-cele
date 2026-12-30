// Lap joint: a fillet weld along each side and round holes filled with weld. E70 (482 MPa), LRFD. NSCP 2015 Section 510.2.
//   l  lap, z  leg of the fillet welds, d  diameter of a hole, mm;  k  number of holes
// Pure function. F, design strength of the two fillet welds, G, of one plug, T, of all, kN.
export function plugWelds({ l, z, d, k }) {
  if (!([l, z, d, k].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const f = (0.75 * 0.6 * 482) / 1000; const F = f * Math.SQRT1_2 * z * 2 * l; const G = (f * Math.PI * d * d) / 4; return { F, G, T: F + k * G };
}
