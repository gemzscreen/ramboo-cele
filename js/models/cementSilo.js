// Cement in a round silo; its density grows evenly with depth: r0 + c z.
//   D  diameter, H  depth, m;  r0  density at the top, kg/m^3;  c  growth, kg/m^3 per metre
// Pure function. A  m^2;  M  mass, t.
export function cementSilo({ D, H, r0, c }) {
  if (!([D, H, r0, c].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = (Math.PI * D * D) / 4; return { A, M: (A * (r0 * H + (c * H * H) / 2)) / 1000 };
}
