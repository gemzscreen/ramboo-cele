// Solid-grouted reinforced masonry wall under axial load, working stress design.
//   t  thickness, mm;  h  effective height, m;  fm  masonry strength, MPa
// Fa = 0.25 f'm [1 - (h'/140r)^2] for h'/r up to 99, with r = t / sqrt(12). Pure function. P in kN for each meter of wall.
export function masonryWall({ t, h, fm }) {
  if (!([t, h, fm].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const r = t / Math.sqrt(12); const ratio = (1000 * h) / r; if (!(ratio <= 99)) throw new RangeError('another formula applies'); const factor = 1 - (ratio / 140) ** 2; const Fa = 0.25 * fm * factor;
  return { r, ratio, factor, Fa, P: Fa * t };
}
