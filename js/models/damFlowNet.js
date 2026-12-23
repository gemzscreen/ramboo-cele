// Flow net under a concrete dam on sand, no water standing above the ground downstream.
//   H  head, m;  k  10^-3 mm/s;  nf, nd  channels and drops;  a, b  drops used at the heel and at the toe;  D  depth of the base below the downstream water level, m;  B  base, m
// Pure function. q  m^3 a day for each meter;  uh, ut  pressure under heel and toe, kPa;  U  uplift with a straight variation, kN/m.
export function damFlowNet({ H, k, nf, nd, a, b, D, B }) {
  if (!([H, k, nf, nd, a, b, D, B].every((x) => Number.isFinite(x) && x > 0) && a < b && b < nd)) throw new RangeError('inputs out of range');
  const h1 = H * (1 - a / nd); const h2 = H * (1 - b / nd); const uh = 9.81 * (h1 + D); const ut = 9.81 * (h2 + D); return { q: (k * 1e-6 * H * nf * 86400) / nd, h1, h2, uh, ut, U: ((uh + ut) * B) / 2 };
}
