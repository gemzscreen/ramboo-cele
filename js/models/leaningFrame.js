// Column fixed at its foot with a free top that also holds pin-ended columns upright: the whole load is taken as if it stood on it. E = 200 GPa.
//   h  height, m;  I  10^6 mm^4;  P  load on the column itself, Q  all load on the pin-ended columns, kN
// Pure function. Pc, whole load that makes the frame sway over, kN;  F, safety;  K, effective length factor of the column for its own load.
export function leaningFrame({ h, I, P, Q }) {
  if (!([h, I, P, Q].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Pc = (Math.PI ** 2 * 200 * I) / (4 * h * h); return { Pc, F: Pc / (P + Q), K: 2 * Math.sqrt((P + Q) / P) };
}
