// Posts below the forms of a slab: fresh concrete 25 kN/m^3, forms 0.5 kPa, workers and equipment 2.4 kPa.
//   t  slab, mm;  a  distance of the posts one way, m;  N  allowed load of a post, kN
// Pure function. w, load, kPa;  b, largest distance the other way, m.
export function shorePosts({ t, a, N }) {
  if (!([t, a, N].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const w = (25 * t) / 1000 + 2.9; return { w, b: N / (w * a) };
}
