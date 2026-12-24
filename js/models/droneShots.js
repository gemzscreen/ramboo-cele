// Time between two photos of a survey drone.
//   H  height, m;  w  sensor along the flight, f  focal length, mm;  p  overlap, %;  V  speed, m/s
// Pure function. G, ground along the flight, B, move between photos, m;  t, s.
export function droneShots({ H, w, f, p, V }) {
  if (!([H, w, f, p, V].every((x) => Number.isFinite(x) && x > 0) && p < 100)) throw new RangeError('inputs out of range');
  const G = (w * H) / f; const B = G * (1 - p / 100); return { G, B, t: B / V };
}
