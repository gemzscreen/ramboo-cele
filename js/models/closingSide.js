// Closing side CA of a triangle ABC from two measured courses.
//   d1, b1  length and bearing angle of AB, N b1 E
//   d2, b2  length and bearing angle of BC, S b2 E     (angles in degrees)
// Pure function. Latitudes north positive, departures east positive.
export function closingSide({ d1, b1, d2, b2 }) {
  if (![d1, d2].every((x) => Number.isFinite(x) && x > 0) || ![b1, b2].every((x) => Number.isFinite(x) && x >= 0 && x <= 90)) throw new RangeError('invalid course');
  const rad = Math.PI / 180;
  const lat1 = d1 * Math.cos(b1 * rad); const dep1 = d1 * Math.sin(b1 * rad);
  const lat2 = -d2 * Math.cos(b2 * rad); const dep2 = d2 * Math.sin(b2 * rad);
  const lat = lat1 + lat2; const dep = dep1 + dep2;
  return { lat1, dep1, lat2, dep2, lat, dep, length: Math.hypot(lat, dep) };
}
