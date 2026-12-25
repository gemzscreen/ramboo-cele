// Compression test of a concrete cylinder with a steady rate of stress.
//   D  diameter, mm;  s  rate of stress, MPa/s;  f  strength, MPa;  C  capacity of the machine, kN
// Pure function. A, section, mm^2;  r, load rate, kN/s;  t, time to the break, s;  F, strength at 80% of the capacity, MPa.
export function cylinderLoading({ D, s, f, C }) {
  if (!([D, s, f, C].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = (Math.PI * D * D) / 4; return { A, r: (s * A) / 1000, t: f / s, F: (800 * C) / A };
}
