// Three equations with a band matrix: ax - by = 0, -bx + cy - dz = 0, -dy + ez = P.
//   a, b, c, d, e  stiffness, kN/mm;  P  load, kN
// Pure function. u, second pivot, w, third pivot, kN/mm;  x, y, z, movements, mm.
export function threeSprings({ a, b, c, d, e, P }) {
  if (!([a, b, c, d, e, P].every((x) => Number.isFinite(x) && x > 0) && c * a > b * b && e * (c - (b * b) / a) > d * d)) throw new RangeError('inputs out of range');
  const u = c - (b * b) / a; const w = e - (d * d) / u; const z = P / w; const y = (d * z) / u; return { u, w, z, y, x: (b * y) / a };
}
