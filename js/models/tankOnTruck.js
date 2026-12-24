// Open tank with upright walls on a truck that speeds up steadily: surface of the water with or without a spill, also when the front of the floor runs dry.
//   L  length along the road, b  width, H  height, d  depth at rest, m;  a  acceleration, m/s^2
// Pure function. s, slope of the surface;  y1, depth at the rear wall, y2, at the front wall, m;  wet, wet length of the floor, m;  V, water spilled, m^3;  d2, depth when at rest again, m;  a0, acceleration at which the spill begins, m/s^2;  F, push on the rear wall, kN.
export function tankOnTruck({ L, b, H, d, a }) {
  if (!([L, b, H, d, a].every((x) => Number.isFinite(x) && x > 0) && d < H)) throw new RangeError('inputs out of range');
  const s = a / 9.81; const shape = (y1) => { const y2 = Math.max(y1 - s * L, 0); const wet = Math.min(L, y1 / s); return { y1, y2, wet, A: ((y1 + y2) * wet) / 2 }; };
  const A = d * L; let w = shape(d + (s * L) / 2); if (d - (s * L) / 2 < 0) w = shape(Math.sqrt(2 * A * s)); if (w.y1 > H) w = shape(H);
  return { s, y1: w.y1, y2: w.y2, wet: w.wet, V: Math.max(A - w.A, 0) * b, d2: Math.min(w.A / L, d), a0: 9.81 * (d >= H / 2 ? (2 * (H - d)) / L : (H * H) / (2 * d * L)), F: (9.81 * b * w.y1 * w.y1) / 2 };
}
