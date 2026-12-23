// Temperature along a thin rod that loses heat to the air, T'' = m(T - Ta), by central differences with the rod cut in three equal parts.
//   L  m;  m  1/m^2;  T0, T3  ends, Ta  air, degrees C
// Pure function. h, m;  k = 2 + m h^2;  T1, T2, degrees C.
export function rodByDifferences({ L, m, T0, T3, Ta }) {
  if (!([L, m].every((x) => Number.isFinite(x) && x > 0) && [T0, T3, Ta].every(Number.isFinite))) throw new RangeError('inputs out of range');
  const h = L / 3; const k = 2 + m * h * h; const a = T0 - Ta; const b = T3 - Ta; return { h, k, T1: Ta + (k * a + b) / (k * k - 1), T2: Ta + (k * b + a) / (k * k - 1) };
}
