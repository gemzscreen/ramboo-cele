// Field vane test in soft clay, vane twice as high as it is wide.
//   d  diameter, mm;  T, Tr  torque at failure, undisturbed and remolded, N.m;  PI  plasticity index
// Pure function. su, uniform shear on the side and both ends, kPa;  design, su times Bjerrum's factor 1.7 - 0.54 log PI (at most 1).
export function vaneShear({ d, T, Tr, PI }) {
  if (!([d, T, Tr, PI].every((x) => Number.isFinite(x) && x > 0) && Tr <= T)) throw new RangeError('inputs out of range');
  const D = d / 1000; const h = 2 * D; const K = Math.PI * ((D * D * h) / 2 + D ** 3 / 6); const su = T / K / 1000; const mu = Math.min(1, 1.7 - 0.54 * Math.log10(PI));
  return { h, K, su, sensitivity: T / Tr, mu, design: mu * su };
}
