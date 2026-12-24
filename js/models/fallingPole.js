// Uniform pole that falls about its foot from the vertical, starting almost from rest.
//   L  m;  q  angle turned from the vertical, degrees;  g = 9.81
// Pure function. drop, fall of the center, m;  w, rad/s;  v, speed of the top, m/s.
export function fallingPole({ L, q }) {
  if (!([L, q].every((x) => Number.isFinite(x) && x > 0) && q <= 90)) throw new RangeError('inputs out of range');
  const drop = (L / 2) * (1 - Math.cos((q * Math.PI) / 180)); const w = Math.sqrt((2 * 9.81 * drop * 3) / (L * L)); return { drop, w, v: w * L };
}
