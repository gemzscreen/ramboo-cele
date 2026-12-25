// Drilled pile with a socket in rock, even side resistance.
//   P  load, kN;  D  diameter, l  depth of the socket, m;  f  side resistance, kPa
// Pure function. R, load of the sides, kN;  p, pressure on the base, kPa;  x, socket whose sides carry the whole load, m.
export function rockSocket({ P, D, l, f }) {
  if (!([P, D, l, f].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const R = Math.PI * D * l * f;
  if (R > P) throw new RangeError('the base gets no load');
  return { R, p: (4 * (P - R)) / (Math.PI * D * D), x: P / (Math.PI * D * f) };
}
