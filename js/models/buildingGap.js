// Movement of buildings in the design earthquake from the elastic analysis: Dm = 0.7 R Ds.
//   s1, s2  elastic movements of the roofs, mm;  R1, R2  response factors;  H  storey height of the first, m
// Pure function. m1, m2, largest inelastic movements, gap, root of the sum of squares, mm;  ds, largest elastic storey drift for a limit of 0.020 H, mm.
export function buildingGap({ s1, s2, R1, R2, H }) {
  if (!([s1, s2, R1, R2, H].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const m1 = 0.7 * R1 * s1; const m2 = 0.7 * R2 * s2; return { m1, m2, gap: Math.hypot(m1, m2), ds: (20 * H) / (0.7 * R1) };
}
