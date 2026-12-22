// Fine aggregate for one cubic metre of concrete by absolute volume.
//   C  cement (kg)   wc  water-cement ratio   G  coarse aggregate (kg)   air  percent
//   sgC, sgG, sgF  specific gravities of cement, coarse and fine aggregate
// Pure function. Volumes in m3, masses in kg; water at 1000 kg/m3.
export function mixAbsoluteVolume({ C, wc, G, air, sgC, sgG, sgF }) {
  if (![C, wc, G, sgC, sgG, sgF].every((x) => Number.isFinite(x) && x > 0) || !(air >= 0 && air < 100)) throw new RangeError('invalid mix input');
  const water = C * wc;
  const vC = C / (1000 * sgC); const vW = water / 1000; const vG = G / (1000 * sgG); const vA = air / 100;
  const vF = 1 - vC - vW - vG - vA;
  if (vF <= 0) throw new RangeError('no room left for fine aggregate');
  return { water, vC, vW, vG, vA, vF, F: vF * 1000 * sgF };
}
