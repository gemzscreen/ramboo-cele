// Working days of one pile rig.
//   N  piles;  L  length driven, m;  v  speed of driving, m/min;  j  joints in a pile, c  minutes for a joint;  k  minutes to move and set up;  E  working minutes in an hour;  h  hours a day
// Pure function. m, minutes for a pile;  D, days.
export function pileDays({ N, L, v, j, c, k, E, h }) {
  if (!([N, L, v, c, k, E, h].every((x) => Number.isFinite(x) && x > 0) && j >= 0 && E <= 60)) throw new RangeError('inputs out of range');
  const m = L / v + j * c + k; return { m, D: (N * m) / (E * h) };
}
