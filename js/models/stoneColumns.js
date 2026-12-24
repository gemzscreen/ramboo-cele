// Soft clay with stone columns in a triangular pattern under a wide fill.
//   D  diameter, s  spacing, m;  n  stress on a column over the stress on the clay;  q  load of the fill, kPa;  S0  settlement without columns, mm
// Pure function. as, share of the area taken by the columns;  sc, new stress on the clay, kPa;  P, load on a column, kN;  S, settlement with columns, mm.
export function stoneColumns({ D, s, n, q, S0 }) {
  if (!([D, s, n, q, S0].every((x) => Number.isFinite(x) && x > 0) && D < s)) throw new RangeError('inputs out of range');
  const Ac = (Math.PI * D * D) / 4; const cell = (Math.sqrt(3) / 2) * s * s; const as = Ac / cell; const m = 1 + (n - 1) * as; const sc = q / m; return { Ac, cell, as, pc: 100 * as, m, sc, sk: n * sc, P: n * sc * Ac, S: S0 / m };
}
