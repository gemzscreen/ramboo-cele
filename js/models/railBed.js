// Rail as a long beam on an elastic bed under one wheel. E = 200 GPa.
//   P  wheel, kN;  I  of the rail, 10^6 mm^4;  k  stiffness of the bed, N/mm per mm of rail;  s  spacing of the sleepers, mm
// Pure function. B, 1/mm;  M, moment under the wheel, kN m;  y, deflection, mm;  Q, load on the sleeper under the wheel, kN.
export function railBed({ P, I, k, s }) {
  if (!([P, I, k, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const B = (k / (4 * 200000 * I * 1e6)) ** 0.25; const y = (1000 * P * B) / (2 * k); return { B, M: P / (4000 * B), y, q: k * y, Q: (k * y * s) / 1000 };
}
