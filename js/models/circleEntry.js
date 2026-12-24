// Entry of a roundabout with one lane: capacity 1130 e^(-0.0010 vc), mean delay for a peak of 15 minutes (HCM 2010).
//   vc  flow in the circle, ve  entering flow, vehicles per hour
// Pure function. c, capacity, vehicles per hour;  x, degree of saturation;  d, delay, s;  vm, flow in the circle for x = 0.85 (negative: never).
export function circleEntry({ vc, ve }) {
  if (![vc, ve].every((x) => Number.isFinite(x) && x >= 0)) throw new RangeError('inputs out of range');
  const c = 1130 * Math.exp(-0.001 * vc); const x = ve / c; return { c, x, d: 3600 / c + 225 * (x - 1 + Math.sqrt((x - 1) ** 2 + ((3600 / c) * x) / 112.5)) + 5 * Math.min(x, 1), vm: ve > 0 ? 1000 * Math.log(960.5 / ve) : Infinity };
}
