// Cut in uniform saturated clay by Taylor's stability number m = c/(y H), friction angle zero.
//   H  height, m;  c  undrained strength, kPa;  y  saturated unit weight, kN/m^3;  m  stability number of the slope
// Pure function. Hc, critical height, m;  FS;  FSw, with the water outside level with the top.
export function stabilityNumberCut({ H, c, y, m }) {
  if (!([H, c, y, m].every((x) => Number.isFinite(x) && x > 0) && y > 9.81)) throw new RangeError('inputs out of range');
  return { Hc: c / (m * y), FS: c / (m * y * H), FSw: c / (m * (y - 9.81) * H) };
}
