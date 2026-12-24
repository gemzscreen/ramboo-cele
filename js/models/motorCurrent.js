// Line current of a three-phase motor.
//   P  output at the shaft, kW;  V  volts between lines;  pf  power factor;  e  efficiency, %
// Pure function. In, input, kW;  I, current in each line, A.
export function motorCurrent({ P, V, pf, e }) {
  if (!([P, V, pf, e].every((x) => Number.isFinite(x) && x > 0) && pf <= 1 && e <= 100)) throw new RangeError('inputs out of range');
  const In = (100 * P) / e; return { In, I: (1000 * In) / (Math.sqrt(3) * V * pf) };
}
