// Bars that stop in a simple beam with an even factored load.
//   L  span, m;  w  factored load, kN/m;  R  design strength of the bars that go through, kN m;  d  effective depth, q  diameter of the bars, mm
// Pure function. M, factored moment, kN m;  z, cutoff point from the middle, x, from the support, l, length of the bars, m.
export function barCut({ L, w, R, d, q }) {
  if (!([L, w, R, d, q].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const M = (w * L * L) / 8;
  if (!(R < M)) throw new RangeError('no bars stop');
  const z = Math.sqrt((2 * (M - R)) / w); return { M, z, x: L / 2 - z, l: 2 * (z + Math.max(d, 12 * q) / 1000) };
}
