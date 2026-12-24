// Patrol car that starts from rest some time after a speeding car has passed it, with a steady pickup.
//   V  speeding car, km/h;  w  wait, s;  a  pickup of the patrol car, m/s^2
// Pure function. v, m/s;  same, time from the start of the patrol car to equal speeds, s;  gap, largest distance between them, m;  t, driving time to the meeting point, s;  D, distance, m;  U, speed of the patrol car there, km/h.
export function patrolChase({ V, w, a }) {
  if (!([V, w, a].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const v = V / 3.6; const same = v / a; const gap = v * w + (v * v) / (2 * a); const t = same + Math.sqrt(same * same + 2 * same * w); return { v, same, gap, t, D: (a * t * t) / 2, U: 3.6 * a * t };
}
