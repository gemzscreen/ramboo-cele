// Seepage under one row of sheet piles in deep uniform soil (exact solution, confocal curves).
//   H  water level upstream above the ground, m (downstream it is at the ground);  s  depth of the piles, m;  x, d  a point: distance downstream of the wall and depth, m
// Pure function. part, share of the head already lost;  head left above the downstream level, m;  u, pore pressure, kPa;  exit, gradient beside the wall;  FS against piping in soil of 20 kN/m^3.
export function sheetPileSeepage({ H, s, x, d }) {
  if (!([H, s].every((x) => Number.isFinite(x) && x > 0) && Number.isFinite(x) && d >= 0)) throw new RangeError('inputs out of range');
  const near = Math.hypot(x, d - s); const far = Math.hypot(x, d + s); const cosh = Math.max(1, (near + far) / (2 * s)); const xi = Math.acos(Math.min(1, Math.max(0, (far - near) / (2 * s)))) * (x < 0 ? -1 : 1);
  const part = 0.5 + xi / Math.PI; const head = H * (1 - part); const exit = H / (Math.PI * s); return { eta: Math.acosh(cosh), xi, part, head, u: 9.81 * (head + d), exit, FS: (20 - 9.81) / 9.81 / exit };
}
