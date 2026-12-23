// Plate that hangs from one pin, strength design with 0.75.
//   w  width, t  thickness, d  pin, k  hole larger than the pin by, a  from the edge of the hole to the end of the plate, mm. Steel of 248 and 400 MPa
// Pure function. be, mm;  T, rupture beside the hole, V, shearing out of the end, B, bearing, Y, yielding of the whole width, R, smallest, kN.
export function pinLug({ w, t, d, k, a }) {
  if (!([w, t, d, a].every((x) => Number.isFinite(x) && x > 0) && k >= 0 && w > d + k)) throw new RangeError('inputs out of range');
  const be = Math.min(2 * t + 16, (w - d - k) / 2); const T = (0.75 * 2 * t * be * 400) / 1000; const V = (0.75 * 0.6 * 400 * 2 * t * (a + d / 2)) / 1000; const B = (0.75 * 1.8 * 248 * d * t) / 1000; const Y = (0.9 * 248 * w * t) / 1000; return { be, T, V, B, Y, R: Math.min(T, V, B, Y) };
}
