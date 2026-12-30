// Steel column under the reactions of two beams on its flanges and one on its web, checked by the interaction equations.
//   R1, R2, R3  factored reactions, kN;  e1, e2  their distances from the center, mm;  N  design axial strength, kN;  X, Y  design moment strengths, kN m
// Pure function. P, axial load;  Mx, My, moments;  q, axial ratio;  I, interaction;  I2, the same when beam 2 carries nothing.
export function threeBeams({ R1, R2, R3, e1, e2, N, X, Y }) {
  if (!([R1, R2, R3, e1, e2, N, X, Y].every((x) => Number.isFinite(x) && x > 0) && R2 <= R1)) throw new RangeError('inputs out of range');
  const My = (R3 * e2) / 1000; const f = (P, Mx) => { const q = P / N; const m = Mx / X + My / Y; return q >= 0.2 ? q + (8 / 9) * m : q / 2 + m; }; const P = R1 + R2 + R3; const Mx = ((R1 - R2) * e1) / 1000; return { P, Mx, My, q: P / N, I: f(P, Mx), q2: (R1 + R3) / N, Mx2: (R1 * e1) / 1000, I2: f(R1 + R3, (R1 * e1) / 1000) };
}
