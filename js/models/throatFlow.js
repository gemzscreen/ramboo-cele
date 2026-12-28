// Water through a level pipe that narrows and widens again, without losses (Bernoulli and continuity).
//   D1  pipe, D2  throat, mm;  Q  flow, L/s;  p1  gauge pressure in the pipe, kPa
// Pure function. V1, V2  m/s;  p2  gauge pressure in the throat, kPa;  h1, h2  heights in open tubes, m;  E  energy line above the pipe, m.
export function throatFlow({ D1, D2, Q, p1 }) {
  if (!([D1, D2, Q, p1].every(Number.isFinite) && D1 > 0 && D2 > 0 && Q > 0)) throw new RangeError('inputs out of range');
  const v = (D) => (4000 * Q) / (Math.PI * D * D); const V1 = v(D1); const V2 = v(D2); const p2 = p1 + (V1 * V1 - V2 * V2) / 2;
  return { V1, V2, p2, h1: p1 / 9.81, h2: p2 / 9.81, E: p1 / 9.81 + (V1 * V1) / 19.62 };
}
