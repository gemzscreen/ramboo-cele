// Steady pumping from a well through the full depth of a confined aquifer, with two observation wells.
//   Q  discharge, L/s;  b  aquifer thickness, m;  r1, r2  distances of the wells, m;  s1, s2  their drawdowns, m;  rw  radius of the pumped well, m
// Pure function (Thiem). K in m/day, sw drawdown at the pumped well in m, R distance of zero drawdown in m.
export function confinedWell({ Q, b, r1, r2, s1, s2, rw }) {
  if (![Q, b, r1, r2, s1, s2, rw].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(rw < r1 && r1 < r2 && s1 > s2)) throw new RangeError('drawdown must fall away from the well');
  const Qd = Q * 86.4; const T = (Qd * Math.log(r2 / r1)) / (2 * Math.PI * (s1 - s2));
  return { Qd, T, K: T / b, sw: s1 + (Qd * Math.log(r1 / rw)) / (2 * Math.PI * T), R: r2 * Math.exp((2 * Math.PI * T * s2) / Qd) };
}
