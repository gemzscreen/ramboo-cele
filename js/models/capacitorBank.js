// Capacitors that raise the power factor of a load.
//   P  kW;  c1, c2  power factor before and after, both lagging
// Pure function. Q1, Q2, reactive power before and after, Qc, capacitors, kVAr;  S1, S2, kVA.
export function capacitorBank({ P, c1, c2 }) {
  if (!([P, c1, c2].every((x) => Number.isFinite(x) && x > 0) && c1 < c2 && c2 <= 1)) throw new RangeError('inputs out of range');
  const Q1 = P * Math.tan(Math.acos(c1)); const Q2 = P * Math.tan(Math.acos(c2)); return { Q1, Q2, Qc: Q1 - Q2, S1: P / c1, S2: P / c2 };
}
