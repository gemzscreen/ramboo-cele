// Winch with two pairs of gears between the motor and the drum.
//   n  speed of the motor, rpm;  a, b  teeth of the first pair, c, d  of the second;  D  drum with rope, mm;  W  load, kN;  e  efficiency, %
// Pure function. N, speed of the drum, rpm;  v, speed of the load, m/min;  P, power of the motor, kW.
export function gearWinch({ n, a, b, c, d, D, W, e }) {
  if (!([n, a, b, c, d, D, W, e].every((x) => Number.isFinite(x) && x > 0) && e <= 100)) throw new RangeError('inputs out of range');
  const N = (n * a * c) / (b * d); const v = (Math.PI * D * N) / 1000; return { N, v, P: (100 * W * v) / (60 * e) };
}
