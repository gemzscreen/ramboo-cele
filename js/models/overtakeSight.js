// Passing sight distance on a two-lane road, four-part model.
//   V  passing speed, m  speed of the truck below it, km/h;  t  time of the first part, T  time in the left lane, s;  a  gain of speed, km/h per s;  C  clearance, m
// Pure function. u, mean speed in the first part, km/h;  d1, d2, d4, distances of the first part, the left lane and the oncoming car, S, their sum with C, m.
export function overtakeSight({ V, m, t, a, T, C }) {
  if (!([V, m, t, a, T, C].every((x) => Number.isFinite(x) && x > 0) && V > m)) throw new RangeError('inputs out of range');
  const u = V - m + (a * t) / 2; const d1 = (u * t) / 3.6; const d2 = (V * T) / 3.6; const d4 = (2 * d2) / 3; return { u, d1, d2, d4, S: d1 + d2 + C + d4 };
}
