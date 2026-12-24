// Construction joint across a concrete member, roughened to 6 mm: shear friction (NSCP 2015, 422.9), friction factor 1.0, 0.75. Bars of 420 MPa square to the joint.
//   b, h  section, mm;  fc  MPa;  n  bars of D mm;  V  factored shear, kN
// Pure function. As, mm^2;  R, design strength by friction, lim, its upper limit, kN;  N, bars needed for V (whole).
export function roughJoint({ b, h, fc, n, D, V }) {
  if (!([b, h, fc, n, D, V].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Ab = (Math.PI * D * D) / 4; const s = Math.min(0.2 * fc, 3.3 + 0.08 * fc, 11); const need = (1000 * V) / (0.75 * 420 * Ab); return { Ab, As: n * Ab, R: (0.75 * n * Ab * 420) / 1000, s, lim: (0.75 * s * b * h) / 1000, need, N: Math.ceil(need - 1e-9) };
}
