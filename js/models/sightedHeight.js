// Height of a building from one instrument station: the angle up to the roof and the angle down to the foot of the wall.
//   D  level distance to the wall, m;  a  angle up, b  angle down, degrees;  m  error of the angle up, minutes
// Pure function. up, down, parts above and below the line of sight, h, m;  off, error of the height, mm.
export function sightedHeight({ D, a, b, m }) {
  if (!([D, a].every((x) => Number.isFinite(x) && x > 0) && b >= 0 && m >= 0 && a < 90 && b < 90)) throw new RangeError('inputs out of range');
  const r = Math.PI / 180; const up = D * Math.tan(a * r); const down = D * Math.tan(b * r); return { up, down, h: up + down, off: (1000 * D * (m / 60) * r) / Math.cos(a * r) ** 2 };
}
