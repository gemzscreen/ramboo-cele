// Round tower built with a form that climbs without stopping.
//   D  outside diameter, m;  t  wall, mm;  h  depth of the form, m;  k  distance from its top edge to the fresh concrete, mm;  T  hours that concrete must stay in the form
// Pure function. A, area of the wall, m^2;  s, highest speed, m/h;  Q, concrete, m^3/h.
export function slipForm({ D, t, h, k, T }) {
  if (!([D, t, h, k, T].every((x) => Number.isFinite(x) && x > 0) && k < 1000 * h && t < 500 * D)) throw new RangeError('inputs out of range');
  const w = t / 1000; const A = Math.PI * (D - w) * w; const s = (h - k / 1000) / T; return { A, s, Q: A * s };
}
