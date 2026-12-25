// Square footing at the ground above sand and two clay layers, 2:1 spread, settlement by m_v at the middle of each layer.
//   P  load, kN;  B  side of the footing, t  sand, a  upper clay, b  lower clay, m;  m, n  volume compressibility of the upper and the lower clay, 10^-3 m^2/kN
// Pure function. p, q, added pressure in the middle of the two clays, kPa;  s, settlement of the upper clay, S, whole settlement, mm.
export function twoClays({ P, B, t, a, b, m, n }) {
  if (!([P, B, t, a, b, m, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const p = P / (B + t + a / 2) ** 2; const q = P / (B + t + a + b / 2) ** 2; const s = m * a * p; return { p, q, s, S: s + n * b * q };
}
