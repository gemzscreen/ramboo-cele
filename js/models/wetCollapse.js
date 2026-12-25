// Collapse of a dry silt when it is wetted under load (single test in a ring).
//   h  height of the sample, a  shortening when dry, b  total shortening after wetting, mm;  H  silt below the footings, m;  S  settlement allowed, mm
// Pure function. I, collapse, %;  D, settlement of the layer from the water, mm;  x, thickness to replace, m.
export function wetCollapse({ h, a, b, H, S }) {
  if (!([h, a, b, H, S].every((x) => Number.isFinite(x) && x > 0) && b > a && b < h)) throw new RangeError('inputs out of range');
  const I = (100 * (b - a)) / h; return { I, D: 10 * I * H, x: H - S / (10 * I) };
}
