// Steady temperature in a square plate by finite differences with four inner points (each is the mean of its four neighbors).
//   T, B, L, R  temperatures of the top, bottom, left and right edges, degrees C
// Pure function. u1, u2, u3, u4, inner points: top left, top right, bottom left, bottom right.
export function plateGrid({ T, B, L, R }) {
  if (!([T, B, L, R].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const f = (a, b, c, d) => (7 * a + 2 * b + 2 * c + d) / 24; const [a, b, c, d] = [T + L, T + R, B + L, B + R]; return { u1: f(a, b, c, d), u2: f(b, a, d, c), u3: f(c, a, d, b), u4: f(d, b, c, a) };
}
