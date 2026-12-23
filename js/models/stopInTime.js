// Car that sees an obstacle, reacts and brakes. g = 9.81 m/s^2.
//   V  km/h;  t  reaction, s;  f  friction;  G  grade, percent, uphill positive;  X  obstacle, m ahead
// Pure function. react, brake, stop, distances, m;  spare, m, left before the obstacle;  hit, speed at the obstacle, km/h;  safe, highest speed that stops in time, km/h.
export function stopInTime({ V, t, f, G, X }) {
  if (!([V, t, f, X].every((x) => Number.isFinite(x) && x > 0) && Number.isFinite(G) && f + G / 100 > 0)) throw new RangeError('inputs out of range');
  const u = V / 3.6; const a = 9.81 * (f + G / 100); const react = u * t; const brake = (u * u) / (2 * a); const stop = react + brake; const left = X <= react ? u : Math.sqrt(Math.max(0, u * u - 2 * a * (X - react))); return { react, brake, stop, spare: X - stop, hit: 3.6 * left, safe: 3.6 * (Math.sqrt((a * t) ** 2 + 2 * a * X) - a * t) };
}
