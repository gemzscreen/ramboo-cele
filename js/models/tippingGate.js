// Upright gate on a level shaft below its middle. It turns by itself once the center of pressure rises to the shaft.
//   h, b  height and width, m;  a  shaft above the bottom edge, m;  d  a depth of water above the top edge, m
// Pure function. c, center of pressure above the bottom edge at the depth d, m;  y, depth above the top edge at which the gate turns, m;  F, force then, kN.
export function tippingGate({ h, b, a, d }) {
  if (!([h, b, a, d].every((x) => Number.isFinite(x) && x > 0) && a > h / 3 && a < h / 2)) throw new RangeError('inputs out of range');
  const at = (z) => h / 2 - (h * h) / (12 * (z + h / 2)); const m = (h * h) / (12 * (h / 2 - a)); return { c: at(d), m, y: m - h / 2, F: 9.81 * m * b * h };
}
