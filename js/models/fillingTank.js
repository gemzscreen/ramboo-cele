// Fresh water flows into a stirred salt tank faster than the mix flows out.
//   V  water at the start, L;  S  salt at the start, kg;  a  inflow, b  outflow, L/min;  t  time, min
// Pure function. s, salt left, kg.
export function fillingTank({ V, S, a, b, t }) {
  if (!([V, S, a, b, t].every((x) => Number.isFinite(x) && x > 0) && a > b)) throw new RangeError('inputs out of range');
  return { s: S * (V / (V + (a - b) * t)) ** (b / (a - b)) };
}
