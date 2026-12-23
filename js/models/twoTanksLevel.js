// Two open tanks with upright walls and a hole under water between them.
//   A1, A2  plan areas, m^2;  H  first difference of level, m;  d  hole, mm;  C  discharge coefficient
// Pure function. a, m^2;  Q, first flow, L/s;  drop, of the higher tank until the levels are equal, m;  t, time for that, minutes;  half, time until the difference is halved, minutes.
export function twoTanksLevel({ A1, A2, H, d, C }) {
  if (!([A1, A2, H, d, C].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const a = (Math.PI * (d / 1000) ** 2) / 4; const w = C * a * Math.sqrt(19.62); const t = (2 * A1 * A2 * Math.sqrt(H)) / ((A1 + A2) * w * 60); return { a, Q: 1000 * w * Math.sqrt(H), drop: (H * A2) / (A1 + A2), t, half: t * (1 - Math.SQRT1_2) };
}
