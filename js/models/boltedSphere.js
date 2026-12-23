// Thin steel sphere of two bolted halves under inside pressure. E = 200 GPa, Poisson's ratio 0.30.
//   D  inside diameter, m;  t  wall, mm;  p  pressure, MPa;  n  bolts
// Pure function. s, stress in the wall, MPa;  F, force that parts the halves, kN;  Fb, for each bolt, kN;  dD, growth of the diameter, mm.
export function boltedSphere({ D, t, p, n }) {
  if (!([D, t, p, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const s = (1000 * p * D) / (4 * t); const F = (1000 * p * Math.PI * D * D) / 4; return { s, F, Fb: F / n, dD: ((s * 0.7) / 200000) * 1000 * D };
}
