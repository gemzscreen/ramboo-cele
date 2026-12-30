// Conical tank, point down, that drains through a hole at its point.
//   R  radius at the water surface, H  depth at the start, m;  d  hole, mm;  C  coefficient of discharge
// Pure function. Q, flow at the start, L/s;  T, minutes until the tank is empty;  h, depth after half of this time, m;  V, volume, m^3.
export function coneDrain({ R, H, d, C }) {
  if (!([R, H, d, C].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const a = (Math.PI * (d / 1000) ** 2) / 4; const Q = C * a * Math.sqrt(19.62 * H); const V = (Math.PI * R * R * H) / 3; return { V, Q: 1000 * Q, T: (6 * V) / (5 * Q) / 60, h: H * 0.5 ** 0.4 };
}
