// Tank wall fixed at its base and held at its top, liquid up to the top. One metre of wall.
//   H  height, m;  g  unit weight of the liquid, kN/m^3
// Pure function. R, force at the top, B, force at the base, kN;  M, moment at the base, S, largest moment between the ends, kN m;  x, its depth, m.
export function tankWall({ H, g }) {
  if (!([H, g].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const R = (g * H * H) / 10; return { R, B: (2 * g * H * H) / 5, M: (g * H ** 3) / 15, x: H / Math.sqrt(5), S: (g * H ** 3) / (15 * Math.sqrt(5)) };
}
