// Parabolic arch with two hinges, moment of inertia growing with the secant of its slope; one load.
//   L  span, h  rise, a  distance of the load from the left hinge, m;  P  load, kN
// Pure function. V, upright reaction at the left, H, thrust, kN;  y, height of the axis under the load, m;  S, moment of a simple beam there, M, moment in the arch there, kN m.
export function twoHingeArch({ L, h, a, P }) {
  if (!([L, h, a, P].every((x) => Number.isFinite(x) && x > 0) && a < L)) throw new RangeError('inputs out of range');
  const k = a / L; const V = P * (1 - k); const H = ((5 * P * L) / (8 * h)) * (k - 2 * k ** 3 + k ** 4); const y = 4 * h * k * (1 - k); return { k, V, H, y, S: V * a, M: V * a - H * y };
}
