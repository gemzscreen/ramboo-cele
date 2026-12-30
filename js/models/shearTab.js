// Plate that carries the shear of a beam with one upright row of bolts. Eccentricity neglected. Plate Fy = 248, Fu = 400 MPa; bolts Fnv = 372 MPa.
//   N  bolts, d  their diameter, t  plate, mm
// Pure function. h, plate height, mm;  B, bolts, Y, yielding of the plate, U, rupture through the holes, G, the least, design strengths, kN.
export function shearTab({ N, d, t }) {
  if (!(Number.isInteger(N) && N > 1 && d > 0 && t > 0)) throw new RangeError('inputs out of range');
  const h = 75 * (N - 1) + 80; const B = (0.75 * 372 * N * Math.PI * d * d) / 4000; const Y = (0.6 * 248 * h * t) / 1000; const U = (0.75 * 0.6 * 400 * (h - N * (d + 4)) * t) / 1000; return { h, B, Y, U, G: Math.min(B, Y, U) };
}
