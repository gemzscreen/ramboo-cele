// Square footing with a vertical load and a horizontal push at ground level, all of its base in contact.
//   P  load, H  push, kN;  B  side, D  depth of the bottom, m;  u  friction factor;  22 kN/m^3 for footing and soil
// Pure function. G, weight of footing and soil, N, load on the soil, kN;  x, eccentricity, m;  S, safety against sliding;  q, largest pressure, kPa;  T, pull of a tie for a safety of 2, kN.
export function sidePushFooting({ P, H, B, D, u }) {
  if (!([P, H, B, D, u].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const G = 22 * B * B * D; const N = P + G; const x = (H * D) / N;
  if (!(x < B / 6)) throw new RangeError('part of the footing lifts');
  return { G, N, x, S: (u * N) / H, q: N / (B * B) + (6 * H * D) / B ** 3, T: H - (u * N) / 2 };
}
