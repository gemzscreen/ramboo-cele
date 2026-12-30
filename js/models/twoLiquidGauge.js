// Gauge for small gas pressures: two wells with a light liquid, joined by a tube with a heavy liquid. Weight of the gas neglected.
//   h  reading, mm;  p, q  densities of the light and heavy liquid, kg/m^3;  D, d  diameters of wells and tube, mm
// Pure function. k, area ratio;  y, difference of the levels in the wells, mm;  P, difference of pressure, Pa;  H, the same in mm of water.
export function twoLiquidGauge({ h, p, q, D, d }) {
  if (!([h, p, q, D, d].every((x) => Number.isFinite(x) && x > 0) && q > p && d < D)) throw new RangeError('inputs out of range');
  const k = (d / D) ** 2; const P = (9.81 * h * (q - p * (1 - k))) / 1000; return { k, y: h * k, P, H: P / 9.81 };
}
