// Straight steel pipe between two stiff walls that gets warmer. E = 200 GPa, 11.7 x 10^-6 per degree. Its ends can turn.
//   L  length, m;  T  rise of temperature, degrees C;  g  gap at the end, mm;  A  steel area, mm^2;  i  radius of gyration, mm
// Pure function. d, free growth, mm;  Tc, rise that closes the gap, degrees;  s0, stress if the pipe stays straight, sb, stress at which it bows (Euler), s, stress reached, MPa;  P, push on each wall, kN;  bows.
export function hotPipe({ L, T, g, A, i }) {
  if (!([L, T, g, A, i].every((x) => Number.isFinite(x) && x >= 0) && L > 0 && A > 0 && i > 0)) throw new RangeError('inputs out of range');
  const d = 0.0117 * L * T; const s0 = (200 * Math.max(0, d - g)) / L; const sb = (Math.PI ** 2 * 200000 * i * i) / (1e6 * L * L); const s = Math.min(s0, sb);
  return { d, Tc: g / (0.0117 * L), s0, sb, s, P: (s * A) / 1000, bows: s0 >= sb };
}
