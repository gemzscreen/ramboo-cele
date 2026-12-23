// Block on a rough incline tied over a pulley to a hanging block: where it is at a time t. Static and kinetic friction are taken equal.
//   m1  block on the incline, m2  hanging block, kg;  th  slope, degrees;  mu  friction;  h  height of the hanging block, m;  t  time after letting go, s
// Pure function. state 'up', 'down' or 'rest';  a, m/s^2;  T, pull in the rope while both move, N;  tL, landing time, s;  v, speed at the landing, m/s;  s, travel after it, m;  x, place up the incline at t, m;  u, speed at t, m/s;  stays, the block would hold on the incline by friction alone.
export function haulInTime({ m1, m2, th, mu, h, t }) {
  if (!([m1, m2, th, h].every((x) => Number.isFinite(x) && x > 0) && mu >= 0 && t >= 0)) throw new RangeError('inputs out of range');
  const q = (th * Math.PI) / 180; const g = 9.81; const up = Math.sin(q) + mu * Math.cos(q); const lo = Math.sin(q) - mu * Math.cos(q); const stays = lo <= 0;
  if (m2 > m1 * up) {
    const a = (g * (m2 - m1 * up)) / (m1 + m2); const tL = Math.sqrt((2 * h) / a); const v = a * tL; const s = (v * v) / (2 * g * up); const d = Math.min(Math.max(0, t - tL), v / (g * up));
    return { state: 'up', a, T: m2 * (g - a), tL, tS: tL + v / (g * up), v, s, x: t < tL ? (a * t * t) / 2 : h + v * d - (g * up * d * d) / 2, u: t < tL ? a * t : v - g * up * d, stays };
  }
  if (m2 < m1 * lo) { const a = (g * (m1 * lo - m2)) / (m1 + m2); return { state: 'down', a, T: m2 * (g + a), tL: null, tS: null, v: 0, s: 0, x: -(a * t * t) / 2, u: a * t, stays }; }
  return { state: 'rest', a: 0, T: m2 * g, tL: null, tS: null, v: 0, s: 0, x: 0, u: 0, stays };
}
