// Strongest rectangular beam sawn from a round log: b d^2 is largest.
//   D  diameter, mm;  F  allowable bending stress, MPa
// Pure function. b, d, mm;  S, section modulus, mm^3;  M, moment, kN m.
export function beamFromLog({ D, F }) {
  if (!([D, F].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const b = D / Math.sqrt(3); const d = D * Math.sqrt(2 / 3); const S = (b * d * d) / 6; return { b, d, S, M: (F * S) / 1e6 };
}
