// Settlement of a rigid square footing on saturated clay.
//   q  net pressure, kPa;  B  width, m;  E  undrained modulus, MPa;  H  thickness of the clay, m;  ep  void ratio at the end of primary
//   Ca  secondary compression index;  t1, t2  end of primary and time wanted, years;  Sp  primary settlement, mm
// Immediate: qB(1 - 0.5^2)(0.82)/E. Pure function. Settlements in mm.
export function claySettlement({ q, B, E, H, ep, Ca, t1, t2, Sp }) {
  if (!([q, B, E, H, ep, Ca, t1, t2, Sp].every((x) => Number.isFinite(x) && x > 0) && t2 > t1)) throw new RangeError('inputs out of range');
  const Si = (q * B * 0.75 * 0.82) / E; const Ss = ((1000 * Ca * H) / (1 + ep)) * Math.log10(t2 / t1); return { Si, Ss, total: Si + Sp + Ss };
}
