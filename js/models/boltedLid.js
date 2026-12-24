// Lid of a pressure tank held by tightened bolts: the bolts and the clamped parts share the load.
//   D  diameter of the seal, mm;  p  pressure, MPa;  n  bolts;  Fi  tightening force of a bolt, kN;  m  stiffness of the clamped parts over that of the bolt
// Pure function. P, load of the pressure on a bolt, Fb, force in a bolt under pressure, kN;  po, pressure that opens the joint, MPa.
export function boltedLid({ D, p, n, Fi, m }) {
  if (!([D, p, n, Fi, m].every((x) => Number.isFinite(x) && x > 0) && (p * Math.PI * D * D) / 4000 / n < Fi * (1 + 1 / m))) throw new RangeError('inputs out of range');
  const A = (Math.PI * D * D) / 4; const all = (p * A) / 1000; const P = all / n; const C = 1 / (1 + m); return { A, all, P, C, Fb: Fi + C * P, Fc: Fi - (1 - C) * P, Po: Fi / (1 - C), po: ((Fi / (1 - C)) * n * 1000) / A };
}
