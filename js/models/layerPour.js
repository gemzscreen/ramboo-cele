// Mat poured in level layers, each covered before it sets.
//   L, B  mat, m;  t  layer, mm;  ts  time allowed, h;  V  one truck, m^3
// Pure function. Q, least rate of placing, m^3/h;  gap, longest time between trucks, minutes.
export function layerPour({ L, B, t, ts, V }) {
  if (!([L, B, t, ts, V].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Q = (L * B * t) / 1000 / ts; return { Q, gap: (60 * V) / Q };
}
