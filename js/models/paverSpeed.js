// Paver that takes all asphalt of a plant.
//   Q  plant, t/h;  w  width, m;  t  compacted layer, mm;  r  density, t/m^3
// Pure function. v, speed that uses up the asphalt, m/min;  T, hours for 1 km.
export function paverSpeed({ Q, w, t, r }) {
  if (!([Q, w, t, r].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const v = (1000 * Q) / (60 * w * t * r); return { v, T: 1000 / (60 * v) };
}
