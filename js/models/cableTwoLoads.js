// Weightless cable between two supports at one level, with two loads.
//   a, b, c  level distances: left support to load 1, load 1 to load 2, load 2 to right support, m;  P1, P2  loads, kN;  y1  sag at load 1, m
// Pure function. RA, RD, upright reactions;  H, level pull, kN;  y2, sag at load 2, m;  TA, TD, pulls at the supports;  Tmax, kN.
export function cableTwoLoads({ a, b, c, P1, P2, y1 }) {
  if (!([a, b, c, P1, P2, y1].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const RA = (P1 * (b + c) + P2 * c) / (a + b + c); const RD = P1 + P2 - RA; const H = (RA * a) / y1; const TA = Math.hypot(RA, H); const TD = Math.hypot(RD, H);
  return { RA, RD, H, y2: (RD * c) / H, TA, TD, Tmax: Math.max(TA, TD) };
}
