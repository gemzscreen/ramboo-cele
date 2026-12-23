// Ladder against a smooth vertical wall on a rough level floor, with a person on it.
//   L  length, m;  theta  angle with the floor, degrees;  W  weight of the ladder, N
//   P  weight of the person, N;  s  distance of the person from the foot, along the ladder, m
// Pure function. Forces in N; mu is the least coefficient of friction at the floor.
export function ladderOnWall({ L, theta, W, P, s }) {
  if (![L, theta, W, P, s].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(theta < 90 && s <= L)) throw new RangeError('the ladder must lean and the person must be on it');
  const t = (theta * Math.PI) / 180;
  const wall = ((W * L) / 2 + P * s) / (L * Math.tan(t)); const N = W + P;
  return { wall, N, floor: Math.hypot(wall, N), mu: wall / N };
}
