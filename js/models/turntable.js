// Person who walks inward on a free round platform: the angular momentum stays the same.
//   M, R  mass and radius of the platform (solid disk), m  person, kg, m;  a, b  first and last distance from the center, m;  n  first speed, rpm
// Pure function. I1, I2, moments of inertia, kg m^2;  n2, last speed, rpm.
export function turntable({ M, R, m, a, b, n }) {
  if (!([M, R, m, a, b, n].every((x) => Number.isFinite(x) && x > 0) && a <= R && b <= R)) throw new RangeError('inputs out of range');
  const I = (M * R * R) / 2; const I1 = I + m * a * a; const I2 = I + m * b * b; return { I, I1, I2, n2: (n * I1) / I2 };
}
