// Continuous beam over two spans, simple end supports, uniform load on each span, constant EI.
//   L1, L2  spans, m;  w1, w2  loads, kN/m
// Pure function (three-moment equation). MB is the hogging moment at the middle support, kN.m;
// reactions in kN; v(x) and m(x) along the beam from the left end, sagging positive; peak1, peak2 the
// largest sagging moments of the spans and x1, x2 their distances from the left end.
export function twoSpanBeam({ L1, L2, w1, w2 }) {
  if (![L1, L2, w1, w2].every((x) => Number.isFinite(x) && x >= 0) || !(L1 > 0 && L2 > 0)) throw new RangeError('spans must be positive and loads not negative');
  const MB = (w1 * L1 ** 3 + w2 * L2 ** 3) / (8 * (L1 + L2));
  const RA = (w1 * L1) / 2 - MB / L1; const RC = (w2 * L2) / 2 - MB / L2; const L = L1 + L2;
  const v = (x) => (x <= L1 ? RA - w1 * x : w2 * (L - x) - RC);
  const m = (x) => (x <= L1 ? RA * x - (w1 * x * x) / 2 : RC * (L - x) - (w2 * (L - x) ** 2) / 2);
  const peak = (R, w) => (R > 0 ? { at: R / w, M: (R * R) / (2 * w) } : { at: 0, M: 0 });
  const p1 = peak(RA, w1); const p2 = peak(RC, w2);
  return { L, MB, RA, RC, RB: w1 * L1 + w2 * L2 - RA - RC, vLeft: v(L1), vRight: w2 * L2 - RC, peak1: p1.M, x1: p1.at, peak2: p2.M, x2: L - p2.at, v, m };
}
