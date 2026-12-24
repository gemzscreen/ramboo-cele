// Escape ramp for trucks: V^2 = 254 L (R + G).
//   V  km/h;  R  rolling resistance, G  upgrade, %
// Pure function. L  length, m;  h, height gained, m.
export function truckRamp({ V, R, G }) {
  if (!([V, R, G].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const L = (100 * V * V) / (254 * (R + G)); return { L, h: (L * G) / 100 };
}
