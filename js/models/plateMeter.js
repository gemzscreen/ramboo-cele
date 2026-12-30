// Plate with a round hole in a water pipe, with a mercury gauge (specific gravity 13.6).
//   D, d  diameters of the pipe and the hole, G  reading, mm;  C  coefficient of discharge;  F  another flow, L/s
// Pure function. h, drop of pressure as a head of water, m;  p, the same, kPa;  Q, flow, L/s;  R, reading at the other flow, mm.
export function plateMeter({ D, d, G, C, F }) {
  if (!([D, d, G, C, F].every((x) => Number.isFinite(x) && x > 0) && d < D)) throw new RangeError('inputs out of range');
  const h = (12.6 * G) / 1000; const a = (Math.PI * (d / 1000) ** 2) / 4; const Q = (1000 * C * a * Math.sqrt(19.62 * h)) / Math.sqrt(1 - (d / D) ** 4); return { h, a, p: 9.81 * h, Q, R: G * (F / Q) ** 2 };
}
