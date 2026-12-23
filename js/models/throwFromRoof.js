// Ball thrown from a roof, up at an angle, down to level ground.
//   H  height above the ground at the throw, m;  V  speed, m/s;  th  angle above the level, degrees
// Pure function. vx, vy, m/s;  tu, time to the top, s;  top, greatest height above the ground, m;  T, time in the air, s;  R, level distance, m;  vf, speed at the ground, m/s.
export function throwFromRoof({ H, V, th }) {
  if (!([H, V, th].every((x) => Number.isFinite(x) && x > 0) && th < 90)) throw new RangeError('inputs out of range');
  const a = (th * Math.PI) / 180; const vx = V * Math.cos(a); const vy = V * Math.sin(a); const top = H + (vy * vy) / 19.62; const T = (vy + Math.sqrt(vy * vy + 19.62 * H)) / 9.81;
  return { vx, vy, tu: vy / 9.81, top, T, R: vx * T, vf: Math.sqrt(V * V + 19.62 * H) };
}
