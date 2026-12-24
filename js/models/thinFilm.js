// Round film of constant volume that spreads: r^2 h = constant.
//   r  radius, m;  h  thickness, mm;  s  speed of the edge, m/min
// Pure function. d, rate at which the film gets thinner, mm/min;  V, volume, L.
export function thinFilm({ r, h, s }) {
  if (!([r, h, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { d: (2 * h * s) / r, V: Math.PI * r * r * h };
}
