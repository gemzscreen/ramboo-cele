// Web of a rolled steel beam, Fy = 248 MPa: shear and local yielding next to a bearing plate. The web is stocky (h/tw at most 63), so both resistance factors are 1.0.
//   d  depth, tw  web thickness, k  outer face of the flange to the end of the fillet, N  bearing length, mm
// Pure function. V, end (plate at the end of the beam) and inner (plate away from the ends), design strengths, kN.
export function webOfBeam({ d, tw, k, N }) {
  if (!([d, tw, k, N].every((x) => Number.isFinite(x) && x > 0) && d > 2 * k && (d - 2 * k) / tw <= 63)) throw new RangeError('inputs out of range');
  const y = 0.248 * tw; return { slender: (d - 2 * k) / tw, V: 0.6 * y * d, end: y * (2.5 * k + N), inner: y * (5 * k + N) };
}
