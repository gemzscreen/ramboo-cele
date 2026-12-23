// Battery with internal resistance from two readings under load.
//   V1, I1  first reading, V2, I2  second, volts and A
// Pure function. r, ohm;  E, electromotive force, V;  Is, short-circuit current, A.
export function batteryResistance({ V1, I1, V2, I2 }) {
  if (!([V1, V2, I1, I2].every((x) => Number.isFinite(x) && x > 0) && I2 > I1 && V1 > V2)) throw new RangeError('inputs out of range');
  const r = (V1 - V2) / (I2 - I1); return { r, E: V1 + I1 * r, Is: (V1 + I1 * r) / r };
}
