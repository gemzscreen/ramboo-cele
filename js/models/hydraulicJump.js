// Hydraulic jump on a level floor, for each meter of width.
//   y1  depth before the jump, m;  v1  speed before the jump, m/s
// Pure function. F1, F2 Froude numbers;  y2, depth after, m;  v2, m/s;  q, m^2/s;  loss, energy lost, m;  power, kW for each meter of width.
export function hydraulicJump({ y1, v1 }) {
  if (!([y1, v1].every((x) => Number.isFinite(x) && x > 0) && v1 >= Math.sqrt(9.81 * y1))) throw new RangeError('inputs out of range');
  const F1 = v1 / Math.sqrt(9.81 * y1); const y2 = (y1 / 2) * (Math.sqrt(1 + 8 * F1 * F1) - 1); const q = y1 * v1; const v2 = q / y2; const loss = (y2 - y1) ** 3 / (4 * y1 * y2);
  return { F1, y2, q, v2, F2: v2 / Math.sqrt(9.81 * y2), loss, power: 9.81 * q * loss };
}
