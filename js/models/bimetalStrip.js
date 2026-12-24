// Strip of steel (200 GPa, 12 x 10^-6 per degree C) and another metal, equal in thickness, fixed at one end and warmed (Timoshenko).
//   t  thickness of each, b  width, L  free length, mm;  E2  GPa, a2  10^-6 per degree C of the other metal;  T  warming, degrees C
// Pure function. rho, radius of the curve, m;  y, movement of the tip, mm;  P, force at the tip that holds it back, N.
export function bimetalStrip({ t, b, L, E2, a2, T }) {
  if (!([t, b, L, E2, a2, T].every((x) => Number.isFinite(x) && x > 0) && a2 > 12)) throw new RangeError('inputs out of range');
  const n = E2 / 200; const k = (24 * (a2 - 12) * 1e-6 * T) / (2 * t * (14 + n + 1 / n)); const EI = b * t ** 3 * 1000 * ((200 + E2) / 12 + (200 * E2) / (200 + E2)); return { n, k, rho: 1 / (1000 * k), y: (k * L * L) / 2, EI, P: (1.5 * EI * k) / L };
}
