// Sand with a water table over clay over a lower sand whose water stands lower; steady flow down through the clay.
//   d  depth of the water table, a  wet sand above the clay, c  clay, u  how much lower the water of the lower sand stands, m;  g1  sand above water, g2  wet sand, g3  clay, kN/m^3
// Pure function. T, total stress, U, pore pressure, E, effective stress at the bottom of the clay, M, effective stress at its middle, kPa;  E0, at the bottom without the difference.
export function twoWaters({ d, a, c, u, g1, g2, g3 }) {
  if (!([d, a, c, u, g1, g2, g3].every((x) => Number.isFinite(x) && x > 0) && u < a + c)) throw new RangeError('inputs out of range');
  const top = d * g1 + a * g2; const T = top + c * g3; const U = 9.81 * (a + c - u); return { top, T, U, E: T - U, E0: T - 9.81 * (a + c), M: top + (c * g3) / 2 - 9.81 * (a + (c - u) / 2) };
}
