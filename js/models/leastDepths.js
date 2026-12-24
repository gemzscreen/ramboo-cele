// Least depth of beams when deflections are not computed (NSCP 2015, Section 409.3.1).
//   L  span, c  balcony beam, m;  fy  MPa;  wc  density of the light concrete, kg/m^3
// Pure function. k, factor for the steel;  h1, end span, h2, cantilever, mm;  j, factor for light concrete;  h3, inner span with it, mm.
export function leastDepths({ L, c, fy, wc }) {
  if (!([L, c, fy, wc].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const k = 0.4 + fy / 700; const j = Math.max(1.65 - 0.0003 * wc, 1.09); return { k, j, h1: (1000 * L * k) / 18.5, h2: (1000 * c * k) / 8, h3: (1000 * L * k * j) / 21 };
}
