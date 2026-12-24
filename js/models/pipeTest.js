// Pressure test of a closed steel pipe full of water. The pipe is held along its length. Water K = 2200 MPa, steel E = 200 000 MPa; Poisson's effect is left out.
//   L  length, m;  D  inside, t  wall, mm;  p  pressure, MPa;  q  water that leaks out, L
// Pure function. V, m^3;  a, water pressed in because water is squeezed, b, because the pipe grows, L;  dp, fall of the pressure by the leak, MPa.
export function pipeTest({ L, D, t, p, q }) {
  if (!([L, D, t, p, q].every((x) => Number.isFinite(x) && x > 0) && t < D / 10)) throw new RangeError('inputs out of range');
  const V = (Math.PI * (D / 1000) ** 2 * L) / 4; const a = (1000 * V * p) / 2200; const b = (1000 * V * p * D) / (t * 200000); return { V, a, b, dp: (p * q) / (a + b) };
}
