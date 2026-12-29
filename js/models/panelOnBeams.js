// Inner floor panel on four stiff beams, by the strip method: the load is shared so that the two middle strips sag alike, wa/wb = (b/a)^4, and each strip is held at both ends (wl²/12 over the beams).
//   a, b  short and long clear side, m;  h  thickness, mm;  q  live load, kPa.  Finishes 1.5 kPa, concrete 24 kN/m³.
// Pure function. wu, kPa;  part, share carried the short way;  Ma, Mb, moments over the beams, short and long way, kN.m per m;  least, thickness, mm: NSCP 2015 Section 408.3.1.2 for stiff beams and fy = 420 MPa when b/a is 2 or less, else a/28;  long, short, factored load on one long and one short beam from this panel (45° lines), kN.
export function panelOnBeams({ a, b, h, q }) {
  if (!([a, b, h, q].every((x) => Number.isFinite(x) && x > 0) && b >= a)) throw new RangeError('inputs out of range');
  const wu = 1.2 * (0.024 * h + 1.5) + 1.6 * q; const part = b ** 4 / (a ** 4 + b ** 4); const ratio = b / a;
  return { wu, ratio, part, Ma: (part * wu * a * a) / 12, Mb: ((1 - part) * wu * b * b) / 12, least: ratio <= 2 ? Math.max(90, (1000 * b * (0.8 + 420 / 1400)) / (36 + 9 * ratio)) : (1000 * a) / 28, long: (wu * a * (2 * b - a)) / 4, short: (wu * a * a) / 4 };
}
