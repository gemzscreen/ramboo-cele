// Base plate with an even pressure p on a strip at one edge and anchor bolts 50 mm from the other edge.
//   P  load, kN;  M  moment, kN m;  N  length, B  width of the plate, mm;  p  pressure, MPa
// Pure function. e, eccentricity, f, bolts from the center, s, bolts from the pressed edge, Y, length of the strip, mm;  T, pull in the bolts, kN.
export function baseMoment({ P, M, N, B, p }) {
  if (!([P, M, N, B, p].every((x) => Number.isFinite(x) && x > 0) && N > 100)) throw new RangeError('inputs out of range');
  const e = (1000 * M) / P; const f = N / 2 - 50; const s = N - 50; const u = s * s - (2000 * P * (e + f)) / (p * B);
  if (!(u > 0)) throw new RangeError('the plate is too small');
  const Y = s - Math.sqrt(u); return { e, f, s, Y, T: (p * B * Y) / 1000 - P };
}
