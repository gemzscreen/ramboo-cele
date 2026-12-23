// Round sewer that flows partly full (Manning).
//   D  m;  y  depth, m;  n;  S  slope
// Pure function. a, angle at the center, rad;  A, m^2;  Pw, m;  R, m;  Q, m^3/s;  full, flow when just full, m^3/s;  share, percent.
export function partlyFullSewer({ D, y, n, S }) {
  if (!([D, y, n, S].every((x) => Number.isFinite(x) && x > 0) && y <= D)) throw new RangeError('inputs out of range');
  const a = 2 * Math.acos(1 - (2 * y) / D); const A = ((D * D) / 8) * (a - Math.sin(a)); const Pw = (D * a) / 2; const R = A / Pw; const m = (q, h) => (q * h ** (2 / 3) * Math.sqrt(S)) / n; const Q = m(A, R); const full = m((Math.PI * D * D) / 4, D / 4); return { a, A, Pw, R, V: Q / A, Q, full, share: (100 * Q) / full };
}
