// Work to wind up a hanging cable with a load at its end.
//   W  load, kN;  w  cable, N/m;  L  cable that hangs at first, m;  x  length wound up, m
// Pure function. load, cable, parts of the work, kJ;  U, kJ.
export function winchWork({ W, w, L, x }) {
  if (!([W, w, L, x].every((x) => Number.isFinite(x) && x > 0) && x <= L)) throw new RangeError('inputs out of range');
  const load = W * x; const cable = (w * (L * x - (x * x) / 2)) / 1000; return { load, cable, U: load + cable };
}
