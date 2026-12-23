// Thin rectangular steel tube in torsion, G = 77 GPa.
//   b, h  sides to the middle of the wall, mm;  t  wall, mm;  T  torque, kN.m;  L  length, m
// Pure function. A, area inside the middle line, mm^2;  q, shear flow, N/mm;  tau, MPa;  twist, degrees;  tauR, stress in a round tube with the same wall and length of wall, MPa.
export function boxTube({ b, h, t, T, L }) {
  if (!([b, h, t, T, L].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = b * h; const q = (1e6 * T) / (2 * A); return { A, q, tau: q / t, tauR: (1e6 * T * Math.PI) / (2 * (b + h) ** 2 * t), twist: (((1e9 * T * L * 2 * (b + h)) / (4 * A * A * 77000 * t)) * 180) / Math.PI };
}
