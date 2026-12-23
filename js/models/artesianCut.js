// Open cut in clay over sand with water under artesian pressure.
//   H  clay thickness, m;  gsat  saturated unit weight of the clay, kN/m^3
//   hw  height to which water rises above the top of the sand, m;  D  depth of the cut, m
// Pure function. Stresses at the top of the sand, kPa; Dmax is the depth at which the clay is about to heave.
export function artesianCut({ H, gsat, hw, D }) {
  if (![H, gsat, hw, D].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const u = 9.81 * hw; const total = gsat * H; const Dmax = H - u / gsat;
  if (!(D < H && Dmax > 0)) throw new RangeError('the cut must end in stable clay');
  return { u, total, effective: total - u, FS: (gsat * (H - D)) / u, Dmax };
}
