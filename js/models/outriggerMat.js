// Square mat under the most loaded outrigger of a mobile crane.
//   W  crane with counterweight, P  lifted load with its rigging, kN;  s  share of the total on one outrigger, %;  qa  allowed pressure of the ground, kPa
// Pure function. R, reaction, kN;  A, area, m^2;  b, side of the mat, m.
export function outriggerMat({ W, P, s, qa }) {
  if (!([W, P, s, qa].every((x) => Number.isFinite(x) && x > 0) && s <= 100)) throw new RangeError('inputs out of range');
  const R = ((W + P) * s) / 100; const A = R / qa; return { R, A, b: Math.sqrt(A) };
}
