// Car on the crest of a hill.
//   R  radius of the crest, m;  s  share of its weight with which the car still presses on the road, percent
// Pure function. a, acceleration toward the center, m/s^2;  V, speed, km/h.
export function crestSpeed({ R, s }) {
  if (!([R, s].every((x) => Number.isFinite(x) && x > 0) && s < 100)) throw new RangeError('inputs out of range');
  const a = 9.81 * (1 - s / 100); return { a, V: 3.6 * Math.sqrt(a * R) };
}
