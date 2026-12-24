// Work in the heat: wet bulb globe temperature (WBGT) in the sun and minutes of work in each hour.
//   w  natural wet bulb, g  globe, a  air, all at the work, degrees C;  R  WBGT of the rest area;  L  limit of the hourly mean
// Pure function. B, WBGT at the work;  t, minutes of work in an hour.
export function heatShift({ w, g, a, R, L }) {
  if (!([w, g, a, R, L].every((x) => Number.isFinite(x) && x > 0) && R < L)) throw new RangeError('inputs out of range');
  const B = 0.7 * w + 0.2 * g + 0.1 * a; if (B <= L) throw new RangeError('no rest is needed'); return { B, t: (60 * (L - R)) / (B - R) };
}
