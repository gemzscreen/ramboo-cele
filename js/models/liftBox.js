// Recommended weight for lifting by hand (NIOSH 1991), straight in front of the body, rare lifts, good handles.
//   H  distance of the hands from the ankles, V  height of the hands at the start, D  height of the lift, cm
// Pure function. a, b, c, the three factors;  R, recommended mass, kg.
export function liftBox({ H, V, D }) {
  if (!([H, V, D].every((x) => Number.isFinite(x) && x > 0) && H >= 25 && D >= 25)) throw new RangeError('inputs out of range');
  const a = 25 / H; const b = 1 - 0.003 * Math.abs(V - 75); const c = 0.82 + 4.5 / D; return { a, b, c, R: 23 * a * b * c };
}
