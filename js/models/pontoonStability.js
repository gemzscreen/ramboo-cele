// Rectangular pontoon afloat in fresh water, heeled by a small angle about its long axis.
//   b, L  width and length, m;  d  draft, m;  KG  height of the center of gravity above the bottom, m;  tilt  degrees
// Pure function. BM, GM in m; W in kN; RM, the righting moment W GM sin(tilt), in kN.m.
export function pontoonStability({ b, L, d, KG, tilt }) {
  if (!([b, L, d, KG, tilt].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const BM = b ** 2 / (12 * d); const GM = d / 2 + BM - KG; if (!(GM > 0)) throw new RangeError('unstable');
  const W = 9.81 * b * L * d; return { BM, GM, W, RM: W * GM * Math.sin((tilt * Math.PI) / 180) };
}
