// Solid ball released from rest, rolling down a slope without slipping.
//   s  distance along the slope, m;  th  slope, degrees
// Pure function. h, drop in m;  v = sqrt(10 g h/7), m/s.
export function rollingBall({ s, th }) {
  if (!([s, th].every((x) => Number.isFinite(x) && x > 0) && th < 90)) throw new RangeError('inputs out of range');
  const h = s * Math.sin((th * Math.PI) / 180); return { h, v: Math.sqrt((10 * 9.81 * h) / 7), slide: Math.sqrt(2 * 9.81 * h) };
}
