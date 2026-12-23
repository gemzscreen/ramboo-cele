// Trapezoidal footing under two columns, with a uniform net soil pressure.
//   P1, P2  column loads, kN;  x1  column 1 from the left end, x2  column 2 from the right end, m;  L  length, m;  q  net allowable pressure, kPa
// Pure function. x, resultant from the left end, m;  A, area, m^2;  B1, B2, widths at the left and right ends, m.
export function trapezoidFooting({ P1, P2, x1, x2, L, q }) {
  if (!([P1, P2, x1, x2, L, q].every((x) => Number.isFinite(x) && x > 0) && x1 + x2 < L)) throw new RangeError('inputs out of range');
  const P = P1 + P2; const x = (P1 * x1 + P2 * (L - x2)) / P; const A = P / q; const sum = (2 * A) / L; const B2 = sum * ((3 * x) / L - 1); return { P, x, A, sum, B1: sum - B2, B2 };
}
