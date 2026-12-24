// Entry of a roundabout with one lane: capacity 1130 e^(-0.0010 vc).
//   vc  flow that passes in front of the entry, ve  flow that wants to enter, vehicles per hour
// Pure function. c, capacity of the entry, vehicles per hour;  x, degree of saturation;  vm, largest passing flow for x = 0.85.
export function roundabout({ vc, ve }) {
  if (!([vc, ve].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const c = 1130 * Math.exp(-0.001 * vc); return { c, x: ve / c, vm: 1000 * Math.log((1130 * 0.85) / ve) };
}
