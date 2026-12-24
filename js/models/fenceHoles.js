// Straight fence with posts at equal distances and both ends closed by a post: concrete around the posts.
//   L  fence, s  between posts, m;  d  hole, p  post pipe, mm;  h  depth of the hole, m
// Pure function. n, posts;  V, concrete for all, m^3. The pipe is closed at the bottom and reaches the bottom of the hole.
export function fenceHoles({ L, s, d, p, h }) {
  if (!([L, s, d, p, h].every((x) => Number.isFinite(x) && x > 0) && p < d && Math.abs(L / s - Math.round(L / s)) < 1e-9)) throw new RangeError('inputs out of range');
  const n = Math.round(L / s) + 1; return { n, one: ((Math.PI * (d * d - p * p)) / 4e6) * h, V: ((n * Math.PI * (d * d - p * p)) / 4e6) * h };
}
