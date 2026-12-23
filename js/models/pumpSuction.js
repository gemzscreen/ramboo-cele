// Suction side of a pump above a sump that is open to the air, atmosphere 101.3 kPa.
//   z  pump above the water, m;  hf  losses in the suction pipe, m;  V  speed in it, m/s;  pv  vapor pressure, kPa absolute;  N  net positive suction head that the pump requires, m
// Pure function. p, gauge pressure at the pump inlet, kPa, and vac, its size;  Na, net positive suction head available, m;  zmax, greatest height of the pump, m;  hv, m.
export function pumpSuction({ z, hf, V, pv, N }) {
  if (!([z, hf, V, pv, N].every((x) => Number.isFinite(x) && x > 0) && pv < 101.3)) throw new RangeError('inputs out of range');
  const hv = (V * V) / 19.62; const top = (101.3 - pv) / 9.81; return { hv, p: -9.81 * (z + hf + hv), vac: 9.81 * (z + hf + hv), top, Na: top - z - hf, zmax: top - hf - N };
}
