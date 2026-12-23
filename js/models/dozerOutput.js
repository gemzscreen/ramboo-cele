// Hourly output of a bulldozer that pushes soil and backs up empty.
//   q  loose soil on the blade, m^3;  D  push, m;  vf, vb  forward and backward speed, km/h;  c  fixed time, min;  m  working minutes in an hour
// Pure function. tf, tb, min;  cycle, min;  out, loose m^3 an hour.
export function dozerOutput({ q, D, vf, vb, c, m }) {
  if (!([q, D, vf, vb, c, m].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const tf = (0.06 * D) / vf; const tb = (0.06 * D) / vb; const cycle = tf + tb + c; return { tf, tb, cycle, out: (q * m) / cycle };
}
