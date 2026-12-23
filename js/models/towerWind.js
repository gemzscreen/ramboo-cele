// Wind on a round water tank on four posts.
//   K  exposure factor;  V  wind speed, m/s;  G  gust factor;  C  force factor;  D, h  diameter and height of the tank, m;  H  middle of the tank above the foot of the posts, m;  b  side of the square of posts, m;  W  weight of the tank, kN;  directionality 0.95, round tank
// Pure function. q, velocity pressure, kPa;  F, kN;  M, kN m;  up, uplift at the foot of a windward post, down, push at the foot of a leeward post, with the wind square to one side, kN.
export function towerWind({ K, V, G, C, D, h, H, b, W }) {
  if (!([K, V, G, C, D, h, H, b, W].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = (0.613 * K * 0.95 * V * V) / 1000; const F = q * G * C * D * h; const M = F * H; return { q, F, M, couple: M / (2 * b), up: M / (2 * b) - W / 4, down: M / (2 * b) + W / 4 };
}
