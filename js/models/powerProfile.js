// Mean speed in a round pipe when the speed is um(y/R)^(1/n), y from the wall.
//   um  speed in the middle, m/s;  n;  D  diameter, mm
// Pure function. V, mean speed, m/s;  Q, flow, L/s.
export function powerProfile({ um, n, D }) {
  if (!([um, n, D].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const V = (2 * n * n * um) / ((n + 1) * (2 * n + 1)); return { V, Q: (V * Math.PI * D * D) / 4000 };
}
