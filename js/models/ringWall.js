// Concrete ring under the shell of a steel tank: it carries the shell and holds the fill inside against the sideways push.
//   D  inside diameter, H  liquid, m;  gl, gs  liquid and fill, kN/m^3;  K  side pressure coefficient;  b, h  width and height of the ring, m;  w  shell and roof, kN/m;  fy  MPa. Concrete 24 kN/m^3
// Pure function. q, pressure under the ring, kPa;  p, mean side pressure, kPa;  T, ring tension, kN;  As, steel with load factor 1.6 and phi 0.9, mm^2.
export function ringWall({ D, H, gl, gs, K, b, h, w, fy }) {
  if (!([D, H, gl, gs, K, b, h, w, fy].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const p = K * (gl * H + (gs * h) / 2); const T = (p * h * D) / 2; return { q: w / b + 24 * h, p, T, As: (1600 * T) / (0.9 * fy) };
}
