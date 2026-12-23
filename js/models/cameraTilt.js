// Camera on the ground that follows a hoist which rises straight up.
//   d  distance from the foot of the hoist, m;  v  speed of the hoist, m/s;  h  its height now, m
// Pure function. th, angle of the camera, degrees;  w, its rate, degrees per second;  s, rate at which the line of sight gets longer, m/s.
export function cameraTilt({ d, v, h }) {
  if (!([d, v].every((x) => Number.isFinite(x) && x > 0) && h >= 0)) throw new RangeError('inputs out of range');
  const R = d * d + h * h; return { R, th: (Math.atan(h / d) * 180) / Math.PI, w: (((v * d) / R) * 180) / Math.PI, s: (v * h) / Math.sqrt(R) };
}
