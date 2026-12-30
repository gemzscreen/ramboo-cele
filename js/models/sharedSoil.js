// Two equal square footings side by side, load spread 2 down to 1 sideways.
//   B  width, c  distance of the centers, z  a depth before, w  a depth after the spreads meet, m;  P  load of a footing, kN
// Pure function. o, depth at which the spreads meet, m;  a, stress at depth z below a footing, b, stress at depth w where both count, kPa.
export function sharedSoil({ B, c, P, z, w }) {
  if (!([B, c, P, z, w].every((x) => Number.isFinite(x) && x > 0) && c > B && z < c - B && w > c - B)) throw new RangeError('inputs out of range');
  return { o: c - B, a: P / (B + z) ** 2, b: (2 * P) / (B + w) ** 2 };
}
