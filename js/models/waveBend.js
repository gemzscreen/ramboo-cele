// Long water waves that turn toward the shore as the depth falls: refraction with c = sqrt(g h).
//   q  angle between the wave direction and the line square to the depth step, degrees;  h1, h2  depths, m
// Pure function. c1, c2, speeds, m/s;  t, new angle, degrees.
export function waveBend({ q, h1, h2 }) {
  if (!([q, h1, h2].every((x) => Number.isFinite(x) && x > 0) && q < 90 && h2 < h1)) throw new RangeError('inputs out of range');
  const f = Math.PI / 180; const k = Math.sqrt(h2 / h1); const s = k * Math.sin(q * f); return { c1: Math.sqrt(9.81 * h1), c2: Math.sqrt(9.81 * h2), k, s, t: Math.asin(s) / f };
}
