// Deep beam with a load in the middle: two struts and a tie (NSCP 2015, Section 423, phi = 0.75, strut factor 0.75).
//   P  factored load, kN;  l  distance of the supports, z  height of the truss, b  width, mm;  fc, fy  MPa
// Pure function. T, tie, F, strut, kN;  As, steel of the tie, mm^2;  ws, least width of a strut, mm.
export function strutAndTie({ P, l, z, b, fc, fy }) {
  if (!([P, l, z, b, fc, fy].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = Math.atan2(z, l / 2); const T = P / (2 * Math.tan(q)); const F = P / (2 * Math.sin(q)); const fce = 0.85 * 0.75 * fc; return { q: (q * 180) / Math.PI, T, F, fce, As: (1000 * T) / (0.75 * fy), ws: (1000 * F) / (0.75 * fce * b) };
}
