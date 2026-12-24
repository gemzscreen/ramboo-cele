// 85th percentile speed from five equal classes of spot speeds.
//   lo  lower limit of the first class, w  width of a class, km/h;  n1..n5  vehicles
// Pure function. N, all;  F3, vehicles in the first three classes;  L4, lower limit of the fourth;  S, speed, km/h.
export function speed85({ lo, w, n1, n2, n3, n4, n5 }) {
  if (!([lo, w, n1, n2, n3, n4, n5].every((x) => Number.isFinite(x) && x > 0) && 0.85 * (n1 + n2 + n3 + n4 + n5) >= n1 + n2 + n3 && 0.85 * (n1 + n2 + n3 + n4 + n5) <= n1 + n2 + n3 + n4)) throw new RangeError('inputs out of range');
  const N = n1 + n2 + n3 + n4 + n5; const F3 = n1 + n2 + n3; const L4 = lo + 3 * w; return { N, F3, L4, S: L4 + ((0.85 * N - F3) * w) / n4 };
}
