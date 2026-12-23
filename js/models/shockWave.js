// Two states of traffic on one road and the boundary that travels between them.
//   k1, v1  density and speed of the free stream, veh/km and km/h;  k2, v2  of the slow stream
// Pure function. q1, q2, flows, veh/h;  w, speed of the boundary, km/h, negative when it moves back.
export function shockWave({ k1, v1, k2, v2 }) {
  if (!([k1, v1, k2].every((x) => Number.isFinite(x) && x > 0) && v2 >= 0 && k2 !== k1)) throw new RangeError('inputs out of range');
  const q1 = k1 * v1; const q2 = k2 * v2; return { q1, q2, w: (q2 - q1) / (k2 - k1), back: (q1 - q2) / (k2 - k1) };
}
