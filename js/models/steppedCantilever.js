// Steel cantilever with a heavier section next to the wall and a load at its end, E = 200 GPa.
//   L  length, a  length of the heavier part, m;  P  kN;  I1  heavier, I2  lighter, 10^6 mm^4
// Pure function. M, moment at the change of section, kN.m;  y, mm;  s, slope at the end, 10^-3 rad;  y1, y2, deflection if all were heavy or light, mm.
export function steppedCantilever({ L, a, P, I1, I2 }) {
  if (!([L, a, P, I1, I2].every((x) => Number.isFinite(x) && x > 0) && a < L && I2 <= I1)) throw new RangeError('inputs out of range');
  const b = L - a; const k = (I) => 200 * I; return { b, M: P * b, y: ((1000 * P) / 3) * ((L ** 3 - b ** 3) / k(I1) + b ** 3 / k(I2)), s: ((1000 * P) / 2) * ((L * L - b * b) / k(I1) + (b * b) / k(I2)), y1: (1000 * P * L ** 3) / (3 * k(I1)), y2: (1000 * P * L ** 3) / (3 * k(I2)) };
}
