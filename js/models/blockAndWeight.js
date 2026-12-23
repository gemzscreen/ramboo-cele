// Block on a level table pulled by a hanging mass over a light, smooth pulley.
//   m1  block on the table, m2  hanging mass, kg;  mu  coefficient of kinetic friction
// Pure function, g = 9.81. Acceleration in m/s^2, tension T in N.
export function blockAndWeight({ m1, m2, mu }) {
  if (![m1, m2, mu].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const g = 9.81; const a = (g * (m2 - mu * m1)) / (m1 + m2); if (!(a > 0)) throw new RangeError('the block does not speed up'); return { a, T: m2 * (g - a), friction: mu * m1 * g };
}
