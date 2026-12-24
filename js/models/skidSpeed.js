// Speed at the start of a skid that ends in a crash.
//   s  skid marks, m;  f  friction;  G  grade, percent, up positive;  V  speed at the crash, km/h
// Pure function. lost, 254 s (f + G/100);  U, speed at the start, km/h;  stop, speed if the skid had ended in a stop.
export function skidSpeed({ s, f, G, V }) {
  if (!([s, f].every((x) => Number.isFinite(x) && x > 0) && V >= 0 && f + G / 100 > 0)) throw new RangeError('inputs out of range');
  const lost = 254 * s * (f + G / 100); return { lost, U: Math.sqrt(V * V + lost), stop: Math.sqrt(lost) };
}
