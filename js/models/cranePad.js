// Crane foot on a square mat over gravel and clay, spread of the load by the 2:1 method.
//   P  load, kN;  a  side of the mat, t  thickness of the gravel, m;  q  pressure that the clay can take, kPa
// Pure function. p, pressure under the mat, c, on the clay, kPa;  x, thickness of gravel for q, m.
export function cranePad({ P, a, t, q }) {
  if (!([P, a, t, q].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const x = Math.sqrt(P / q) - a;
  if (!(x > 0)) throw new RangeError('no gravel is needed');
  return { p: P / (a * a), c: P / (a + t) ** 2, x };
}
