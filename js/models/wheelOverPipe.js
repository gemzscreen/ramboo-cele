// Pipe below a road: pressure of the soil and of one wheel (Boussinesq point load straight above).
//   z  depth of the top of the pipe, D  outer diameter, m;  g  unit weight, kN/m^3;  W  wheel, kN;  I  impact, %
// Pure function. ps, soil, pw, wheel, kPa;  w, load on one metre of the pipe, kN.
export function wheelOverPipe({ z, D, g, W, I }) {
  if (!([z, D, g, W, I].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const ps = g * z; const pw = (3 * W * (1 + I / 100)) / (2 * Math.PI * z * z); return { ps, pw, w: (ps + pw) * D };
}
