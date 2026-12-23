// Concrete cantilever wall with level dry backfill and a uniform load on it; Rankine, no push at the toe side.
//   H  height from the bottom of the base, m;  B  width of the base, m;  a  toe in front of the stem, m;  g  unit weight of the soil, kN/m^3;  phi  friction angle, degrees;  q  load on the backfill, kPa;  mu  friction under the base
//   Stem 0.4 m and base 0.5 m thick, concrete 24 kN/m^3.
// Pure function. Pa, push on the plane through the heel, kN/m;  OM, RM, about the toe;  FSo;  W;  FSs.
export function cantileverWall({ H, B, a, g, phi, q, mu }) {
  if (!([H, B, a, g, phi, q, mu].every((x) => Number.isFinite(x) && x > 0) && B > a + 0.4 && H > 0.5 && phi < 90)) throw new RangeError('inputs out of range');
  const Ka = Math.tan(((45 - phi / 2) * Math.PI) / 180) ** 2; const P1 = (Ka * g * H * H) / 2; const P2 = Ka * q * H; const Pa = P1 + P2; const OM = (P1 * H) / 3 + (P2 * H) / 2;
  const heel = B - a - 0.4; const Ws = 9.6 * (H - 0.5); const Wb = 12 * B; const We = heel * g * (H - 0.5); const RM = Ws * (a + 0.2) + (Wb * B) / 2 + We * (B - heel / 2); const W = Ws + Wb + We;
  return { Ka, P1, P2, Pa, OM, heel, Ws, Wb, We, RM, FSo: RM / OM, W, FSs: (mu * W) / Pa };
}
