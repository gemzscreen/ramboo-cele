// Simple beam with one intensity on a landing beside support A and another on the flight up to support B.
//   a  landing, b  flight, both in plan, m;  w1, w2  their loads, kN/m of plan
// Pure function. A, B, reactions, kN;  x, distance of the largest moment from B in plan, m;  M, largest moment, kN m.
export function stairStringer({ a, b, w1, w2 }) {
  if (!([a, b, w1, w2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const L = a + b; const B = (w2 * b * (a + b / 2) + (w1 * a * a) / 2) / L; const x = B / w2; if (x > b) throw new RangeError('largest moment on the landing'); return { L, W: w1 * a + w2 * b, B, A: w1 * a + w2 * b - B, x, M: (B * B) / (2 * w2) };
}
