// Clay core with full voids that loses water and gets smaller.
//   w0, w1  water content before and after, p  loss of volume, percent;  G  specific gravity of the grains
// Pure function. e0, e1, void ratios;  S1, degree of saturation after, percent;  g1, unit weight after, kN/m^3.
export function dryingCore({ w0, w1, p, G }) {
  if (!([w0, w1, p, G].every((x) => Number.isFinite(x) && x > 0) && w1 < w0 && p < 100)) throw new RangeError('inputs out of range');
  const e0 = (w0 * G) / 100; const e1 = (1 + e0) * (1 - p / 100) - 1; if (!(e1 > 0)) throw new RangeError('no voids left'); const S1 = (w1 * G) / e1; if (S1 > 100 + 1e-9) throw new RangeError('more water than voids'); return { e0, e1, S1, g1: (9.81 * G * (1 + w1 / 100)) / (1 + e1) };
}
