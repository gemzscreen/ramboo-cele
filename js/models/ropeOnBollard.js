// Rope wound around a round post (bollard): how much a small hand pull can hold.
//   n  turns;  mu  friction;  H  hand pull, N;  W  pull of the boat, kN
// Pure function. k, times that the pull grows around the post;  hold, largest pull held, kN;  least, least hand pull that holds the boat, N;  need, turns that this hand needs.
export function ropeOnBollard({ n, mu, H, W }) {
  if (!([n, mu, H, W].every((x) => Number.isFinite(x) && x > 0) && H < 1000 * W)) throw new RangeError('inputs out of range');
  const k = Math.exp(2 * Math.PI * mu * n); return { k, hold: (H * k) / 1000, least: (1000 * W) / k, need: Math.log((1000 * W) / H) / (2 * Math.PI * mu) };
}
