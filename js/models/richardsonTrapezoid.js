// Better value of an integral from two trapezoidal results, the second with half the step.
//   T1, T2
// Pure function. I;  shift, what is added to T2.
export function richardsonTrapezoid({ T1, T2 }) {
  if (!([T1, T2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { shift: (T2 - T1) / 3, I: T2 + (T2 - T1) / 3 };
}
