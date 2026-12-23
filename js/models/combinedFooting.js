// Rectangular combined footing for two columns, proportioned for uniform soil pressure.
//   P1, P2  column loads, kN;  s  distance between columns, m;  x0  center of column 1 from the edge, m
//   q  net allowable soil pressure, kPa
// Pure function. Lengths in m; M is the largest moment between the columns (top in tension), kN.m, columns as point loads.
export function combinedFooting({ P1, P2, s, x0, q }) {
  if (![P1, P2, s, x0, q].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const xr = x0 + (P2 * s) / (P1 + P2); const L = 2 * xr; if (!(L > x0 + s)) throw new RangeError('column 2 must be on the footing');
  const B = (P1 + P2) / (q * L); const w = (P1 + P2) / L; const x = P1 / w;
  return { xr, L, B, w, x, M: P1 * (x - x0) - (w * x * x) / 2 };
}
