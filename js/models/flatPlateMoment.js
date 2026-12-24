// Interior panel of a flat plate by the direct design method (NSCP 2015, Section 408.10).
//   l1  span in the direction of the moments, l2  span across, m;  c  square column, mm;  D, L  service loads, kPa
// Pure function. Mo, total static moment, Mn, negative moment of the column strip, kN m;  mp, positive moment of the middle strips, kN m per m.
export function flatPlateMoment({ l1, l2, c, D, L }) {
  if (!([l1, l2, c, D, L].every((x) => Number.isFinite(x) && x > 0) && l1 - c / 1000 >= 0.65 * l1)) throw new RangeError('inputs out of range');
  const qu = 1.2 * D + 1.6 * L; const ln = l1 - c / 1000; const Mo = (qu * l2 * ln * ln) / 8; const cs = 0.5 * Math.min(l1, l2); return { qu, ln, Mo, cs, ms: l2 - cs, Mn: 0.65 * 0.75 * Mo, mp: (0.35 * 0.4 * Mo) / (l2 - cs) };
}
