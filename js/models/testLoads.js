// Elastic bridge known from two load tests (reciprocal deflections, superposition).
//   P0  test load, kN;  a  sag at A, c  sag at B, with P0 at A;  b  sag at B, with P0 at B, mm;  PA, PB  loads, kN
// Pure function. d1, sag at A from PB at B, d2, sag at B from both, mm;  R, push at B that brings B back with PA at A, kN.
export function testLoads({ P0, a, b, c, PA, PB }) {
  if (!([P0, a, b, c, PA, PB].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { d1: (c * PB) / P0, d2: (c * PA + b * PB) / P0, R: (PA * c) / b };
}
