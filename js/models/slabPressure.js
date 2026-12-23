// Total load of a pressure a + b x + c y (kPa) on a rectangle Lx by Ly (m) with one corner at the origin.
// Pure function. W, kN.
export function slabPressure({ a, b, c, Lx, Ly }) {
  if (!([a, b, c, Lx, Ly].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { mid: a + (b * Lx) / 2 + (c * Ly) / 2, corner: a + b * Lx + c * Ly, area: Lx * Ly, W: a * Lx * Ly + (b * Lx * Lx * Ly) / 2 + (c * Lx * Ly * Ly) / 2 };
}
