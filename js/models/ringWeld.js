// Fillet weld around a pipe that stands out from a plate as a cantilever, weld treated as a line.
//   D  outside diameter of the pipe, e  distance of the load, mm;  P  load, kN;  q  safe stress on the throat, MPa
// Pure function. f, force from bending, g, from shear, N/mm;  t, weld leg, mm.
export function ringWeld({ D, P, e, q }) {
  if (!([D, P, e, q].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const f = (4000 * P * e) / (Math.PI * D * D); const g = (1000 * P) / (Math.PI * D); return { f, g, t: Math.hypot(f, g) / (0.707 * q) };
}
