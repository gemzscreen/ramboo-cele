// Ball that rises to a fixed share of its last height after each hit.
//   H  first height, m;  k  share of the height that it reaches again, %
// Pure function. s, whole way up and down, m.
export function bouncingBall({ H, k }) {
  if (!([H, k].every((x) => Number.isFinite(x) && x > 0) && k < 100)) throw new RangeError('inputs out of range');
  const q = k / 100; return { s: (H * (1 + q)) / (1 - q) };
}
