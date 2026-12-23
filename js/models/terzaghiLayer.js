// Consolidation of a clay layer with time: Terzaghi's theory, uniform initial
// excess pore pressure.
//   cv  m^2/year;  H  layer thickness, m;  t  years;  drains  1 (top only) or 2 (top and bottom)
// Pure function. U is the average degree of consolidation, percent;
// ratio(z) is the excess pressure left at depth z below the top, as a part of its first value.
const TERMS = 60;
export function terzaghiLayer({ cv, H, t, drains }) {
  if (![cv, H, t].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('cv, H and t must be positive');
  if (drains !== 1 && drains !== 2) throw new RangeError('drains must be 1 or 2');
  const path = H / drains;
  const degree = (T) => {
    let left = 0;
    for (let m = 0; m < TERMS; m++) { const M = (Math.PI * (2 * m + 1)) / 2; left += (2 / (M * M)) * Math.exp(-M * M * T); }
    return 100 * (1 - left);
  };
  const T = (cv * t) / (path * path);
  const ratio = (z) => {
    let u = 0;
    for (let m = 0; m < TERMS; m++) { const M = (Math.PI * (2 * m + 1)) / 2; u += (2 / M) * Math.sin((M * z) / path) * Math.exp(-M * M * T); }
    return Math.max(0, Math.min(1, u));
  };
  return { path, T, U: degree(T), at: (years) => degree((cv * years) / (path * path)), ratio, t90: (0.848 * path * path) / cv };
}
