// Clay with coarse sand in it: the limits are measured on the fine part, the water content on the whole sample. The coarse sand holds no water.
//   w  water content of the whole, percent;  C  coarse sand, percent of the dry mass;  LL, PL  limits, percent
// Pure function. f, water content of the fine part, percent;  LI, liquidity index;  w0, water content of the whole when the fine part is at its plastic limit, percent.
export function finePartLimits({ w, C, LL, PL }) {
  if (!([w, C, LL, PL].every((x) => Number.isFinite(x) && x > 0) && C < 100 && PL < LL)) throw new RangeError('inputs out of range');
  const f = (100 * w) / (100 - C); return { f, PI: LL - PL, LI: (f - PL) / (LL - PL), w0: (PL * (100 - C)) / 100 };
}
