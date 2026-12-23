// Wind on a sign board that stands on two equal steel posts, gust factor 0.85.
//   b, h  board, c  bottom of the board above the ground, m;  q  velocity pressure, kPa;  Cf  force coefficient;  Fy  MPa
// Pure function. F, kN;  M, at the base of one post, kN.m;  Z, plastic modulus of one post for 0.90 Fy, 10^3 mm^3.
export function billboardWind({ b, h, c, q, Cf, Fy }) {
  if (!([b, h, q, Cf, Fy].every((x) => Number.isFinite(x) && x > 0) && c >= 0)) throw new RangeError('inputs out of range');
  const F = 0.85 * q * Cf * b * h; const M = (F / 2) * (c + h / 2); return { F, M, Z: (1000 * M) / (0.9 * Fy) };
}
