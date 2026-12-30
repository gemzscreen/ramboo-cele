// Fresh concrete in a steel casing that is pulled out of the ground.
//   d, D  inside and outside diameter of the casing, mm;  h  height of the concrete in the casing, m
// Pure function. H, height after the casing is out, m;  s, drop of the concrete, mm.
export function casingPull({ d, D, h }) {
  if (!([d, D, h].every((x) => Number.isFinite(x) && x > 0) && d < D)) throw new RangeError('inputs out of range');
  const H = h * (d / D) ** 2; return { H, s: 1000 * (h - H) };
}
