// Concrete dam (24 kN/m^3) whose upstream face slopes: 1 m of its length, no uplift, no tailwater.
//   H  height, h  water depth, t  top width, a  base of the upstream slope, c  base of the downstream slope, m;  mu  friction
// Pure function. B, m;  W1, W2, W3, upstream, middle and downstream parts, Wv, water on the slope, F, kN;  RM, OM about the toe, kN.m;  over, slide.
export function slopedFaceDam({ H, h, t, a, c, mu }) {
  if (!([H, h, t, a, c, mu].every((x) => Number.isFinite(x) && x > 0) && h <= H)) throw new RangeError('inputs out of range');
  const B = a + t + c; const W1 = 12 * a * H; const W2 = 24 * t * H; const W3 = 12 * c * H; const top = (a * h) / H; const Wv = (9.81 * h * top) / 2; const F = (9.81 * h * h) / 2; const RM = W1 * (B - (2 * a) / 3) + W2 * (c + t / 2) + (W3 * 2 * c) / 3 + Wv * (B - top / 3); const OM = (F * h) / 3; const N = W1 + W2 + W3 + Wv; return { B, W1, W2, W3, W: W1 + W2 + W3, top, Wv, F, RM, OM, N, over: RM / OM, slide: (mu * N) / F };
}
