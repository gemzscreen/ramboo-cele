// Water turned through 90 degrees by a level bend that also narrows. No losses.
//   D1, D2  inlet and outlet diameter, mm;  Q  discharge, L/s;  p1  inlet pressure, kPa gauge
// Pure function. V1, V2, m/s;  p2, kPa;  Fx, force of the water on the bend along the inflow and Fy, against the outflow, R, their resultant, kN.
export function reducingBend({ D1, D2, Q, p1 }) {
  if (!([D1, D2, Q, p1].every((x) => Number.isFinite(x) && x > 0) && D2 < D1)) throw new RangeError('inputs out of range');
  const A1 = (Math.PI * D1 * D1) / 4e6; const A2 = (Math.PI * D2 * D2) / 4e6; const V1 = Q / 1000 / A1; const V2 = Q / 1000 / A2; const p2 = p1 + (V1 * V1 - V2 * V2) / 2; if (p2 <= 0) throw new RangeError('no pressure left at the outlet');
  const Fx = p1 * A1 + (Q * V1) / 1000; const Fy = p2 * A2 + (Q * V2) / 1000; return { A1, A2, V1, V2, p2, Fx, Fy, R: Math.hypot(Fx, Fy) };
}
