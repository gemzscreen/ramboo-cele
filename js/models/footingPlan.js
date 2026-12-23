// Trapezoidal footing under two columns in plan. Column 1 stands 0.4 m from the left end.
//   P1, P2  loads, kN;  S  distance between the columns, m;  r  footing beyond column 2, m;  q  net allowable pressure, kPa
// Pure function. L, length;  x, resultant from the left end, m;  A, area, m^2;  B1, B2, widths at the left and right ends, m (one is negative when no trapezoid works);  fits.
export function footingPlan({ P1, P2, S, r, q }) {
  if (!([P1, P2, S, r, q].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const L = 0.4 + S + r; const P = P1 + P2; const x = 0.4 + (P2 * S) / P; const A = P / q; const sum = (2 * A) / L; const B2 = sum * ((3 * x) / L - 1); const B1 = sum - B2; return { L, P, x, A, sum, B1, B2, fits: B1 >= 0 && B2 >= 0 };
}
