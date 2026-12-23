// Block pulled up a rough incline by a hanging block, until the hanging block lands.
//   m1  mass on the incline, kg;  m2  hanging mass, kg;  th  slope, degrees;  mu  kinetic friction;  h  fall of the hanging block, m
// Pure function. a, acceleration, m/s^2;  T, pull in the rope, N;  v2, speed squared at landing;  s, further travel of the block after landing, m.
export function blockOnRope({ m1, m2, th, mu, h }) {
  if (!([m1, m2, th, mu, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const t = (th * Math.PI) / 180; const c = Math.sin(t) + mu * Math.cos(t); if (!(m2 > m1 * c)) throw new RangeError('the blocks do not move');
  const a = (9.81 * (m2 - m1 * c)) / (m1 + m2); const v2 = 2 * a * h; return { c, a, T: m2 * (9.81 - a), v2, s: v2 / (2 * 9.81 * c) };
}
