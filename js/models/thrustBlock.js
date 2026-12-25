// Thrust block at a horizontal bend of a water main under a pressure test.
//   D  inside diameter, mm;  p  test pressure, q  safe pressure of the soil at the side, kPa;  t  angle of the bend, degrees;  f  friction factor below the block
// Pure function. F, push pA in the pipe, T, push of the bend, kN;  A, area against the soil, m^2;  V, concrete held by friction alone with a factor of 1.5, m^3.
export function thrustBlock({ D, p, t, q, f }) {
  if (!([D, p, t, q, f].every((x) => Number.isFinite(x) && x > 0) && t < 180)) throw new RangeError('inputs out of range');
  const F = (p * Math.PI * (D / 1000) ** 2) / 4; const T = 2 * F * Math.sin((t * Math.PI) / 360); return { F, T, A: T / q, V: (1.5 * T) / (f * 23.5) };
}
