// Two equal parallel fillet welds with the force at an angle to them (NSCP 2015, 510.2.4, LRFD). E70 electrodes: 485 MPa.
//   w  leg, mm;  q  angle between the force and the welds, degrees;  P  factored force, kN
// Pure function. b, design strength of 1 mm of weld along its axis, kN;  f, gain from the angle;  L, length of each weld, mm.
export function inclinedWeld({ w, q, P }) {
  if (!([w, q, P].every((x) => Number.isFinite(x) && x > 0) && q <= 90)) throw new RangeError('inputs out of range');
  const b = (0.75 * 0.6 * 485 * 0.707 * w) / 1000; const f = 1 + 0.5 * Math.sin((q * Math.PI) / 180) ** 1.5; return { b, f, L: P / (2 * b * f) };
}
