// Steel plate under the end of a beam on a concrete wall (NSCP 2015: concrete 422.8 with 0.65, plate in bending with 0.90). A36 plate, 248 MPa; the loaded area equals the plate.
//   R  factored reaction, kN;  B  plate across the beam, N  plate along the beam, k  center of the web to the toe of its fillet, mm;  fc  MPa
// Pure function. p, pressure, MPa;  C, design bearing strength, kN;  n, overhang, t, thickness, mm.
export function beamBearing({ R, B, N, k, fc }) {
  if (!([R, B, N, k, fc].every((x) => Number.isFinite(x) && x > 0) && 2 * k < B)) throw new RangeError('inputs out of range');
  const p = (1000 * R) / (B * N); const n = B / 2 - k; return { p, C: (0.65 * 0.85 * fc * B * N) / 1000, n, t: n * Math.sqrt((2 * p) / (0.9 * 248)) };
}
