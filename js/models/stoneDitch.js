// Ditch of V shape lined with stone: flow at which the shear stress on the bottom reaches the value the stone can take.
//   s  allowed shear stress, Pa;  S  slope, percent;  z  side slope (horizontal to vertical 1);  n  Manning
// Pure function. y, depth, m;  A, area, m^2;  P, wetted perimeter, R, m;  Q, m^3/s.
export function stoneDitch({ s, S, z, n }) {
  if (!([s, S, z, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const y = s / (98.1 * S); const A = z * y * y; const P = 2 * y * Math.sqrt(1 + z * z); const R = A / P; return { y, A, P, R, Q: (A * R ** (2 / 3) * Math.sqrt(S / 100)) / n };
}
