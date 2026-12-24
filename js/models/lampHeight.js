// Lamp above the middle of a round court: light on the ground at its edge is I cos(angle)/d^2.
//   R  radius of the court, m;  I  strength of the lamp, cd
// Pure function. h, height that lights the edge best, m;  E, light there, lux.
export function lampHeight({ R, I }) {
  if (!([R, I].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const h = R / Math.SQRT2; return { h, E: (I * h) / (R * R + h * h) ** 1.5 };
}
