// Boat that crosses a river while it points at an angle upstream.
//   v  speed in still water, c  current, m/s;  B  width, m;  q  heading, degrees upstream of the line straight across (negative: downstream)
// Pure function. t, time, s;  d, landing downstream of the point straight across, m;  s, speed over the ground, m/s;  best, heading that lands straight across, degrees, or null.
export function boatHeading({ v, c, B, q }) {
  if (![v, c, B].every((x) => Number.isFinite(x) && x > 0) || !(Math.abs(q) < 90)) throw new RangeError('inputs out of range');
  const f = (q * Math.PI) / 180; const u = v * Math.cos(f); const w = c - v * Math.sin(f); const t = B / u; return { u, w, t, d: w * t, s: Math.hypot(u, w), best: c < v ? (Math.asin(c / v) * 180) / Math.PI : null };
}
