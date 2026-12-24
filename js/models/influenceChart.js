// Newmark chart: every field of the chart adds the same share of the pressure on it.
//   AB  scale line, mm, which stands for the depth z, m;  I  influence value of a field;  B  side of building 1, m;  n1, n2  fields that the buildings cover;  q1, q2  pressures, kPa
// Pure function. l, side on the drawing, mm;  s1, s2, stress increases, s, their sum, kPa;  sc, scale 1:sc.
export function influenceChart({ AB, z, I, B, n1, n2, q1, q2 }) {
  if (!([AB, z, I, B, n1, n2, q1, q2].every((x) => Number.isFinite(x) && x > 0) && I * (n1 + n2) <= 1)) throw new RangeError('inputs out of range');
  const s1 = I * n1 * q1; const s2 = I * n2 * q2; return { sc: (1000 * z) / AB, l: (B * AB) / z, s1, s2, s: s1 + s2 };
}
