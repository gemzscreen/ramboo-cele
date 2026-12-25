// Flat sign that swings out of its plane about a hinge above its top edge (physical pendulum, g = 9.81 m/s^2).
//   h  height of the sign, c  distance from the hinge down to its top edge, m
// Pure function. d, center below the hinge, m;  I, moment of inertia for 1 kg, m^2;  T, period, s.
export function hangingSign({ h, c }) {
  if (!([h, c].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const d = c + h / 2; const I = (h * h) / 12 + d * d; return { d, I, T: 2 * Math.PI * Math.sqrt(I / (9.81 * d)) };
}
