// Round bar fixed to a wall, with an arm at its free end that carries a load: bending and torsion at the wall.
//   d  diameter, mm;  a  bar, b  arm, mm;  P  load, kN
// Pure function. M, T, kN.m;  s, bending stress, t, torsion stress, MPa;  s1, s2, principal stresses, tm, largest shear stress, MPa.
export function crankedBar({ d, a, b, P }) {
  if (!([d, a, b, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const M = (P * a) / 1000; const T = (P * b) / 1000; const s = (32e6 * M) / (Math.PI * d ** 3); const t = (16e6 * T) / (Math.PI * d ** 3); const tm = Math.hypot(s / 2, t); return { M, T, s, t, s1: s / 2 + tm, s2: s / 2 - tm, tm };
}
