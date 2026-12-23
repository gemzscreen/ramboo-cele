// Charpy pendulum: a hammer falls, breaks a notched bar at the bottom and swings on.
//   m  kg;  R  arm, m;  a  angle at the start, b  after the break, both from the straight-down position, degrees;  E2  energy of another bar, J
// Pure function. v, speed at the bottom, m/s;  E, energy of the bar, J;  all, energy of the hammer at the bottom, J;  b2, angle after the other bar, degrees.
export function charpyTest({ m, R, a, b, E2 }) {
  if (!([m, R, a, b, E2].every((x) => Number.isFinite(x) && x > 0) && b < a && a <= 180)) throw new RangeError('inputs out of range');
  const c = (x) => Math.cos((x * Math.PI) / 180); const w = 9.81 * m * R; const all = w * (1 - c(a)); if (E2 >= all) throw new RangeError('the hammer stops'); return { v: Math.sqrt((2 * all) / m), all, E: w * (c(b) - c(a)), b2: (Math.acos(c(a) + E2 / w) * 180) / Math.PI };
}
