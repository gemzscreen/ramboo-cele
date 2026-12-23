// Open round tank, 0.6 m in diameter and 0.9 m high, turned about its own axis until the water turns with it.
//   N  speed, rpm;  h  depth of the water at rest, m
// Pure function. rise  between the lowest point of a full paraboloid and the wall, m;  edge  water at the wall, m;  mid  at the axis, m (0 when the bottom is bare);  dry  radius of the bare bottom, m;  spilled, liters;  press, pressure at the bottom beside the wall, kPa.
export function spinningTank({ N, h }) {
  if (!(Number.isFinite(N) && N >= 0 && h > 0 && h <= 0.9)) throw new RangeError('inputs out of range');
  const R = 0.3; const H = 0.9; const w = (2 * Math.PI * N) / 60; const k = (w * w) / 19.62; const rise = k * R * R; let edge = h + rise / 2; let mid = h - rise / 2; let dry2 = 0;
  if (mid < 0) { mid = 0; const s = R * Math.sqrt((2 * h) / k); dry2 = R * R - s; edge = k * s; }
  if (edge > H) { edge = H; mid = H - rise; dry2 = 0; if (mid < 0) { mid = 0; dry2 = R * R - H / k; } }
  const wet = R * R - dry2; const left = (Math.PI * wet * (dry2 > 0 ? edge : edge + mid)) / 2; return { w, k, rise, edge, mid, dry: Math.sqrt(dry2), left, spilled: 1000 * Math.max(0, Math.PI * R * R * h - left), press: 9.81 * edge };
}
