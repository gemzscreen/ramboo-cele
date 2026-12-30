// Cage that falls on a spring buffer. No friction.
//   m  mass, kg;  h  fall before the cage touches the spring, m;  k  stiffness of the spring, kN/m
// Pure function. W, weight, kN;  x, largest compression, m;  F, largest force of the spring, kN.
export function bufferDrop({ m, h, k }) {
  if (!([m, h, k].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const W = (9.81 * m) / 1000; const x = (W + Math.sqrt(W * W + 2 * k * W * h)) / k; return { W, x, F: k * x };
}
