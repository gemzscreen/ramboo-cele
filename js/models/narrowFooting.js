// Rectangular footing beside a limit that fixes its width, square column at the center.
//   D, Lv  dead and live load, kN;  q  net allowable pressure, kPa;  B  width, Lf  length as built, c  column, m;  As  bars in the short direction, mm^2 in all
// Pure function. Lmin, least length, m;  qu, factored pressure, kPa;  Mu, moment in the long direction at the column face, kN.m;  beta;  g, share in the middle band;  Ab, bars in the band, mm^2.
export function narrowFooting({ D, Lv, q, B, Lf, c, As }) {
  if (!([D, Lv, q, B, Lf, c, As].every((x) => Number.isFinite(x) && x > 0) && Lf >= B)) throw new RangeError('inputs out of range');
  const qu = (1.2 * D + 1.6 * Lv) / (B * Lf); const beta = Lf / B; const g = 2 / (beta + 1); return { Lmin: (D + Lv) / (q * B), qu, Mu: (qu * B * ((Lf - c) / 2) ** 2) / 2, beta, g, Ab: g * As };
}
