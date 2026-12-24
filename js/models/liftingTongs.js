// Tongs of two crossed arms that hold a block by friction.
//   W  weight, kN;  a  half distance of the upper ends, c  half width of the block, h  height of the upper ends above the pin, d  depth of the jaws below it, m;  q  angle of the chains from the vertical, degrees
// Pure function. T, force in a chain, N, push of a jaw, kN;  mu, least coefficient of friction.
export function liftingTongs({ W, a, c, h, d, q }) {
  if (!([W, a, c, h, d, q].every((x) => Number.isFinite(x) && x > 0) && q < 80)) throw new RangeError('inputs out of range');
  const s = (q * Math.PI) / 180; const H = (W * Math.tan(s)) / 2; const N = ((W * (a + c)) / 2 + H * h) / d; return { T: W / (2 * Math.cos(s)), H, N, mu: W / (2 * N) };
}
