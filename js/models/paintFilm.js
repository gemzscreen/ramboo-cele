// Paint for steel from the dry film.
//   A  m^2;  d  dry film, micrometres;  s  solids by volume, w  paint lost, %
// Pure function. dry, volume of the dry film, wet, on the steel, V, to buy, L;  t, wet film, micrometres.
export function paintFilm({ A, d, s, w }) {
  if (!([A, d, s, w].every((x) => Number.isFinite(x) && x > 0) && s <= 100 && w < 100)) throw new RangeError('inputs out of range');
  const dry = (A * d) / 1000; const wet = (100 * dry) / s; return { dry, wet, t: (100 * d) / s, V: (100 * wet) / (100 - w) };
}
