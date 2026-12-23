// Two equal sling legs lifting a load.
//   W  load (kN)   th  angle of each leg with the horizontal (degrees)   SF  safety factor
// Pure function. T is the tension in a leg, B the breaking strength it needs.
export function slingLeg({ W, th, SF }) {
  if (![W, th, SF].every((x) => Number.isFinite(x) && x > 0) || th > 90) throw new RangeError('invalid input');
  const T = W / (2 * Math.sin((th * Math.PI) / 180));
  return { T, B: SF * T };
}
