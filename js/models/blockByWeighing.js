// Hollow concrete block weighed three ways and then crushed. Gross 390 by 140 mm, 190 mm high.
//   Wd, Ws, Wi  mass dry, soaked, and soaked and hung in water, kg;  P  largest load, kN
// Pure function. Vn, net volume, 10^-3 m^3;  ab, absorption, kg/m^3;  abp, percent;  An, average net area, 10^3 mm^2;  part, percent of the gross area;  sn, sg, stress on net and gross area, MPa;  rho, dry density, kg/m^3.
export function blockByWeighing({ Wd, Ws, Wi, P }) {
  if (!([Wd, Ws, Wi, P].every((x) => Number.isFinite(x) && x > 0) && Ws > Wd && Wd > Wi)) throw new RangeError('inputs out of range');
  const Vn = Ws - Wi; const An = (1000 * Vn) / 190; return { Vn, ab: (1000 * (Ws - Wd)) / Vn, abp: (100 * (Ws - Wd)) / Wd, An, part: (100 * An) / 54.6, sn: P / An, sg: P / 54.6, rho: (1000 * Wd) / Vn };
}
