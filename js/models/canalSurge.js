// Wave that runs up a rectangular canal after its gate is partly closed.
//   y1  depth, V1  speed before, y2  depth behind the wave, b  width, m, m/s;  L  distance of a bridge upstream, km
// Pure function. Vw, speed of the wave over the ground, V2, speed of the water behind it, m/s;  Q2, flow left, m^3/s;  t, time to the bridge, min.
export function canalSurge({ y1, V1, y2, b, L }) {
  if (!([y1, V1, y2, b, L].every((x) => Number.isFinite(x) && x > 0) && y2 > y1)) throw new RangeError('inputs out of range');
  const c = Math.sqrt((9.81 * y2 * (y1 + y2)) / (2 * y1)); const Vw = c - V1; const V2 = (c * y1) / y2 - Vw; return { c, Vw, V2, Q1: b * y1 * V1, Q2: b * y2 * V2, t: (1000 * L) / Vw / 60 };
}
