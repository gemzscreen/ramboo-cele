// Half-sphere cover over a hole in the floor of a water tank, bulging up into the water, dry inside.
//   R  radius, m;  h  water above the floor, m;  F  downward force the cover may carry, kN
// Pure function. V  downward force, kN;  half  level force on one half, kN;  hmax  water depth for the force F, m.
export function domeCover({ R, h, F }) {
  if (!([R, h, F].every((x) => Number.isFinite(x) && x > 0) && h >= R)) throw new RangeError('inputs out of range');
  const A = Math.PI * R * R; return { A, over: A * h - (2 * A * R) / 3, V: 9.81 * (A * h - (2 * A * R) / 3), half: (9.81 * A * (h - (4 * R) / (3 * Math.PI))) / 2, hmax: F / (9.81 * A) + (2 * R) / 3 };
}
