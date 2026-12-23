// Fan that blows clean air into a closed space: time until the gas is thin enough.
//   V  space, m^3;  Q  fan, m^3/min;  C0, C  gas now and allowed, ppm;  K  mixing factor, 1 or more
// Pure function. changes, air changes with perfect mixing;  t, minutes.
export function clearTheAir({ V, Q, C0, C, K }) {
  if (!([V, Q, C0, C, K].every((x) => Number.isFinite(x) && x > 0) && C0 > C)) throw new RangeError('inputs out of range');
  const changes = Math.log(C0 / C); return { changes, t: (K * V * changes) / Q };
}
