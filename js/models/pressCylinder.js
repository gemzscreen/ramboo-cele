// Oil squeezed by a piston in a stiff cylinder.
//   d  diameter, mm;  L  length of the oil column, m;  F  force on the piston, kN;  K  bulk modulus, GPa;  s  specific gravity of the oil
// Pure function. p, pressure, MPa;  x, travel of the piston, mm;  c, speed of a pressure wave in the oil, m/s.
export function pressCylinder({ d, L, F, K, s }) {
  if (!([d, L, F, K, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const p = (4000 * F) / (Math.PI * d * d); return { p, x: (p * L) / K, c: Math.sqrt((K * 1e9) / (1000 * s)) };
}
