// Flat bar with a central round hole in tension, steel that yields at 248 MPa.
//   b  width, d  hole, t  thickness, mm;  K  stress concentration factor on the net section;  P  pull, kN
// Pure function. a, net section, mm^2;  m, mean and s, largest stress, MPa;  Y, load at first yielding, U, load with the whole net section at 248 MPa, kN.
export function holeStress({ b, d, t, K, P }) {
  if (!([b, d, t, K, P].every((x) => Number.isFinite(x) && x > 0) && d < b)) throw new RangeError('inputs out of range');
  const a = (b - d) * t; const m = (1000 * P) / a; const U = 0.248 * a; return { a, m, s: K * m, Y: U / K, U };
}
