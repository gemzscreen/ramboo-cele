// Continuous beam ABC on three supports with two different spans, the same uniform load and the same section.
//   L1, L2  spans AB and BC, m;  w  load, kN/m
// Pure function. MB, size of the negative moment at B, kN.m;  RA, RB, RC, reactions, kN;  M, largest positive moment in AB, kN.m.
export function twoSpansUnequal({ L1, L2, w }) {
  if (!([L1, L2, w].every((x) => Number.isFinite(x) && x > 0) && L1 * L1 > (L1 ** 3 + L2 ** 3) / (4 * (L1 + L2)))) throw new RangeError('inputs out of range');
  const MB = (w * (L1 ** 3 + L2 ** 3)) / (8 * (L1 + L2)); const RA = (w * L1) / 2 - MB / L1; const RC = (w * L2) / 2 - MB / L2; return { MB, RA, RC, RB: w * (L1 + L2) - RA - RC, x: RA / w, M: (RA * RA) / (2 * w) };
}
