// Ladder 6 m long against a smooth wall, foot on a rough floor, with a person on it.
//   a  foot from the wall, m;  s  distance of the person up the ladder, m;  W  person, w  ladder, N;  mu  friction at the floor
// Pure function. top, height on the wall, m;  N, floor, H, wall and friction, N;  need, friction factor needed;  FS;  sMax, how far up the person can go, m (0 to 6);  angle, degrees.
export function climbLadder({ a, s, W, w, mu }) {
  if (!([a, W, w, mu].every((x) => Number.isFinite(x) && x > 0) && a < 6 && s >= 0 && s <= 6)) throw new RangeError('inputs out of range');
  const top = Math.sqrt(36 - a * a); const N = W + w; const H = (a * (w / 2 + (W * s) / 6)) / top; return { top, N, H, need: H / N, FS: (mu * N) / H, sMax: Math.max(0, Math.min(6, (6 * ((mu * N * top) / a - w / 2)) / W)), angle: (Math.atan2(top, a) * 180) / Math.PI };
}
