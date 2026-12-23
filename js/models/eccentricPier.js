// Short rectangular pier with a vertical load off both axes; the pier's own weight is left out.
//   b, h  sides, mm;  P  load, kN;  ex, ey  offsets along b and h, mm
// Pure function. most, least, corner stresses in MPa, compression positive;  exMax, offset along b with zero stress at a corner, mm.
export function eccentricPier({ b, h, P, ex, ey }) {
  if (!([b, h, P, ex, ey].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const avg = (1000 * P) / (b * h); const kx = (6 * ex) / b; const ky = (6 * ey) / h; return { avg, kx, ky, most: avg * (1 + kx + ky), least: avg * (1 - kx - ky), exMax: (b / 6) * (1 - ky) };
}
